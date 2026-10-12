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

    if (!Number.isInteger(mangaID) && !(mangaID >= 0)){
        res.status(400).json({message: "id must be a valid integer"})
        return;
    }
    if (malID !== undefined){
        malID = Number(malID)
        if (!Number.isInteger(malID) && !(malID > 0)){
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


async function getGenres(req, res) {
    try {
        const result = await pool.query(`
            SELECT id, name
            FROM genres
            ORDER BY name
        `);

        return res.json(result.rows);
    } catch (error) {
        reportError('getGenres', error);
        return res.status(500).json({
            error: "Failed to retrieve genres"
        });
    }
}

module.exports = {
    getPopular,
    getManga,
    getMangas,
    getGenres
}