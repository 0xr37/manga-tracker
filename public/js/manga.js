const mangaList = [
    {
        title: "One Piece",
        genres: ["Adventure", "Fantasy"],
        score: 9.2,
        status: "Ongoing",
        synopsis: "A pirate adventure following Monkey D. Luffy and his journey to find the legendary One Piece."
    },
    {
        title: "Berserk",
        genres: ["Action", "Fantasy"],
        score: 9.5,
        status: "Ongoing",
        synopsis: "A dark fantasy story following the mercenary Guts through a brutal and dangerous world."
    },
    {
        title: "Vinland Saga",
        genres: ["Action", "Adventure"],
        score: 9.0,
        status: "Completed",
        synopsis: "A historical adventure following Thorfinn and his journey through the Viking age."
    },
    {
        title: "Vagabond",
        genres: ["Action", "Drama"],
        score: 9.3,
        status: "Ongoing",
        synopsis: "A fictionalised account of the life and development of legendary swordsman Miyamoto Musashi."
    },
    {
        title: "Monster",
        genres: ["Mystery", "Drama"],
        score: 9.1,
        status: "Completed",
        synopsis: "A psychological mystery following a surgeon whose decision to save a young boy has devastating consequences."
    }
];

const params = new URLSearchParams(window.location.search);
const selectedTitle = params.get("title");

const manga = mangaList.find(function(item) {
    return item.title === selectedTitle;
});

if (manga) {
    document.getElementById("details-title").textContent = manga.title;
    document.getElementById("details-genres").textContent =
        manga.genres.join(" • ");
    document.getElementById("details-status").textContent = manga.status;
    document.getElementById("details-score").textContent = manga.score;
    document.getElementById("details-synopsis").textContent = manga.synopsis;

    document.title = `${manga.title} | Manga Tracker`;
}