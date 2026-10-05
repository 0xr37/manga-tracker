const express = require('express');
const pool = require('../db');

const {anilist_fetch, tenrai_fetch, tenrai_dataNorm} = require('../services/api_fetch')

async function upsertGenre(client, genre) {
    if (!Number.isInteger(genre?.id) || !genre?.name) return;

    await client.query(
        `INSERT INTO genres (id, name)
         VALUES ($1, $2)
         ON CONFLICT (id) DO UPDATE
         SET name = EXCLUDED.name`,
        [genre.id, genre.name]
    );
}

async function insertMangaGenres(client, mangaId, genreIds) {
    if (!genreIds.length) return;

    await client.query(
        `INSERT INTO manga_genres (manga_id, genre_id)
         SELECT $1, UNNEST($2::int[])
         ON CONFLICT DO NOTHING`,
        [mangaId, genreIds]
    );
}

async function insertMissingManga(client, mangaData){
    const malIds = mangaData.map(manga => manga.mal_id).filter(id => id !== null);

    if (malIds.length === 0 ){
        return;
    }

    // Get existing mal_ids in manga_reference
    const existingMangas = await client.query(`
        SELECT mal_id FROM manga_reference
        WHERE mal_id = ANY($1::int[])
        `, [malIds]
    )

    const existingIds = new Set(existingMangas.rows.map(row => row.mal_id))

    for (const manga of mangaData){
        // check if the manga we're trying to upsert already exists in manga_refernce
        if (manga.mal_id === null || existingIds.has(manga.mal_id)){
            continue;
        }

        // if not insert manga into manga table
        const mangaResult = await client.query(`
            INSERT INTO manga (title, total_chapters, description, type, cover_image_url, status, source)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING id
            `, [manga.title, 
                manga.chapters, 
                manga.description, 
                manga.type, 
                manga.cover_image_url, 
                manga.status,
                manga.source]
        )

        const mangaResultID = mangaResult.rows[0].id;

        // and insert manga into manga_reference
        await client.query(`
            INSERT INTO manga_reference (id, mal_id)
            VALUES ($1, $2)
            `, [mangaResultID, manga.mal_id]
        )
    }
}

async function getTop50MangaTenrai(){
    const params = new URLSearchParams({
        page: 1,
        limit: 50,
        type: "manga,manhwa,manhua"
    })

    const result = await tenrai_fetch(params)

    return tenrai_dataNorm(result);
}

exports.getPopular = async (req, res) => {
    const client = await pool.connect()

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

        // if not get top 50
        const mangaData = await getTop50MangaTenrai();

        // save any manga results that don't already exist to the appropriate tables
        await insertMissingManga(client, mangaData);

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
        console.error('getPopular failed', {
            message: error.message,
            stack: error.stack,
            mangaCount: mangaData?.length,
        });
        res.status(500).json({error: error.message})
    } finally {
        await client.release() 
    }
}