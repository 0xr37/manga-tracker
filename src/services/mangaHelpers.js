
const {tenrai_fetch, tenrai_dataNorm} = require('../services/api_fetch')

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
    const insertedManga = [];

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

        //console.log(manga)
        // if not insert manga into manga table
        const mangaResult = await client.query(`
            INSERT INTO manga (title, total_chapters, description, type, cover_image_url, status, source)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING id
            `, [manga.title, 
                manga.total_chapters, 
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

        if (manga.genres && Array.isArray(manga.genres)) {
            for (const genre of manga.genres) {
                await upsertGenre(client, genre);
            }
            const genreIds = manga.genres.map(g => g.id).filter(id => Number.isInteger(id));
            if (genreIds.length > 0) {
                await insertMangaGenres(client, mangaResultID, genreIds);
            }
        }

        const {mal_id, ...newMangaData} = manga;

        insertedManga.push({
            id: mangaResultID,
            ...newMangaData
        })
    }

    return insertedManga;
}

async function getTop50MangaTenrai(){
    const params = new URLSearchParams({
        page: 1,
        limit: 50,
        type: "manga,manhwa,manhua"
    })

    const result = await tenrai_fetch('top/manga', params)

    return tenrai_dataNorm(result);
}

function omitParams(obj){
    return obj.map(({source, genres, ...rest}) => rest)
}

async function fetchMangaByMalID(id, client){
    const mangaData = omitParams(await insertMissingManga(client, tenrai_dataNorm(await tenrai_fetch(`manga/${id}`))))

    return mangaData;
}

// checks if id is in manga_reference table
/**
 * 
 * @param {import('pg').PoolClient} client 
 * @param {(string|number)} id 
 * @param {string} key 
 * @returns 
 */
async function findMangaByID(client, id, key = 'id'){
   return await client.query(`
        SELECT id, mal_id
        FROM manga_reference
        WHERE ${key} = $1
        `, [id]
    )
}

// gets manga info by its id
async function getMangaByID(client, id){
    return await client.query(`
        SELECT id, title, total_chapters, description, type, cover_image_url, status
        FROM manga
        WHERE id = $1
        `, [id]
    )
}

module.exports = {
    upsertGenre,
    insertMangaGenres,
    insertMissingManga,
    getTop50MangaTenrai,
    omitParams,
    fetchMangaByMalID,
    findMangaByID,
    getMangaByID
};