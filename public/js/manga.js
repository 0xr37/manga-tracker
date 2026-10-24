
const params = new URLSearchParams(window.location.search);
const selectedId = params.get("id");

const detailsTitle = document.getElementById("details-title");
const detailsGenres = document.getElementById("details-genres");
const detailsStatus = document.getElementById("details-status");
const detailsType = document.getElementById("details-type");
const detailsChapters = document.getElementById("details-chapters");
const detailsSynopsis = document.getElementById("details-synopsis");
const detailsCover = document.getElementById("details-cover");

function displayMangaDetails(manga, genreNames = []) {
    detailsTitle.textContent = manga.title;

    detailsGenres.textContent =
        genreNames.length > 0
            ? genreNames.join(" • ")
            : "No genres listed";

    const mangaStatus = manga.status || "Unknown";

    detailsStatus.className = "";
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

    detailsType.textContent = manga.type || "Unknown";

    detailsChapters.textContent =
        manga.total_chapters != null
            ? manga.total_chapters
            : "Unknown";

    detailsSynopsis.textContent =
        manga.description || "No synopsis available.";

    detailsCover.innerHTML = "";

    if (manga.cover_image_url) {
        const coverImage = document.createElement("img");

        coverImage.src = manga.cover_image_url;
        coverImage.alt = `${manga.title} cover`;

        detailsCover.appendChild(coverImage);
    }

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
    if (!selectedId || !/^[1-9]\d*$/.test(selectedId)) {
        displayNotFound();
        return;
    }

    try {
        const [mangaResponse, genresResponse, topResponse] =
            await Promise.all([
                fetch(`/manga/${encodeURIComponent(selectedId)}`),
                fetch("/manga/genres"),
                fetch("/manga/top")
            ]);

        if (mangaResponse.status === 404) {
            displayNotFound();
            return;
        }

        if (!mangaResponse.ok) {
            throw new Error(
                `Manga request failed: ${mangaResponse.status}`
            );
        }

        const manga = await mangaResponse.json();

        let genreNames = [];

        if (genresResponse.ok && topResponse.ok) {
            const [allGenres, topManga] = await Promise.all([
                genresResponse.json(),
                topResponse.json()
            ]);

            const matchingManga = topManga.find(
                item => String(item.id) === selectedId
            );

            if (matchingManga) {
                const genreNamesById = new Map(
                    allGenres.map(genre => [
                        Number(genre.id),
                        genre.name
                    ])
                );

                genreNames = (matchingManga.genres || [])
                    .map(id => genreNamesById.get(Number(id)))
                    .filter(Boolean);
            }
        }

        displayMangaDetails(manga, genreNames);

    } catch (error) {
        console.error("Failed to load manga details:", error);

        detailsTitle.textContent = "Unable to load manga";
        detailsSynopsis.textContent =
            "Manga information could not be loaded. Please try again later.";

        detailsCover.innerHTML = "";
    }
}

const addMangaButton = document.getElementById("add-manga-button");

addMangaButton.addEventListener("click", async function() {
    if (!selectedId) {
        return;
    }

    addMangaButton.disabled = true;
    addMangaButton.textContent = "Adding...";

    try {
        const response = await fetch(
            `/me/myManga/${encodeURIComponent(selectedId)}`,
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: "PLANNING",
                    chapters_read: 0,
                    started_date: null,
                    completed_date: null
                })
            }
        );

        if (response.status === 401 || response.status === 403) {
            window.location.href = "/login.html";
            return;
        }

        if (!response.ok) {
            throw new Error(`Failed to add manga: ${response.status}`);
        }

        addMangaButton.textContent = "Added to My Manga!";

    } catch (error) {
        console.error("Failed to add manga:", error);
        alert("Unable to add manga. It may already be in your collection.");

        addMangaButton.disabled = false;
        addMangaButton.textContent = "Add to My Manga";
    }
});

loadMangaDetails();
