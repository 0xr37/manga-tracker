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

const editOverlay = document.getElementById("edit-overlay");
const editForm = document.getElementById("edit-form");
const editTitle = document.getElementById("edit-title");
const editStatus = document.getElementById("edit-status");
const editProgress = document.getElementById("edit-progress");
const editRating = document.getElementById("edit-rating");
const cancelEdit = document.getElementById("cancel-edit");

let editingManga = null;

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
                <button type="button" class="update-button">Update</button>
                <button type="button" class="remove-button">Remove</button>
            </div>
        </div>
    `;

    const updateButton = item.querySelector(".update-button");
    const removeButton = item.querySelector(".remove-button");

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

    displayLibrary(libraryManga);
}

function displayLibrary(manga) {
    libraryList.innerHTML = "";

    if (manga.length === 0) {
        libraryList.innerHTML = "<p>No manga in this list.</p>";
        return;
    }

    manga.forEach(createLibraryItem);
}

function openEditModal(manga) {
    editingManga = manga;

    editTitle.textContent = manga.title;
    editStatus.value = manga.status;
    editProgress.value = manga.progress;
    editRating.value = manga.rating === null ? "" : manga.rating;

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
        editRating.value === "" ? null : Number(editRating.value);

    if (newProgress < 0 || newProgress > editingManga.chapters) {
        alert(`Progress must be between 0 and ${editingManga.chapters}.`);
        return;
    }

    if (newRating !== null && (newRating < 1 || newRating > 10)) {
        alert("Rating must be between 1 and 10.");
        return;
    }

    editingManga.status = editStatus.value;
    editingManga.progress = newProgress;
    editingManga.rating = newRating;

    closeEditModal();
    displayLibrary(libraryManga);
});

cancelEdit.addEventListener("click", closeEditModal);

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