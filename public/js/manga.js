const params = new URLSearchParams(window.location.search);
const selectedId = params.get("id");

const detailsTitle = document.getElementById("details-title");
const detailsGenres = document.getElementById("details-genres");
const detailsStatus = document.getElementById("details-status");
const detailsType = document.getElementById("details-type");
const detailsChapters = document.getElementById("details-chapters");
const detailsSynopsis = document.getElementById("details-synopsis");
const detailsCover = document.getElementById("details-cover");

function displayMangaDetails(manga) {
    const genreNames = manga.genres.map(function(genre) {
        return genre.name;
    });

    detailsTitle.textContent = manga.title;

    detailsGenres.textContent =
        genreNames.length > 0
            ? genreNames.join(" • ")
            : "No genres listed";

    const mangaStatus = manga.status || "Unknown";

    detailsStatus.textContent = mangaStatus;

    if (manga.status) {
        const statusClass = manga.status
            .toLowerCase()
            .replaceAll(" ", "-");

        detailsStatus.classList.add(
            "status-badge",
            `status-${statusClass}`
        );
    }

    detailsType.textContent =
        manga.type || "Unknown";

    detailsChapters.textContent =
        manga.chapters !== null
            ? manga.chapters
            : "Unknown";

    detailsSynopsis.textContent =
        manga.description || "No synopsis available.";

    detailsCover.innerHTML = "";

    const coverImage = document.createElement("img");

    coverImage.src = manga.cover_image_url;
    coverImage.alt = `${manga.title} cover`;

    detailsCover.appendChild(coverImage);

    document.title = `${manga.title} | Manga Tracker`;
}

function displayNotFound() {
    detailsTitle.textContent = "Manga not found";
    detailsGenres.textContent = "";

    detailsStatus.className = "";
    detailsStatus.textContent = "Unknown";

    detailsType.textContent = "Unknown";
    detailsChapters.textContent = "Unknown";

    detailsSynopsis.textContent =
        "The requested manga could not be found.";

    detailsCover.innerHTML = "";
}

async function loadMangaDetails() {
    if (!selectedId) {
        displayNotFound();
        return;
    }

    try {
        const response = await fetch("/manga/top");

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const mangaList = await response.json();

        const manga = mangaList.find(function(item) {
            return String(item.mal_id) === selectedId;
        });

        if (!manga) {
            displayNotFound();
            return;
        }

        displayMangaDetails(manga);

    } catch (error) {
        console.error("Failed to load manga details:", error);

        detailsTitle.textContent = "Unable to load manga";
        detailsSynopsis.textContent =
            "Manga information could not be loaded. Please try again later.";

        detailsCover.innerHTML = "";
    }
}

loadMangaDetails();