/**
 * A user account
 *
 * @typedef {Object} User
 * @property {number} id
 * @property {string} username
 * @property {string} password_hash
 * @property {string|null} pfp_url
 * @property {UserState} state
 * @property {Timestamp|null} created_at
 * @property {Timestamp|null} updated_at
 */

/**
 * A manga title
 *
 * @typedef {Object} Manga
 * @property {number} id
 * @property {string} title
 * @property {string|null} author
 * @property {number|null} total_chapters
 * @property {string|null} description
 * @property {string|null} cover_image_url
 * @property {MangaStatus|null} status
 * @property {Timestamp|null} created_at
 */

/**
 * Cached popular manga data
 *
 * @typedef {Object} PopularMangaCache
 * @property {string} cache_key
 * @property {Object<string, *>} manga_data
 * @property {Timestamp} fetched_at
 * @property {Timestamp} expires_at
 */

/**
 * External references for a manga
 *
 * @typedef {Object} MangaReference
 * @property {number} id
 * @property {number|null} AniList_ID
 * @property {number|null} MAL_ID
 */

/**
 * A manga genre
 *
 * @typedef {Object} Genre
 * @property {number} id
 * @property {string} name
 * @property {string} slug
 */

/**
 * A manga saved to a user's library
 *
 * @typedef {Object} UserManga
 * @property {number} id
 * @property {number} user_id
 * @property {number} manga_id
 * @property {UserMangaStatus} status
 * @property {number} chapters_read
 * @property {DateOnly|null} started_date
 * @property {DateOnly|null} completed_date
 * @property {Timestamp|null} created_at
 * @property {Timestamp|null} updated_at
 */

/**
 * Relationship between a manga and a genre
 *
 * @typedef {Object} MangaGenre
 * @property {number} manga_id
 * @property {number} genre_id
 */

/**
 * A rating and optional comment for a user's manga entry
 *
 * @typedef {Object} Rating
 * @property {number} id
 * @property {number} user_manga_id
 * @property {number|null} rating
 * @property {string|null} comment
 */

/**
 * A user-following relationship
 *
 * @typedef {Object} Follow
 * @property {number} id
 * @property {number} follower_id
 * @property {number} following_id
 * @property {Timestamp|null} created_at
 */

/**
 * A recorded user activity activity events
 *
 * @typedef {Object} ActivityHistory
 * @property {number} id
 * @property {number} user_id
 * @property {number} manga_id
 * @property {ActivityActionType} action_type
 * @property {string|null} old_value
 * @property {string|null} new_value
 * @property {Timestamp|null} created_at
 */