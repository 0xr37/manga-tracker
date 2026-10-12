// Temporary frontend data until the authenticated user library API is connected.
const libraryManga = [
    {
        title: "Vinland Saga",
        status: "Reading",
        progress: 87,
        chapters: 220,
        rating: 9,
        cover_image_url: null
    },
    {
        title: "Monster",
        status: "Completed",
        progress: 162,
        chapters: 162,
        rating: 10,
        cover_image_url: null
    },
    {
        title: "Berserk",
        status: "Plan to Read",
        progress: 0,
        chapters: 380,
        rating: null,
        cover_image_url: null
    }
];

const libraryList = document.getElementById("library-list");
const filterButtons = document.querySelectorAll(".library-filters button");

const readingCount = document.getElementById("reading-count");
const completedCount = document.getElementById("completed-count");
const planningCount = document.getElementById("planning-count");
const pausedCount = document.getElementById("paused-count");
const totalCount = document.getElementById("total-count");

const editOverlay = document.getElementById("edit-overlay");
const editForm = document.getElementById("edit-form");
const editTitle = document.getElementById("edit-title");
const editStatus = document.getElementById("edit-status");
const editProgress = document.getElementById("edit-progress");
const editRating = document.getElementById("edit-rating");
const cancelEdit = document.getElementById("cancel-edit");

let editingManga = null;

function updateSummary() {
    const reading = libraryManga.filter(function(manga) {
        return manga.status === "Reading";
    }).length;

    const completed = libraryManga.filter(function(manga) {
        return manga.status === "Completed";
    }).length;

    const planning = libraryManga.filter(function(manga) {
        return manga.status === "Plan to Read";
    }).length;

    const paused = libraryManga.filter(function(manga) {
        return manga.status === "Paused";
    }).length;

    readingCount.textContent = reading;
    completedCount.textContent = completed;
    planningCount.textContent = planning;
    pausedCount.textContent = paused;
    totalCount.textContent = libraryManga.length;
}

function createLibraryItem(manga) {
    const item = document.createElement("article");
    item.classList.add("library-item");

    const cover = document.createElement("div");
    cover.classList.add("library-cover");

    if (manga.cover_image_url) {
        const coverImage = document.createElement("img");

        coverImage.src = manga.cover_image_url;
        coverImage.alt = `${manga.title} cover`;

        cover.appendChild(coverImage);
    } else {
        const coverText = document.createElement("span");
        coverText.textContent = "Cover";

        cover.appendChild(coverText);
    }

    const info = document.createElement("div");
    info.classList.add("library-info");

    const title = document.createElement("h2");
    title.textContent = manga.title;

    const status = document.createElement("p");

    const statusLabel = document.createElement("strong");
    statusLabel.textContent = "Status: ";

    status.appendChild(statusLabel);
    status.appendChild(
        document.createTextNode(manga.status)
    );

    const progress = document.createElement("p");

    const progressLabel = document.createElement("strong");
    progressLabel.textContent = "Progress: ";

    progress.appendChild(progressLabel);
    progress.appendChild(
        document.createTextNode(
            `${manga.progress} / ${manga.chapters} chapters`
        )
    );

    const rating = document.createElement("p");

    const ratingLabel = document.createElement("strong");
    ratingLabel.textContent = "My Rating: ";

    const ratingText =
        manga.rating === null
            ? "Not rated"
            : `${manga.rating}/10`;

    rating.appendChild(ratingLabel);
    rating.appendChild(
        document.createTextNode(ratingText)
    );

    const actions = document.createElement("div");
    actions.classList.add("library-actions");

    const updateButton = document.createElement("button");
    updateButton.type = "button";
    updateButton.classList.add("update-button");
    updateButton.textContent = "Update";

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.classList.add("remove-button");
    removeButton.textContent = "Remove";

    actions.appendChild(updateButton);
    actions.appendChild(removeButton);

    info.appendChild(title);
    info.appendChild(status);
    info.appendChild(progress);
    info.appendChild(rating);
    info.appendChild(actions);

    item.appendChild(cover);
    item.appendChild(info);

    updateButton.addEventListener("click", function() {
        openEditModal(manga);
    });

    removeButton.addEventListener("click", function() {
        removeManga(manga);
    });

    libraryList.appendChild(item);
}

function removeManga(manga) {
    const confirmed = confirm(
        `Remove ${manga.title} from My Manga?`
    );

    if (!confirmed) {
        return;
    }

    const index = libraryManga.indexOf(manga);

    if (index !== -1) {
        libraryManga.splice(index, 1);
    }

    updateSummary();
    displayLibrary(libraryManga);
}

function displayLibrary(manga) {
    libraryList.innerHTML = "";

    if (manga.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No manga in this list.";

        libraryList.appendChild(emptyMessage);
        return;
    }

    manga.forEach(createLibraryItem);
}

function openEditModal(manga) {
    editingManga = manga;

    editTitle.textContent = manga.title;
    editStatus.value = manga.status;
    editProgress.value = manga.progress;
    editRating.value =
        manga.rating === null ? "" : manga.rating;

    editOverlay.classList.add("open");
}

function closeEditModal() {
    editOverlay.classList.remove("open");
    editingManga = null;
}

editForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (editingManga === null) {
        return;
    }

    const newProgress = Number(editProgress.value);

    const newRating =
        editRating.value === ""
            ? null
            : Number(editRating.value);

    if (
        newProgress < 0 ||
        newProgress > editingManga.chapters
    ) {
        alert(
            `Progress must be between 0 and ${editingManga.chapters}.`
        );

        return;
    }

    if (
        newRating !== null &&
        (newRating < 1 || newRating > 10)
    ) {
        alert("Rating must be between 1 and 10.");
        return;
    }

    editingManga.status = editStatus.value;
    editingManga.progress = newProgress;
    editingManga.rating = newRating;

    closeEditModal();

    updateSummary();
    displayLibrary(libraryManga);
});

cancelEdit.addEventListener("click", closeEditModal);

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filterButtons.forEach(function(filterButton) {
            filterButton.classList.remove("active");
        });

        button.classList.add("active");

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

async function loadLibraryCovers() {
    try {
        const response = await fetch("/manga/top");

        if (!response.ok) {
            throw new Error(
                `Request failed: ${response.status}`
            );
        }

        const mangaData = await response.json();

        libraryManga.forEach(function(libraryItem) {
            const matchingManga = mangaData.find(function(manga) {
                return (
                    manga.title.toLowerCase() ===
                    libraryItem.title.toLowerCase()
                );
            });

            if (matchingManga) {
                libraryItem.cover_image_url =
                    matchingManga.cover_image_url;
            }
        });

        displayLibrary(libraryManga);
    } catch (error) {
        console.error(
            "Failed to load library covers:",
            error
        );
    }
}

filterButtons[0].classList.add("active");

updateSummary();
displayLibrary(libraryManga);
loadLibraryCovers();