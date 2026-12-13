const profileForm = document.getElementById("profile-form");
const profileMessage = document.getElementById("profile-message");

profileForm.addEventListener("submit", function(event) {
    event.preventDefault();

    profileMessage.textContent =
        "Profile editing is not currently supported.";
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

        currentUsername = user.username.toLowerCase();
        await refreshConnections();

    } catch (error) {
        profileMessage.textContent = error.message;
        profileMessage.classList.add("error");
    }
}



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

let currentUsername = "";
let followingUsers = [];
let selectedProfile = null;
let socialBusy = false;
const socialForm = document.getElementById("social-search");
const socialInput = document.getElementById("social-username");
const socialMessage = document.getElementById("social-message");
const socialResult = document.getElementById("social-result");
const followButton = document.getElementById("social-follow");

async function socialRequest(path, method = "GET") {
    const response = await fetch(path, { method, credentials: "include" });
    if (response.status === 401) {
        window.location.href = "login.html";
        throw new Error("Please log in again.");
    }
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request failed.");
    return data;
}

function renderConnections(id, users) {
    const list = document.getElementById(id);
    list.replaceChildren();
    if (!users.length) {
        const item = document.createElement("li");
        item.textContent = "No users yet.";
        list.append(item);
        return;
    }
    for (const user of users) {
        const item = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "social-user";
        button.textContent = user.username;
        button.addEventListener("click", () => findProfile(user.username));
        item.append(button);
        list.append(item);
    }
}

async function refreshConnections() {
    const [profile, followers, following] = await Promise.all([
        socialRequest(`/me/profile/${encodeURIComponent(currentUsername)}`),
        socialRequest("/me/followers"),
        socialRequest("/me/following")
    ]);
    followingUsers = following;
    document.getElementById("profile-visibility").textContent =
        profile.state === "PRIVATE" ? "Private Profile" : "Public Profile";
    document.getElementById("profile-state").value = profile.state;
    document.getElementById("followers-count").textContent = profile.followers;
    document.getElementById("following-count").textContent = profile.following;
    renderConnections("followers-list", followers);
    renderConnections("following-list", following);
}

function isFollowing(username) {
    return followingUsers.some(user => user.username.toLowerCase() === username.toLowerCase());
}

function showSocialProfile(profile) {
    selectedProfile = profile;
    document.getElementById("social-result-name").textContent = profile.username;
    document.getElementById("social-result-counts").textContent =
        `${profile.followers} followers · ${profile.following} following`;
    followButton.hidden = profile.username.toLowerCase() === currentUsername;
    followButton.textContent = isFollowing(profile.username) ? "Unfollow" : "Follow";
    socialResult.hidden = false;
}

async function findProfile(username) {
    if (socialBusy || !currentUsername) return;
    username = username.trim().toLowerCase();
    if (!username) return;
    socialBusy = true;
    socialResult.hidden = true;
    selectedProfile = null;
    socialMessage.textContent = "Loading profile...";
    try {
        await refreshConnections();
        showSocialProfile(await socialRequest(`/me/profile/${encodeURIComponent(username)}`));
        socialMessage.textContent = "";
    } catch (error) {
        socialMessage.textContent = error.message;
    } finally {
        socialBusy = false;
    }
}

socialForm.addEventListener("submit", event => {
    event.preventDefault();
    findProfile(socialInput.value);
});

followButton.addEventListener("click", async () => {
    if (socialBusy || !selectedProfile) return;
    const username = selectedProfile.username;
    if (username.toLowerCase() === currentUsername) return;
    socialBusy = true;
    followButton.disabled = true;
    const method = isFollowing(username) ? "DELETE" : "POST";
    try {
        await socialRequest(`/me/follow/${encodeURIComponent(username)}`, method);
        await refreshConnections();
        showSocialProfile(await socialRequest(`/me/profile/${encodeURIComponent(username)}`));
        socialMessage.textContent = method === "POST" ? "User followed." : "User unfollowed.";
    } catch (error) {
        socialMessage.textContent = error.message;
        socialResult.hidden = true;
    } finally {
        socialBusy = false;
        followButton.disabled = false;
    }
});

loadProfile();
