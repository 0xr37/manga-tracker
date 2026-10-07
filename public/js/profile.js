const profileForm = document.getElementById("profile-form");
const profileMessage = document.getElementById("profile-message");

profileForm.addEventListener("submit", function(event) {
    event.preventDefault();

    profileMessage.textContent =
        "Profile updates will be available once authentication is connected.";
});