let mangaList = [];
let popularManga = [];
let genreNamesById = new Map();

let searchTimer;
let requestVersion = 0;
let activeController = null;
let isLoading = false;
let hasValidResults = false;

const mangaGrid = document.getElementById("manga-grid");
const searchForm = document.querySelector(".search-form");
const searchInput = document.getElementById("manga-search");
const genreFilter = document.getElementById("genre-filter");
const statusFilter = document.getElementById("status-filter");
const typeFilter = document.getElementById("type-filter");
const clearFiltersButton = document.getElementById("clear-filters");
const sortFilter = document.getElementById("sort-filter");
const resultsHeading = document.getElementById("results-heading");
const resultsCount = document.getElementById("results-count");

function getGenreName(id) {
    return genreNamesById.get(Number(id)) || `Genre ${id}`;
}

// Display loading, empty results or error messages
function showMessage(message) {
    hasValidResults = false;
    mangaGrid.innerHTML = "";

    const messageElement = document.createElement("div");

    messageElement.classList.add("grid-message");
    messageElement.setAttribute("role", "status");
    messageElement.textContent = message;

    mangaGrid.appendChild(messageElement);

    resultsCount.textContent = "";

    const query = searchInput.value.trim();

    resultsHeading.textContent = query
        ? `Search results for "${query}"`
        : "Popular Manga";
}
// Create an individual manga card
function createMangaCard(manga) {
    const card = document.createElement("article");
    card.classList.add("manga-card");

    card.tabIndex = 0;
    card.setAttribute("role", "link");
    card.setAttribute("aria-label", `View ${manga.title}`);

    function openManga() {
        window.location.href =
            `manga.html?id=${encodeURIComponent(manga.id)}`;
    }

    card.addEventListener("click", openManga);

    card.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            openManga();
        }
    });

    const cover = document.createElement("div");
    cover.classList.add("manga-cover");

    const image = document.createElement("img");
    image.src = manga.cover_image_url || "";
    image.alt = `${manga.title} cover`;
    image.loading = "lazy";

    cover.appendChild(image);

    const info = document.createElement("div");
    info.classList.add("manga-info");

    const title = document.createElement("h3");
    title.textContent = manga.title;

    const genres = document.createElement("p");
    const genreNames = (manga.genres || []).map(getGenreName);
    genres.textContent = genreNames.join(" \u2022 ");

    const status = document.createElement("span");
    status.classList.add("status-badge");

    if (manga.status) {
        const statusClass = manga.status
            .toLowerCase()
            .replaceAll(" ", "-");

        status.classList.add(`status-${statusClass}`);
        status.textContent = manga.status;
    }

    const chapters = document.createElement("span");

    chapters.textContent =
        manga.total_chapters != null
            ? `${manga.total_chapters} chapters`
            : "Chapters unknown";

    info.appendChild(title);
    info.appendChild(genres);
    info.appendChild(status);
    info.appendChild(chapters);

    card.appendChild(cover);
    card.appendChild(info);

    mangaGrid.appendChild(card);
}

// Render the current manga results
function displayManga(manga) {
    mangaGrid.innerHTML = "";

    if (manga.length === 0) {
    showMessage("No manga found.");
    hasValidResults = true;
    return;
    }

    manga.forEach(createMangaCard);
}

// Populate filters using the currently available results
function populateFilters() {
    hasValidResults = true;
    const previousGenre = genreFilter.value;
    const previousStatus = statusFilter.value;
    const previousType = typeFilter.value;

    const genreIds = new Set();
    const statuses = new Set();
    const types = new Set();

    mangaList.forEach(function(manga) {
        (manga.genres || []).forEach(function(id) {
            genreIds.add(Number(id));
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

    [...genreIds]
        .sort((a, b) =>
            getGenreName(a).localeCompare(getGenreName(b))
        )
        .forEach(function(id) {
            const option = document.createElement("option");
            option.value = String(id);
            option.textContent = getGenreName(id);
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

    // Preserve selected filters when they remain available
    genreFilter.value = genreIds.has(Number(previousGenre))
        ? previousGenre
        : "";

    statusFilter.value = statuses.has(previousStatus)
        ? previousStatus
        : "";

    typeFilter.value = types.has(previousType)
        ? previousType
        : "";
}

// Apply filters to the current results
// Sort manga using the selected sorting option
function sortManga(manga) {
    const sortOption = sortFilter.value;
    const sorted = [...manga];

    switch (sortOption) {
        case "title-asc":
            return sorted.sort((a, b) =>
                a.title.localeCompare(b.title)
            );

        case "title-desc":
            return sorted.sort((a, b) =>
                b.title.localeCompare(a.title)
            );

        case "chapters-desc":
        case "chapters-asc":
            return sorted.sort((a, b) => {
                // Always place unknown chapter counts last
                if (
                    a.total_chapters == null &&
                    b.total_chapters == null
                ) {
                    return 0;
                }

                if (a.total_chapters == null) return 1;
                if (b.total_chapters == null) return -1;

                return sortOption === "chapters-desc"
                    ? b.total_chapters - a.total_chapters
                    : a.total_chapters - b.total_chapters;
            });

        default:
            return sorted;
    }
}

// Apply filters and sorting to the current results
function filterManga() {
    if (isLoading || !hasValidResults) {
        return;
    }

    const selectedGenre = genreFilter.value;
    const selectedStatus = statusFilter.value;
    const selectedType = typeFilter.value;
    const query = searchInput.value.trim();

    const results = mangaList.filter(function(manga) {
        const matchesGenre =
            selectedGenre === "" ||
            (manga.genres || []).some(
                id => String(id) === selectedGenre
            );

        const matchesStatus =
            selectedStatus === "" ||
            manga.status === selectedStatus;

        const matchesType =
            selectedType === "" ||
            manga.type === selectedType;

        return matchesGenre &&
            matchesStatus &&
            matchesType;
    });

    const sortedResults = sortManga(results);

    // Update the heading based on the current search
    resultsHeading.textContent = query
        ? `Search results for "${query}"`
        : "Popular Manga";

    displayManga(sortedResults);

    // Display the number of matching results
    resultsCount.textContent =
        `Showing ${sortedResults.length} of ${mangaList.length} results`;
}

// Cancel pending searches and invalidate older responses
function cancelSearch() {
    clearTimeout(searchTimer);
    requestVersion++;

    if (activeController) {
        activeController.abort();
        activeController = null;
    }

    isLoading = false;
}

// Retrieve genre names from the database
async function fetchGenres(signal) {
    const response = await fetch("/manga/genres", {
        signal
    });

    if (!response.ok) {
        throw new Error("Failed to retrieve genres");
    }

    const genreData = await response.json();

    return new Map(
        genreData.map(genre => [
            Number(genre.id),
            genre.name
        ])
    );
}

// Restore the original popular manga results
function restorePopularManga() {
    cancelSearch();

    mangaList = [...popularManga];

    populateFilters();
    filterManga();
}

// Search the external manga catalogue through our REST API
async function searchManga() {
    cancelSearch();

    const query = searchInput.value.trim();

    if (query.length === 0) {
        restorePopularManga();
        return;
    }

    if (query.length < 2) {
        mangaList = [];
        showMessage("Enter at least 2 characters to search.");
        return;
    }

    if (query.length > 100) {
        mangaList = [];
        showMessage("Search cannot exceed 100 characters.");
        return;
    }

    const currentVersion = requestVersion;
    const controller = new AbortController();

    activeController = controller;
    isLoading = true;

    showMessage("Searching manga...");

    try {
        const response = await fetch(
            `/manga/search?q=${encodeURIComponent(query)}`,
            { signal: controller.signal }
        );

        if (!response.ok) {
            throw new Error("Search request failed");
        }

        const results = await response.json();

        // Fetch genres after new manga have been stored
        const updatedGenres = await fetchGenres(
            controller.signal
        );

        // Ignore outdated search responses
        if (currentVersion !== requestVersion) {
            return;
        }

        mangaList = results;
        genreNamesById = updatedGenres;

        isLoading = false;

        populateFilters();
        filterManga();

    } catch (error) {
        if (
            error.name === "AbortError" ||
            currentVersion !== requestVersion
        ) {
            return;
        }

        console.error("Search failed:", error);

        mangaList = [];
        isLoading = false;

        showMessage(
            "Unable to search manga. Please try again later."
        );

    } finally {
        if (currentVersion === requestVersion) {
            activeController = null;
            isLoading = false;
        }
    }
}

// Wait until the user stops typing before searching
function scheduleSearch() {
    cancelSearch();

    const query = searchInput.value.trim();

    if (query.length === 0) {
        restorePopularManga();
        return;
    }

    if (query.length < 2) {
        mangaList = [];
        showMessage("Enter at least 2 characters to search.");
        return;
    }

    if (query.length > 100) {
        mangaList = [];
        showMessage("Search cannot exceed 100 characters.");
        return;
    }

    isLoading = true;
    showMessage("Searching manga...");

    searchTimer = setTimeout(searchManga, 500);
}

// Reset the search and all selected filters
function clearFilters() {
    genreFilter.value = "";
    statusFilter.value = "";
    typeFilter.value = "";
    sortFilter.value = "default";

    filterManga();
}

// Load popular manga when the Discover page opens
async function loadManga() {
    showMessage("Loading manga...");

    searchInput.disabled = true;
    clearFiltersButton.disabled = true;
    isLoading = true;

    try {
        const mangaResponse = await fetch("/manga/top");

        if (!mangaResponse.ok) {
            throw new Error("Failed to retrieve popular manga");
        }

        popularManga = await mangaResponse.json();

        // Retrieve genres after popular manga have been stored
        genreNamesById = await fetchGenres();

        mangaList = [...popularManga];

        isLoading = false;

        populateFilters();
        filterManga();

    } catch (error) {
        console.error("Failed to load manga:", error);

        showMessage(
            "Unable to load manga. Please try again later."
        );

    } finally {
        isLoading = false;
        searchInput.disabled = false;
        clearFiltersButton.disabled = false;
    }
}

// Submit immediately when the user presses Enter
searchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    searchManga();
});

// Search automatically after the user stops typing
searchInput.addEventListener("input", scheduleSearch);

// Apply filters without additional API requests
genreFilter.addEventListener("change", filterManga);
statusFilter.addEventListener("change", filterManga);
typeFilter.addEventListener("change", filterManga);
sortFilter.addEventListener("change", filterManga);

clearFiltersButton.addEventListener("click", clearFilters);

loadManga();