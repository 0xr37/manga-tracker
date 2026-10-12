const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");

const passwordToggles =
    document.querySelectorAll(".password-toggle");

passwordToggles.forEach(function(toggle) {
    toggle.addEventListener("click", function() {
        const input =
            toggle.parentElement.querySelector("input");

        const passwordIsHidden =
            input.type === "password";

        input.type =
            passwordIsHidden ? "text" : "password";

        toggle.setAttribute(
            "aria-label",
            passwordIsHidden
                ? "Hide password"
                : "Show password"
        );
    });
});

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const submitButton = loginForm.querySelector('button[type="submit"]');

    loginMessage.textContent = "Logging in...";
    submitButton.disabled = true;

    try {
        const response = await fetch("/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Login failed.");
        }

        loginMessage.textContent = "Login successful! Redirecting...";

        window.location.href = "my-manga.html";

    } catch (error) {
        loginMessage.textContent = error.message;
    } finally {
        submitButton.disabled = false;
    }
});