CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE manga (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255),
    total_chapters INT CHECK (total_chapters IS NULL OR total_chapters >= 0),
    description TEXT,
    cover_image_url VARCHAR(500),
    status ENUM('Ongoing', 'Completed') DEFAULT 'Ongoing',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE manga_reference (
	id INT PRIMARY KEY AUTO_INCREMENT,
	AniList_ID INT CHECK (AniList_ID >= 0),
	MAL_ID INT CHECK (MAL_ID >= 0)
)

CREATE TABLE user_manga (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    manga_id INT NOT NULL,
    status ENUM('Reading', 'Completed', 'Paused', 'Planning') NOT NULL,
    chapters_read INT NOT NULL DEFAULT 0 CHECK (chapters_read >= 0),
    started_date DATE,
    completed_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (manga_id) REFERENCES manga(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_manga (user_id, manga_id)
);

CREATE TABLE manga_genres (
    manga_id INT NOT NULL,
    genre_id INT NOT NULL,

    PRIMARY KEY (manga_id, genre_id),

    FOREIGN KEY (manga_id) REFERENCES manga(id) ON DELETE CASCADE,
    FOREIGN KEY (genre_id) REFERENCES genres(id) ON DELETE CASCADE,

    INDEX idx_manga_genres_genre (genre_id)
);

CREATE TABLE genres (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL,

    UNIQUE KEY unique_genre_name (name),
    UNIQUE KEY unique_genre_slug (slug)
);

CREATE TABLE ratings (
	id INT PRIMARY KEY AUTO_INCREMENT,
	user_manga_id INT NOT NULL,
	rating INT CHECK (rating >= 0 AND rating <= 10),
	comment TEXT,
	FOREIGN KEY (user_manga_id) REFERENCES user_manga(id) ON DELETE CASCADE,
	UNIQUE KEY unique_user_manga_rating (user_manga_id)
)

CREATE TABLE follows (
    id INT PRIMARY KEY AUTO_INCREMENT,
    follower_id INT NOT NULL,
    following_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (follower_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (following_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_follow (follower_id, following_id),
    CHECK (follower_id != following_id)
    INDEX idx_follows_following (following_id)
);


CREATE TABLE activity_history (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    manga_id INT NOT NULL,
    action_type ENUM('added_manga', 'status_changed', 'chapters_updated', 'rated', 'comment_added') NOT NULL,
    old_value VARCHAR(255),
    new_value VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (manga_id) REFERENCES manga(id) ON DELETE CASCADE,
    INDEX idx_user_created (user_id, created_at),
    INDEX idx_manga_created (manga_id, created_at)
);
