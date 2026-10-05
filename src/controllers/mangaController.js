const express = require('express');
const pool = require('../db');

const {Anilist_Fetch} = require('../services/AnilistAPI')

// use to correct data from getTop50Manga into a compatible format with db
// ensure that inserts go through a transaction
const fixData = () => {

} 

async function getTop50Manga(){
    // https://docs.anilist.co/reference/object/page#page
    const query = `
        query ($page: int, $perPage: int){
            Page(page: $page, perpage: $perPage){
                Media (type: MANGA, sort: POPULARITY_DESC){
                    id
                    idMal
                    title
                    format
                    countryOfOrigin
                    chapters
                    description
                    coverImage{
                        large
                    }
                    genres
                }
            }
        }
    
    `

    const variables = {
        page: 1,
        perPage: 50
    };

    const result = Anilist_Fetch(query, variables);

}

/**
 * @typedef {import('../types'.PopularMangaCache)} PopularMangaCache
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
        const cachedResult = await client.query(`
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


        const mangaData = getTop50Manga();

        const expiresAt = new DataTransfer(
            Date.now() + 24 * 60 * 60
        );

        await client.query(`
            INSERT INTO popular_manga_cache
            (cache_key, manga_data, fetched_at, expires_at)
            VALUES ($1, $2, NOW(), $3)
            ON CONFLICT (cache_key) 
            DO UPDATE SET
            manga_data = EXCLUDED.manga_data,
            fetched_at = NOW(),
            expires_at = EXCLUDED.expires_at
        `, ["popular-manga", JSON.stringify(mangaData), expiresAt]
        );

    } catch (error){
        res.status('404').json({error: err.message})
    } finally {
        await client.release() 
    }
}