const pool = require('../db');

const {
    insertMissingManga,
    getTop50MangaTenrai,
    omitParams,
    fetchMangaByMalID,
    findMangaByID,
    getMangaByID,
    searchMangaTenrai
} = require('../services/mangaHelpers');

function reportError(funcName, error) {
    console.error(`${funcName} failed`, {
        message: error.message,
        stack: error.stack
    });
}

// Retrieve popular manga using a 24-hour database cache
async function getPopular(req, res) {
    let client;

    try {
        client = await pool.connect();
        await client.query('BEGIN');

        const cachedResult = await client.query(`
            SELECT manga_data, expires_at
            FROM popular_manga_cache
            WHERE cache_key = $1
        `, ['popular-manga']);

        const cached = cachedResult.rows[0];

        // Return cached data if it has not expired
        if (cached && new Date(cached.expires_at) > new Date()) {
            await client.query('COMMIT');
            return res.json(cached.manga_data);
        }

        console.log('Creating new popular manga cache');

        // Retrieve popular manga from the external REST API
        let mangaData = await getTop50MangaTenrai();

        // Store missing manga and prepare the response
        mangaData = omitParams(
            await insertMissingManga(client, mangaData)
        );

        const expiresAt = new Date(
            Date.now() + 24 * 60 * 60 * 1000
        );

        // Insert or update the cached results
        await client.query(`
            INSERT INTO popular_manga_cache
                (cache_key, manga_data, fetched_at, expires_at)
            VALUES ($1, $2, NOW(), $3)
            ON CONFLICT (cache_key)
            DO UPDATE SET
                manga_data = EXCLUDED.manga_data,
                fetched_at = NOW(),
                expires_at = EXCLUDED.expires_at
        `, [
            'popular-manga',
            JSON.stringify(mangaData),
            expiresAt
        ]);

        await client.query('COMMIT');

        return res.json(mangaData);

    } catch (error) {
        if (client) {
            await client.query('ROLLBACK').catch(rollbackError => {
                reportError('getPopular rollback', rollbackError);
            });
        }

        reportError('getPopular', error);

        return res.status(500).json({
            error: 'Failed to retrieve popular manga'
        });

    } finally {
        if (client) {
            client.release();
        }
    }
}

// Retrieve all manga stored in the database
async function getMangas(req, res) {
    try {
        const result = await pool.query(`
            SELECT * FROM manga
        `);

        return res.json(result.rows);

    } catch (error) {
        reportError('getMangas', error);

        return res.status(500).json({
            error: 'Failed to retrieve manga'
        });
    }
}

// Retrieve an individual manga by database ID or MAL ID
async function getManga(req, res) {
    const mangaID = Number(req.params.id);
    let malID = req.query.malid;

    // Validate IDs before acquiring a database connection
    if (!Number.isSafeInteger(mangaID) || mangaID < 0) {
        return res.status(400).json({
            message: 'id must be a valid non-negative integer'
        });
    }

    if (malID !== undefined) {
        malID = Number(malID);

        if (!Number.isSafeInteger(malID) || malID <= 0) {
            return res.status(400).json({
                message: 'malID must be a valid positive integer'
            });
        }
    }

    let client;

    try {
        client = await pool.connect();
        await client.query('BEGIN');

        // First search using the internal database ID
        if (mangaID !== 0) {
            const result = await findMangaByID(client, mangaID);

            if (result.rowCount === 1) {
                const manga = result.rows[0];

                const mangaDetails = await getMangaByID(
                    client,
                    manga.id
                );

                await client.query('COMMIT');

                return res.json(mangaDetails.rows[0]);
            }
        }

        // A MAL ID is required if the internal ID was not found
        if (malID === undefined) {
            await client.query('COMMIT');

            return res.status(404).json({
                message: 'No entry found. Use malID instead'
            });
        }

        // Search the database using the external MAL ID
        const result = await findMangaByID(
            client,
            malID,
            'mal_id'
        );

        if (result.rowCount === 1) {
            const manga = result.rows[0];

            const mangaDetails = await getMangaByID(
                client,
                manga.id
            );

            await client.query('COMMIT');

            return res.json(mangaDetails.rows[0]);
        }

        // Fetch manga from the external API if not stored locally
        console.log(`Fetching new manga: ${mangaID}, ${malID}`);

        const mangaData = await fetchMangaByMalID(
            malID,
            client
        );

        if (!mangaData || !mangaData[0]) {
            await client.query('ROLLBACK');

            return res.status(404).json({
                message: 'Manga not found'
            });
        }

        await client.query('COMMIT');

        return res.json(mangaData[0]);

    } catch (error) {
        if (client) {
            await client.query('ROLLBACK').catch(rollbackError => {
                reportError('getManga rollback', rollbackError);
            });
        }

        reportError('getManga', error);

        return res.status(500).json({
            error: 'Failed to retrieve manga details'
        });

    } finally {
        if (client) {
            client.release();
        }
    }
}

// Retrieve available genres for frontend filtering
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
            error: 'Failed to retrieve genres'
        });
    }
}

// Search the external manga catalogue by title
async function searchManga(req, res) {
    const query = req.query.q;

    // Validate the search query
    if (
        typeof query !== 'string' ||
        query.trim().length < 2 ||
        query.trim().length > 100
    ) {
        return res.status(400).json({
            error: 'Search query must contain between 2 and 100 characters'
        });
    }

    let client;

    try {
        // Fetch matching manga before opening a database transaction
        const results = await searchMangaTenrai(query.trim());

        // Return an empty array if no manga matches the search
        if (results.length === 0) {
            return res.json([]);
        }

        client = await pool.connect();
        await client.query('BEGIN');

        // Store new manga and retrieve their internal database IDs
        const savedManga = await insertMissingManga(
            client,
            results
        );

        // Format results for the frontend
        const mangaData = omitParams(savedManga);

        await client.query('COMMIT');

        return res.json(mangaData);

    } catch (error) {
        if (client) {
            await client.query('ROLLBACK').catch(rollbackError => {
                reportError('searchManga rollback', rollbackError);
            });
        }

        reportError('searchManga', error);

        return res.status(500).json({
            error: 'Failed to search manga. Please try again later.'
        });

    } finally {
        if (client) {
            client.release();
        }
    }
}

module.exports = {
    getPopular,
    getManga,
    getMangas,
    getGenres,
    searchManga
};