const mangaList = [
    {
        title: "One Piece",
        genres: ["Adventure", "Fantasy"],
        score: 9.2,
        status: "Ongoing"
    },
    {
        title: "Berserk",
        genres: ["Action", "Fantasy"],
        score: 9.5,
        status: "Ongoing"
    },
    {
        title: "Vinland Saga",
        genres: ["Action", "Adventure"],
        score: 9.0,
        status: "Completed"
    },
    {
        title: "Vagabond",
        genres: ["Action", "Drama"],
        score: 9.3,
        status: "Ongoing"
    },
    {
        title: "Monster",
        genres: ["Mystery", "Drama"],
        score: 9.1,
        status: "Completed"
    }
];

const mangaGrid = document.getElementById("manga-grid");
const searchForm = document.querySelector(".search-form");
const searchInput = document.getElementById("manga-search");
const genreFilter = document.getElementById("genre-filter");
const statusFilter = document.getElementById("status-filter");

function createMangaCard(manga) {
    const card = document.createElement("article");

    card.classList.add("manga-card");

    card.addEventListener("click", function() {
    window.location.href = `manga.html?title=${encodeURIComponent(manga.title)}`;
    });

    card.innerHTML = `
        <div class="manga-cover">
            <span>Cover</span>
        </div>

        <div class="manga-info">
            <h3>${manga.title}</h3>
            <p>${manga.genres.join(" • ")}</p>
            <p>${manga.status}</p>
            <span>★ ${manga.score}</span>
        </div>
    `;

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

function filterManga() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedGenre = genreFilter.value;
    const selectedStatus = statusFilter.value;

    const results = mangaList.filter(function(manga) {
        const matchesSearch =
            manga.title.toLowerCase().includes(searchTerm);

        const matchesGenre =
            selectedGenre === "" ||
            manga.genres.includes(selectedGenre);

        const matchesStatus =
            selectedStatus === "" ||
            manga.status === selectedStatus;

        return matchesSearch && matchesGenre && matchesStatus;
    });

    displayManga(results);
}

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    filterManga();
});

genreFilter.addEventListener("change", filterManga);
statusFilter.addEventListener("change", filterManga);

displayManga(mangaList);