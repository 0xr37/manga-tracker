let mangaList = [];

const mangaGrid = document.getElementById("manga-grid");
const searchForm = document.querySelector(".search-form");
const searchInput = document.getElementById("manga-search");
const genreFilter = document.getElementById("genre-filter");
const statusFilter = document.getElementById("status-filter");
const typeFilter = document.getElementById("type-filter");
const clearFiltersButton = document.getElementById("clear-filters");

function createMangaCard(manga) {
    const card = document.createElement("article");
    card.classList.add("manga-card");

    card.addEventListener("click", function() {
        window.location.href =
            `manga.html?id=${encodeURIComponent(manga.mal_id)}`;
    });

    const cover = document.createElement("div");
    cover.classList.add("manga-cover");

    const image = document.createElement("img");
    image.src = manga.cover_image_url;
    image.alt = `${manga.title} cover`;

    cover.appendChild(image);

    const info = document.createElement("div");
    info.classList.add("manga-info");

    const title = document.createElement("h3");
    title.textContent = manga.title;

    const genres = document.createElement("p");

    const genreNames = manga.genres.map(function(genre) {
        return genre.name;
    });

    genres.textContent = genreNames.join(" • ");

    const status = document.createElement("span");
    status.classList.add("status-badge");

    const statusClass = manga.status
        .toLowerCase()
        .replaceAll(" ", "-");

    status.classList.add(`status-${statusClass}`);
    status.textContent = manga.status;

    const chapters = document.createElement("span");

    chapters.textContent =
        manga.chapters !== null
            ? `${manga.chapters} chapters`
            : "Chapters unknown";

    info.appendChild(title);
    info.appendChild(genres);
    info.appendChild(status);
    info.appendChild(chapters);

    card.appendChild(cover);
    card.appendChild(info);

    mangaGrid.appendChild(card);
}

function displayManga(manga) {
    mangaGrid.innerHTML = "";

    if (manga.length === 0) {
        mangaGrid.innerHTML = "<p>No manga found.</p>";
        return;
    }

    manga.forEach(createMangaCard);
}

function populateFilters() {
    const genres = new Set();
    const statuses = new Set();
    const types = new Set();

    mangaList.forEach(function(manga) {
        manga.genres.forEach(function(genre) {
            genres.add(genre.name);
        });

        if (manga.status) {
            statuses.add(manga.status);
        }

        if (manga.type) {
            types.add(manga.type);
        }
    });

    genreFilter.innerHTML =
        '<option value="">All Genres</option>';

    statusFilter.innerHTML =
        '<option value="">All Statuses</option>';

    typeFilter.innerHTML =
        '<option value="">All Types</option>';

    [...genres].sort().forEach(function(genre) {
        const option = document.createElement("option");

        option.value = genre;
        option.textContent = genre;

        genreFilter.appendChild(option);
    });

    [...statuses].sort().forEach(function(status) {
        const option = document.createElement("option");

        option.value = status;
        option.textContent = status;

        statusFilter.appendChild(option);
    });

    [...types].sort().forEach(function(type) {
        const option = document.createElement("option");

        option.value = type;
        option.textContent = type;

        typeFilter.appendChild(option);
    });
}

function filterManga() {
    const searchTerm =
        searchInput.value.trim().toLowerCase();

    const selectedGenre = genreFilter.value;
    const selectedStatus = statusFilter.value;
    const selectedType = typeFilter.value;

    const results = mangaList.filter(function(manga) {
        const genreNames = manga.genres.map(function(genre) {
            return genre.name;
        });

        const matchesSearch =
            manga.title.toLowerCase().includes(searchTerm);

        const matchesGenre =
            selectedGenre === "" ||
            genreNames.includes(selectedGenre);

        const matchesStatus =
            selectedStatus === "" ||
            manga.status === selectedStatus;

        const matchesType =
            selectedType === "" ||
            manga.type === selectedType;

        return (
            matchesSearch &&
            matchesGenre &&
            matchesStatus &&
            matchesType
        );
    });

    displayManga(results);
}

function clearFilters() {
    searchInput.value = "";
    genreFilter.value = "";
    statusFilter.value = "";
    typeFilter.value = "";

    displayManga(mangaList);
}

async function loadManga() {
    mangaGrid.innerHTML = "<p>Loading manga...</p>";

    try {
        const response = await fetch("/manga/top");

        if (!response.ok) {
            throw new Error(
                `Request failed: ${response.status}`
            );
        }

        mangaList = await response.json();

        populateFilters();
        displayManga(mangaList);

    } catch (error) {
        console.error("Failed to load manga:", error);

        mangaGrid.innerHTML =
            "<p>Unable to load manga. Please try again later.</p>";
    }
}

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    filterManga();
});

genreFilter.addEventListener("change", filterManga);
statusFilter.addEventListener("change", filterManga);
typeFilter.addEventListener("change", filterManga);

clearFiltersButton.addEventListener("click", clearFilters);

loadManga();