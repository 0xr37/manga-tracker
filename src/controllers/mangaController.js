const express = require('express');
const pool = require('../db');

/**
 * @typedef {import('../types').PopularMangaCache} PopularMangaCache
 */

exports.getManga = async (req, res) => {
    try{
        const result = pool.query(
            "SELECT * from manga"
        );

        if (result.length > 0){
            return res.json(result)
        }

    } catch (error){
        res.status('404').json({error: err.message})
    }
}

exports.getPopular = async (req, res) => {
    const client = pool.connect()

    try {
        const cachedResult = await client.query(
            `
            SELECT manga_data, fetch_at 
            FROM popular_manga_cache
            WHERE cache_key = $1
            `, ["popular-manga"]
        )

        /**@type {PopularMangaCache} */
        const cached = cachedResult.rows[0];

        if (cached && new Date(cached.expires_at) > new Date()){
            return res.json(cached.manga_data);
        }
    } catch (error){
        res.status('404').json({error: err.message})
    }
}