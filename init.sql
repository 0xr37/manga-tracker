CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    pfp_url VARCHAR(500),
    state VARCHAR(20) NOT NULL CHECK (state IN ('PUBLIC', 'PRIVATE')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE manga (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    total_chapters INT CHECK (total_chapters IS NULL OR total_chapters >= 0),
    description TEXT,
    started_date DATE,
    end_date DATE,
    type VARCHAR(20) DEFAULT 'manga' CHECK (type IN ('manga', 'manhwa', 'manhua', 'novel', 'lightnovel')),
    cover_image_url VARCHAR(500),
    status VARCHAR(20) DEFAULT 'finished' CHECK (status IN ('releasing', 'finished', 'not_yet_released', 'hiatus')),
    source VARCHAR(20) DEFAULT 'tenrai' CHECK (source IN ('tenrai', 'anilist', 'mal')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE popular_manga_cache (
    cache_key TEXT PRIMARY KEY,
    manga_data JSONB NOT NULL,
    fetched_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE manga_reference (
    id INT PRIMARY KEY REFERENCES manga(id) ON DELETE CASCADE,
    anilist_ID INT UNIQUE CHECK (AniList_ID IS NULL OR AniList_ID >= 0 ),
    mal_id INT UNIQUE CHECK (MAL_ID >= 0)
);

CREATE TABLE genres (
    id INT PRIMARY KEY, -- MAL id
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE user_manga (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    manga_id INT NOT NULL,
    status VARCHAR(20) NOT NULL CHECK (status IN ('reading', 'completed', 'paused', 'planning')),
    chapters_read INT NOT NULL DEFAULT 0 CHECK (chapters_read >= 0),
    started_date DATE,
    completed_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (manga_id) REFERENCES manga(id) ON DELETE CASCADE,
    UNIQUE (user_id, manga_id)
);

CREATE TABLE manga_genres (
    manga_id INT NOT NULL,
    genre_id INT NOT NULL,

    PRIMARY KEY (manga_id, genre_id),

    FOREIGN KEY (manga_id) REFERENCES manga(id) ON DELETE CASCADE,
    FOREIGN KEY (genre_id) REFERENCES genres(id) ON DELETE CASCADE
);

CREATE INDEX idx_manga_genres_genre ON manga_genres (genre_id);

CREATE TABLE ratings (
    id SERIAL PRIMARY KEY,
    user_manga_id INT NOT NULL,
    rating INT CHECK (rating >= 0 AND rating <= 10),
    comment TEXT,
    FOREIGN KEY (user_manga_id) REFERENCES user_manga(id) ON DELETE CASCADE,
    UNIQUE (user_manga_id)
);

CREATE INDEX idx_ratings_um_id ON ratings (user_manga_id);

CREATE TABLE follows (
    id SERIAL PRIMARY KEY,
    follower_id INT NOT NULL,
    following_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (follower_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (following_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE (follower_id, following_id),
    CHECK (follower_id != following_id)
);

CREATE INDEX idx_follows_following ON follows (following_id);

CREATE TABLE activity_history (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    manga_id INT NOT NULL,
    action_type VARCHAR(30) NOT NULL
        CHECK (action_type IN (
            'added_manga',
            'status_changed',
            'chapters_updated',
            'rated',
            'comment_added'
        )),
    old_value VARCHAR(255),
    new_value VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (manga_id) REFERENCES manga(id) ON DELETE CASCADE
);

CREATE INDEX idx_user_created ON activity_history (user_id, created_at);
CREATE INDEX idx_manga_created ON activity_history (manga_id, created_at);

CREATE TABLE refreshTokens(
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    token_hash TEXT NOT NULL UNIQUE,
    expires_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)