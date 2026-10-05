const libraryManga = [
    {
        title: "Vinland Saga",
        status: "Reading",
        progress: 87,
        chapters: 220,
        rating: 9
    },
    {
        title: "Monster",
        status: "Completed",
        progress: 162,
        chapters: 162,
        rating: 10
    },
    {
        title: "Berserk",
        status: "Plan to Read",
        progress: 0,
        chapters: 380,
        rating: null
    }
];

const libraryList = document.getElementById("library-list");
const filterButtons = document.querySelectorAll(".library-filters button");

function createLibraryItem(manga) {
    const item = document.createElement("article");

    item.classList.add("library-item");

    const ratingText =
        manga.rating === null ? "Not rated" : `${manga.rating}/10`;

    item.innerHTML = `
        <div class="library-cover">
            <span>Cover</span>
        </div>

        <div class="library-info">
            <h2>${manga.title}</h2>

            <p>
                <strong>Status:</strong> ${manga.status}
            </p>

            <p>
                <strong>Progress:</strong>
                ${manga.progress} / ${manga.chapters} chapters
            </p>

            <p>
                <strong>My Rating:</strong> ${ratingText}
            </p>

            <div class="library-actions">
                <button type="button">Update</button>
                <button type="button">Remove</button>
            </div>
        </div>
    `;

    libraryList.appendChild(item);
}

function displayLibrary(manga) {
    libraryList.innerHTML = "";

    if (manga.length === 0) {
        libraryList.innerHTML = "<p>No manga in this list.</p>";
        return;
    }

    manga.forEach(createLibraryItem);
}

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedStatus = button.dataset.status;

        if (selectedStatus === "All") {
            displayLibrary(libraryManga);
            return;
        }

        const results = libraryManga.filter(function(manga) {
            return manga.status === selectedStatus;
        });

        displayLibrary(results);
    });
});

displayLibrary(libraryManga);