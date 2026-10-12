const profileForm = document.getElementById("profile-form");
const profileMessage = document.getElementById("profile-message");

profileForm.addEventListener("submit", function(event) {
    event.preventDefault();

    profileMessage.textContent =
        "Profile updates will be available once authentication is connected.";
});

async function loadProfile() {
    const usernameElement =
        document.getElementById("profile-username");

    const avatarElement =
        document.getElementById("profile-avatar");

    try {
        const response = await fetch("/auth/me", {
            credentials: "include"
        });

        if (!response.ok) {
            if (response.status === 401) {
                window.location.href = "login.html";
                return;
            }

            throw new Error("Unable to load profile.");
        }

        const user = await response.json();

        usernameElement.textContent = user.username;

        avatarElement.textContent =
            user.username.charAt(0).toUpperCase();

    } catch (error) {
        profileMessage.textContent = error.message;
        profileMessage.classList.add("error");
    }
}

loadProfile();

const logoutButton = document.getElementById("logout-button");

logoutButton.addEventListener("click", async function() {
    logoutButton.disabled = true;
    logoutButton.textContent = "Logging out...";

    try {
        const response = await fetch("/auth/logout", {
            method: "POST",
            credentials: "include"
        });

        if (!response.ok) {
            throw new Error("Logout failed. Please try again.");
        }

        window.location.href = "login.html";

    } catch (error) {
        profileMessage.textContent = error.message;
        profileMessage.classList.add("error");

        logoutButton.disabled = false;
        logoutButton.textContent = "Log Out";
    }
});