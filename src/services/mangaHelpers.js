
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

/**
 * 
 * @param {import('pg').PoolClient} client 
 * @param {JSON} mangaData 
 * @returns 
 */
async function insertMissingManga(client, mangaData){
    const malIds = mangaData.map(manga => manga.mal_id).filter(id => id !== null);
    const returnData = [];

    if (malIds.length === 0 ){
        return;
    }

    const existingMangas = await client.query(`
        SELECT id, mal_id FROM manga_reference
        WHERE mal_id = ANY($1::int[])
        `, [malIds]
    )

    // constant mapping the mal_id to row.id. This contains any existing entries that we already have within our db
    const existingIds = new Map(existingMangas.rows.map(row => [row.mal_id, row.id]))

    for (const manga of mangaData){
        if (manga.mal_id === null){
            continue;
        }

        // check if manga already exists in db
        if (existingIds.has(manga.mal_id)){
            const id = existingIds.get(manga.mal_id)

            // update any records with new data
            await client.query(`
                UPDATE manga
                SET
                    title = COALESCE($2, title),
                    total_chapters = COALESCE($3, total_chapters),
                    description = COALESCE($4, description),
                    type = COALESCE($5, type),
                    cover_image_url = COALESCE($6, cover_image_url),
                    status = COALESCE($7, status),
                    started_date = COALESCE($8, started_date),
                    end_date = COALESCE($9, end_date)
                WHERE id = $1
                `, [
                    id,
                    manga.title,
                    manga.total_chapters,
                    manga.description,
                    manga.type,
                    manga.cover_image_url,
                    manga.status,
                    manga.started_date,
                    manga.end_date
                ]
            )

            const {mal_id, ...newMangaData} = manga;

            // use local id instead of mal_id
            returnData.push({
                id: id,
                ...newMangaData
            })
            continue;
        }

        const mangaResult = await client.query(`
            INSERT INTO manga (title, total_chapters, description, type, cover_image_url, status, started_date, end_date, source)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
            RETURNING id
            `, [manga.title, 
                manga.total_chapters, 
                manga.description, 
                manga.type, 
                manga.cover_image_url, 
                manga.status,
                manga.started_date,
                manga.end_date,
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

        returnData.push({
            id: mangaResultID,
            ...newMangaData
        })
    }

    return returnData;
}

async function getTop50MangaTenrai(){
    const params = new URLSearchParams({
        page: 1,
        limit: 50,
        type: "manga,manhwa,manhua,novel,lightnovel"
    })

    const result = await tenrai_fetch('top/manga', params)
    console.log("API result count:", result.data?.length);

    const normalized = tenrai_dataNorm(result);
    console.log("Normalized result count:", normalized.length);

    const missing = findMissingMalIds(result, normalized)

    if (missing.length > 0){
        console.log("Missing mal_ids:", missing);
        console.log(`\nTotal missing: ${missing.length}`);
    }

    return normalized;
}

function omitParams(obj){
    return obj.map(({source, genres, ...rest}) => ({
        ...rest,
        genres: (genres || []).map(genre => genre.name)
    }))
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
        FROM manga
        WHERE m.id = $1
        `, [id]
    )
}

// debugging incase api output doesnt match normalizeddata
function findMissingMalIds(apiOutput, normalizedData) {
  // Extract mal_ids from normalized data (create a Set for O(1) lookup)
  const normalizedMalIds = new Set(normalizedData.map(item => item.mal_id));
  
  // Find mal_ids in API data that aren't in normalized data
  const missingMalIds = apiOutput.data
    .map(item => item.mal_id)
    .filter(malId => !normalizedMalIds.has(malId));
  
  return missingMalIds;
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