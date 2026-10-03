const mangaList = [
    {
        title: "One Piece",
        genres: ["Adventure", "Fantasy"],
        score: 9.2
    },
    {
        title: "Berserk",
        genres: ["Action", "Fantasy"],
        score: 9.5
    },
    {
        title: "Vinland Saga",
        genres: ["Action", "Adventure"],
        score: 9.0
    },
    {
        title: "Vagabond",
        genres: ["Action", "Drama"],
        score: 9.3
    },
    {
        title: "Monster",
        genres: ["Mystery", "Drama"],
        score: 9.1
    }
];

const mangaGrid = document.getElementById("manga-grid");
const searchForm = document.querySelector(".search-form");
const searchInput = document.getElementById("manga-search");

function createMangaCard(manga) {
    const card = document.createElement("article");

    card.classList.add("manga-card");

    card.innerHTML = `
        <div class="manga-cover">
            <span>Cover</span>
        </div>

        <div class="manga-info">
            <h3>${manga.title}</h3>
            <p>${manga.genres.join(" • ")}</p>
            <span>★ ${manga.score}</span>
        </div>
    `;

    mangaGrid.appendChild(card);
}

function displayManga(manga) {
    mangaGrid.innerHTML = "";

    manga.forEach(createMangaCard);
}

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const searchTerm = searchInput.value.trim().toLowerCase();

    const results = mangaList.filter(function(manga) {
        return manga.title.toLowerCase().includes(searchTerm);
    });

    displayManga(results);
});

displayManga(mangaList);