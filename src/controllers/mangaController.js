const express = require('express');
const pool = require('../db');

const {anilist_fetch, tenrai_fetch, tenrai_dataNorm} = require('../services/api_fetch')

const { upsertGenre, 
    insertMangaGenres, 
    insertMissingManga, 
    getTop50MangaTenrai
} = require('../services/mangaHelpers');

exports.getPopular = async (req, res) => {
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
            console.log(`Cached date: ${cached.expires_at}\nTime: ${Date.now()}\nNeed new cache:${cached.expires_at > Date.now()}`)
        } else{
            console.log(`No existing cache`)
        }

        // if not get top 50
        mangaData = await getTop50MangaTenrai();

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