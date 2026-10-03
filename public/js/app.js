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

function displayManga(manga) {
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

mangaList.forEach(displayManga);