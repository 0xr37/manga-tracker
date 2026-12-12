const pool = require('../db');

/**
 * 
 * @param {object} obj 
 * @param {string[]} params 
 * @returns {string[]}
 */
function filterFilter(obj, params) {
    return obj
    .map(key => key.toLowerCase())
    .filter(key => params.includes(key))
}

// if filter is defined but empty func will return empty object
function transformFilter(obj){
    return obj 
    ? (Array.isArray(obj) ? obj : obj.split(',')).map(key => key.toLowerCase().trim()) 
    : undefined
}

async function test(req, res, next){
    const {q: title, something} = req.query

    console.log(``)
}

// tittle
// x genres
// x status
// sort
// order - sort direction, asd / desc 
// x type
// popularity (based on how many people have it in their thing)
// chapter amount; <, >, = 
// description (full-text search in postgres); seperate api endpoint for this
// limit = 50
// page/offset

// check if these exist in db:
// genres
// status
// type

// 
// order - is it asc / desc
async function validateParams(req, res, next) {
    const {
        q: title,
        genres,
        status,
        type,
        min_year,
        max_year,
        min_chapters,
        max_chapters,
        limit,
        page,
        offset
    } = req.query

    const genreArray = transformFilter(genres)
    const statusArray = transformFilter(status)
    const typeArray = transformFilter(type)

    const currentYear = new Date().getFullYear() + 1
    const parsedLimit = limit === undefined ? 25 : Number(limit)
    const parsedPage = page === undefined ? 1 : Number(page)
    const parsedOffset = offset === undefined ? null : Number(offset)
    const parsedMinYear = min_year === undefined ? null : Number(min_year)
    const parsedMaxYear = max_year === undefined ? null : Number(max_year)
    const parsedMinChapters = min_chapters === undefined ? null : Number(min_chapters)
    const parsedMaxChapters = max_chapters === undefined ? null : Number(max_chapters)

    if (!Number.isInteger(parsedLimit) || parsedLimit < 1 || parsedLimit > 50) {
        return res.status(400).json({error: 'limit must be an integer between 1 and 50'})
    }

    if (!Number.isInteger(parsedPage) || parsedPage < 1) {
        return res.status(400).json({error: 'page must be a positive integer'})
    }

    if (parsedOffset !== null && (!Number.isInteger(parsedOffset) || parsedOffset < 0)) {
        return res.status(400).json({error: 'offset must be a non-negative integer'})
    }

    if (parsedMinYear !== null && (!Number.isInteger(parsedMinYear) || parsedMinYear < 1900 || parsedMinYear > currentYear)) {
        return res.status(400).json({error: `min_year must be an integer between 1900 and ${currentYear}`})
    }

    if (parsedMaxYear !== null && (!Number.isInteger(parsedMaxYear) || parsedMaxYear < 1900 || parsedMaxYear > currentYear)) {
        return res.status(400).json({error: `max_year must be an integer between 1900 and ${currentYear}`})
    }

    if (parsedMinYear !== null && parsedMaxYear !== null && parsedMinYear > parsedMaxYear) {
        return res.status(400).json({error: 'min_year cannot be larger than max_year'})
    }

    if (parsedMinChapters !== null && (!Number.isInteger(parsedMinChapters) || parsedMinChapters < 0)) {
        return res.status(400).json({error: 'min_chapters must be a non-negative integer'})
    }

    if (parsedMaxChapters !== null && (!Number.isInteger(parsedMaxChapters) || parsedMaxChapters < 0)) {
        return res.status(400).json({error: 'max_chapters must be a non-negative integer'})
    }

    if (parsedMinChapters !== null && parsedMaxChapters !== null && parsedMinChapters > parsedMaxChapters) {
        return res.status(400).json({error: 'min_chapters cannot be larger than max_chapters'})
    }

    req.searchParams = {
        q: undefined,
        genres: undefined,
        status: undefined,
        type: undefined,
        minYear: parsedMinYear,
        maxYear: parsedMaxYear,
        minChapters: parsedMinChapters,
        maxChapters: parsedMaxChapters,
        limit: parsedLimit,
        page: parsedPage,
        offset: parsedOffset === null ? (parsedPage - 1) * parsedLimit : parsedOffset
    }

    if (title && typeof title === 'string' && title.trim().length > 0){
        req.searchParams.q = title.trim()
    }

    if (statusArray && statusArray.length > 0) {
        const validStatuses = ['releasing', 'finished', 'not_yet_released', 'hiatus']
        const statuses = filterFilter(statusArray, validStatuses)
        const invalidStatus = statusArray.filter(item => !validStatuses.includes(item))

        if (invalidStatus.length > 0) {
            return res.status(400).json({error: `wrong status provided: ${invalidStatus.join(', ')}`})
        }

        req.searchParams.status = statuses
    }

    if (typeArray && typeArray.length > 0){
        const validTypes = ['manga', 'manhwa', 'manhua', 'novel', 'lightnovel']
        const types = filterFilter(typeArray, validTypes)
        const invalidType = typeArray.filter(item => !validTypes.includes(item))

        if (invalidType.length > 0) {
            return res.status(400).json({error: `wrong type provided: ${invalidType.join(', ')}`})
        }

        req.searchParams.type = types
    }

    let client
    try {
        if (genreArray && genreArray.length > 0){
            client = await pool.connect()

            const response = await client.query(`
                SELECT id, name
                FROM genres
                WHERE LOWER(name) = ANY($1)
                `, [genreArray]
            )

            const rows = response.rows
            const dbGenres = rows.map(row => row.name.toLowerCase())
            const unMatchingRows = genreArray.filter(genre => !dbGenres.includes(genre))

            if (unMatchingRows.length > 0){
                return res.status(400).json({error: `Wrong arguments provided for genres: ${unMatchingRows.join(', ')}`})
            }

            if (response.rowCount > 0){
                req.searchParams.genres = rows.map(row => row.id)
            } else {
                return res.status(400).json({error: "No matching genre's were found"})
            }
        }
    } finally {
        if (client) {
            client.release()
        }
    }

    next()
}

module.exports = {
    validateParams
}