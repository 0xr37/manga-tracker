const express = require('express');
const pool = require('../db');

const {anilist_fetch, tenrai_fetch, tenrai_dataNorm} = require('../services/api_fetch')

const { upsertGenre, 
    insertMangaGenres, 
    insertMissingManga, 
    getTop50MangaTenrai,
    omitParams,
    fetchMangaByMalID,
    findMangaByID,
    getMangaByID
} = require('../services/mangaHelpers');

function reportError(funcName, error){
    console.error(`${funcName} failed`, {
        message: error.message,
        stack: error.stack,
    });
}

async function getPopular (req, res) {
    const client = await pool.connect()
    var mangaData = {}

    try {
        await client.query('BEGIN')

        // check if most popular is in cache
        const cachedResult = await client.query(`
            SELECT manga_data, expires_at 
            FROM popular_manga_cache
            WHERE cache_key = $1
            `, ["popular-manga"]
        )

        const cached = cachedResult.rows[0];

        if (cached && new Date(cached.expires_at) > new Date(Date.now())){
            await client.query("COMMIT");
            return res.json(cached.manga_data);
        }

        console.log(`Creating new cache`)

        if (cached && cached.expires_at){
            console.log(`Cached date: ${cached.expires_at}\nTime: ${Date.now()}\nNeed new cache:${cached.expires_at < Date.now()}`)
        } else{
            console.log(`No existing cache`)
        }

        // if not get top 50
        mangaData = await getTop50MangaTenrai();

        // save any manga results that don't already exist to the appropriate tables
        // transform each object to contain id instead of mal_id
        // strip certain params that are not required in the response
        mangaData = omitParams(await insertMissingManga(client, mangaData));

        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000)

        // save top 50 to cache table
        await client.query(`
            INSERT INTO popular_manga_cache (cache_key, manga_data, fetched_at, expires_at)
            VALUES ($1, $2, NOW(), $3)
            ON CONFLICT (cache_key)
            DO UPDATE SET
            manga_data = EXCLUDED.manga_data,
            fetched_at = NOW(),
            expires_at = EXCLUDED.expires_at
            `, ['popular-manga', JSON.stringify(mangaData), expiresAt]
        );

        await client.query('COMMIT');

        return res.json(mangaData)

    } catch (error){
        await client.query('ROLLBACK');
        reportError('getPopular', error);
        res.status(500).json({error: error.message})
    } finally {
        await client.release() 
    }
}

// debuging purposes for now
async function getMangas(req, res){
    try{
        const result = await pool.query(`
            SELECT * FROM manga
            `
        )

        return res.json(result.rows)
    } catch (error){
        reportError('getMangas', error)
        res.status(500).json({error: error.message})
    }
}

async function getManga(req, res) {
    const client = await pool.connect()

    const mangaID = Number(req.params.id)
    var malID = req.query.malid

    if (!Number.isInteger(mangaID) || !(mangaID >= 0)){
        res.status(400).json({message: "id must be a valid integer"})
        return;
    }
    if (malID !== undefined){
        malID = Number(malID)
        if (!Number.isInteger(malID) || !(malID > 0)){
            res.status(400).json({message: "malID must be a valid integer"})
            return;
        }
    }

    try {
        client.query("BEGIN")

        if (mangaID !== 0){ // mangaID's start from 1
            const result = await findMangaByID(client, mangaID)
            
            if (result.rowCount === 1){
                const manga = result.rows[0]
                if (Number.isInteger(manga.id)){
                    const mangaDetails = await getMangaByID(client, manga.id)

                    res.json(mangaDetails.rows[0])
                    return;
                }
            }
        }

        if (!malID || malID === undefined){
            res.status(404).json({message: "No entry found. Use malID instead"})
            return;
        }

        const result2 = await findMangaByID(client, malID, 'mal_id')

        if (result2.rowCount === 1){
            const manga = result2.rows[0]
            if (Number.isInteger(manga.id)){
                const mangaDetails = await getMangaByID(client, manga.id)

                res.json(mangaDetails.rows[0])
                return;
            }
        }

        

        console.log(`Fetching new manga: ${mangaID}, ${malID}`)

        // If no results found from DB using id or client used id: 0, query api with malID
        const mangaData = await fetchMangaByMalID(malID, client)

        await client.query("COMMIT")

        res.json(mangaData[0])
        return;
        
        
    } catch (error) {
        await client.query("ROLLBACK")
        reportError('getManga', error)
        res.status(500).json({error: error.message})
    } finally{
        await client.release()
    }
}

// tittle
// genres
// status
// sort
// order - sort direction, asd / desc 
// type
// popularity (based on how many people have it in their thing)
// chapter amount; <, >, = 
// description (full-text search in postgres); seperate api endpoint for this
// limit = 50
// page/offset


// could also be used as advanced search
async function searchManga(req, res) {
    const searchParams = req.searchParams || {}
    const logger = req.logger

    const {
        q,
        genres,
        status,
        type,
        minYear,
        maxYear,
        minChapters,
        maxChapters,
        limit = 25,
        page = 1,
        offset = 0
    } = searchParams

    logger.debug('starting func searchManga', searchParams)

    const whereClause = []
    const values = []

    if (q) {
        values.push(`%${q}%`)
        whereClause.push(`m.title ILIKE $${values.length}`)
    }

    if (genres && genres.length > 0) {
        values.push(genres)
        whereClause.push(`EXISTS (
            SELECT 1
            FROM manga_genres mg
            WHERE mg.manga_id = m.id
            AND mg.genre_id = ANY($${values.length}::int[])
        )`)
    }

    if (status && status.length > 0) {
        values.push(status)
        whereClause.push(`m.status = ANY($${values.length}::varchar[])`)
    }

    if (type && type.length > 0) {
        values.push(type)
        whereClause.push(`m.type = ANY($${values.length}::varchar[])`)
    }

    if (Number.isInteger(minChapters)) {
        values.push(minChapters)
        whereClause.push(`m.total_chapters IS NOT NULL AND m.total_chapters >= $${values.length}`)
    }

    if (Number.isInteger(maxChapters)) {
        values.push(maxChapters)
        whereClause.push(`m.total_chapters IS NOT NULL AND m.total_chapters <= $${values.length}`)
    }

    if (Number.isInteger(minYear)) {
        values.push(minYear)
        whereClause.push(`m.started_date IS NOT NULL AND EXTRACT(YEAR FROM m.started_date) >= $${values.length}`)
    }

    if (Number.isInteger(maxYear)) {
        values.push(maxYear)
        whereClause.push(`m.started_date IS NOT NULL AND EXTRACT(YEAR FROM m.started_date) <= $${values.length}`)
    }

    const whereSQL = whereClause.length > 0 ? `WHERE ${whereClause.join(' AND ')}` : ''

    const client = await pool.connect()

    try {
        await client.query('BEGIN')

        const countResult = await client.query(`
            SELECT COUNT(*)::int AS total
            FROM manga m
            ${whereSQL}
            `, values
        )

        const total = countResult.rows[0].total

        const queryValues = [...values, limit, offset]

        const response = await client.query(`
            SELECT 
                m.id,
                m.title,
                m.total_chapters,
                m.description,
                m.type,
                m.cover_image_url,
                m.status,
                m.started_date,
                m.end_date,
                COALESCE((
                    SELECT ARRAY_AGG(g.name ORDER BY g.name)
                    FROM manga_genres mg
                    JOIN genres g ON g.id = mg.genre_id
                    WHERE mg.manga_id = m.id
                ), '{}'::varchar[]) AS genres
            FROM manga m
            ${whereSQL}
            ORDER BY LENGTH(m.title) ASC, m.total_chapters DESC NULLS LAST, m.id DESC
            LIMIT $${values.length + 1}
            OFFSET $${values.length + 2}
            `, queryValues
        )

        const mergedRows = [...response.rows]
        const mergedIdSet = new Set(mergedRows.map((manga) => manga.id))
        let apiHasNextPage = false
        let apiTotal = 0

        // Backfill from API when local DB search has sparse matches.
        if (response.rowCount < 10) {
            const apiParams = new URLSearchParams({
                page: String(page),
                limit: '50',
                type: 'manga,manhwa,manhua,novel,lightnovel'
            })

            if (q) {
                apiParams.set('q', q)
            }

            if (genres && genres.length > 0) {
                apiParams.set('genres', genres.join(','))
            }

            if (status && status.length > 0) {
                apiParams.set('status', status.join(','))
            }

            if (type && type.length > 0) {
                apiParams.set('type', type.join(','))
            }

            if (Number.isInteger(minChapters)) {
                apiParams.set('min_chapters', String(minChapters))
            }

            if (Number.isInteger(maxChapters)) {
                apiParams.set('max_chapters', String(maxChapters))
            }

            if (Number.isInteger(minYear)) {
                apiParams.set('start_date', `${minYear}-01-01`)
            }

            if (Number.isInteger(maxYear)) {
                apiParams.set('end_date', `${maxYear}-12-31`)
            }

            const apiResult = await tenrai_fetch('manga', apiParams)
            apiHasNextPage = Boolean(apiResult?.pagination?.has_next_page)
            apiTotal = Number(apiResult?.pagination?.items?.total) || 0

            let normalizedApiData = tenrai_dataNorm(apiResult)

            if (Number.isInteger(minYear)) {
                normalizedApiData = normalizedApiData.filter((manga) => {
                    if (!manga.started_date) return false
                    const year = new Date(manga.started_date).getUTCFullYear()
                    return year >= minYear
                })
            }

            if (Number.isInteger(maxYear)) {
                normalizedApiData = normalizedApiData.filter((manga) => {
                    if (!manga.started_date) return false
                    const year = new Date(manga.started_date).getUTCFullYear()
                    return year <= maxYear
                })
            }

            if (Number.isInteger(minChapters)) {
                normalizedApiData = normalizedApiData.filter((manga) => Number.isInteger(manga.total_chapters) && manga.total_chapters >= minChapters)
            }

            if (Number.isInteger(maxChapters)) {
                normalizedApiData = normalizedApiData.filter((manga) => Number.isInteger(manga.total_chapters) && manga.total_chapters <= maxChapters)
            }

            const insertedManga = await insertMissingManga(client, normalizedApiData) || []

            const topUpIds = insertedManga
                .map((manga) => manga.id)
                .filter((id) => Number.isInteger(id) && !mergedIdSet.has(id))

            if (topUpIds.length > 0) {
                const topUpResult = await client.query(`
                    SELECT 
                        m.id,
                        m.title,
                        m.total_chapters,
                        m.description,
                        m.type,
                        m.cover_image_url,
                        m.status,
                        m.started_date,
                        m.end_date,
                        COALESCE((
                            SELECT ARRAY_AGG(g.name ORDER BY g.name)
                            FROM manga_genres mg
                            JOIN genres g ON g.id = mg.genre_id
                            WHERE mg.manga_id = m.id
                        ), '{}'::varchar[]) AS genres
                    FROM manga m
                    WHERE m.id = ANY($1::int[])
                    ORDER BY LENGTH(m.title) ASC, m.total_chapters DESC NULLS LAST, ARRAY_POSITION($1::int[], m.id)
                    `, [topUpIds]
                )

                for (const topUp of topUpResult.rows) {
                    if (mergedRows.length >= limit) {
                        break
                    }
                    if (!mergedIdSet.has(topUp.id)) {
                        mergedRows.push(topUp)
                        mergedIdSet.add(topUp.id)
                    }
                }
            }
        }

        mergedRows.sort((a, b) => {
            const aLen = (a.title || '').length
            const bLen = (b.title || '').length

            if (aLen !== bLen) {
                return aLen - bLen
            }

            const aChapters = Number.isInteger(a.total_chapters) ? a.total_chapters : -1
            const bChapters = Number.isInteger(b.total_chapters) ? b.total_chapters : -1

            if (aChapters !== bChapters) {
                return bChapters - aChapters
            }

            return b.id - a.id
        })

        if (mergedRows.length > limit) {
            mergedRows.length = limit
        }

        await client.query('COMMIT')

        const mergedTotal = Math.max(total, offset + mergedRows.length, apiTotal)
        const currentPage = Math.floor(offset / limit) + 1
        const lastPage = Math.max(1, Math.ceil(mergedTotal / limit))

        return res.json({
            pagination: {
                last_visible_page: lastPage,
                has_next_page: (offset + mergedRows.length < mergedTotal) || apiHasNextPage,
                current_page: currentPage,
                items: {
                    count: mergedRows.length,
                    total: mergedTotal,
                    per_page: limit
                }
            },
            data: mergedRows
        })
    } catch (error){
        await client.query('ROLLBACK')
        reportError('searchManga', error)
        return res.status(500).json({error: error.message})
    } finally {
        await client.release()
    }
}



module.exports = {
    getPopular,
    getManga,
    getMangas,
    searchManga
}