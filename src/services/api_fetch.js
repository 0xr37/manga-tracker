const { response } = require("express");

exports.anilist_fetch = async (query, variables, url = "https://graphql.anilist.co") => {
    const response = await fetch(url, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        body: JSON.stringify({
            query: query,
            variables: variables
        })
    })

    if (!response.ok){
        throw new Error(`HTTP Error: ${response.status}`)
    }

    const result = response.json();

    if (result.errors){
        throw new Error(result.errors.map(error => error.message).join(", "))
    }

    return result;
}

/**
 * 
 * @param {string} endpoint 
 * @param {URLSearchParams} params 
 * @returns {json}
 */
exports.tenrai_fetch = async (endpoint, params = null) => {
    const base = "https://api.tenrai.org/v1/"
    var api_url = `${base}${endpoint}`

    if (params !== null){
        api_url = `${api_url}?${params.toString()}`;
    }

    const response = await fetch(api_url);
    if (!response.ok || response.status !== 200){
        const errorText = await response.text();

        throw new Error(`Request failed: ${response.status} ${response.statusText}\n${errorText}`)
    }

    return response.json()
}

exports.tenrai_dataNorm = (rawMangaData) => {

    const statusMap = {
        Finished: 'finished',
        Publishing: 'releasing',
        'Not yet aired': 'not_yet_released',
        'On Hiatus': 'hiatus',
        'Not yet published': 'not_yet_released'
    }

    const allowedTypes = new Set([
        "Novel",
        "Light Novel",
        "Manga",
        "Manhwa",
        "Manhua"
    ])

    // tenrai api returns data as a json object when theres only one result
    const mangaList = Array.isArray(rawMangaData.data) ? rawMangaData.data : [rawMangaData.data]

    const parseDate = (inputDate) => {
        if (!inputDate) return null
        const dateObj = new Date(inputDate)
        if (Number.isNaN(dateObj.getTime())) return null

        return dateObj.toISOString().split('T')[0]
    }

    const mapType = (inputType) => {
        if (!inputType) return 'manga'
        return inputType.toLowerCase().replace(' ', '')
    }

    return mangaList.filter((manga) => allowedTypes.has(manga.type)).map(manga => ({
        mal_id: manga.mal_id,
        title: manga.title_english ?? manga.title,
        total_chapters: manga.chapters,
        description: manga.synopsis,
        type: mapType(manga.type),
        cover_image_url: manga.images.jpg.image_url,
        status: statusMap[manga.status] || 'finished',
        started_date: parseDate(manga?.published?.from),
        end_date: parseDate(manga?.published?.to),
        source: 'tenrai',
        genres: (manga.genres || [])
            .filter((genre) => Number.isInteger(genre.mal_id) && genre.name)
            .map((genre) => ({
                id: genre.mal_id,
                name: genre.name // remove this down the line and create endpoint for retrieving genre names
            }))
    }));
}

async function getTop50MangaAniList(){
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
}