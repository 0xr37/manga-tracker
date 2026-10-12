const registerForm =
    document.getElementById("register-form");

const password =
    document.getElementById("password");

const confirmPassword =
    document.getElementById("confirm-password");

const registerMessage =
    document.getElementById("register-message");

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

registerForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    registerMessage.textContent = "";
    registerMessage.classList.remove("error");

    const username =
        document.getElementById("username").value.trim();

    const submitButton =
        registerForm.querySelector('button[type="submit"]');

    if (!username) {
        registerMessage.textContent = "Please enter a username.";
        registerMessage.classList.add("error");
        return;
    }

    if (password.value !== confirmPassword.value) {
        registerMessage.textContent = "Passwords do not match.";
        registerMessage.classList.add("error");
        return;
    }

    if (password.value.length < 8) {
        registerMessage.textContent =
            "Password must be at least 8 characters.";
        registerMessage.classList.add("error");
        return;
    }

    submitButton.disabled = true;
    registerMessage.textContent = "Creating your account...";

    try {
        const response = await fetch("/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({
                username: username,
                password: password.value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Registration failed.");
        }

        registerMessage.textContent =
            "Account created successfully! Redirecting...";

        window.location.href = "my-manga.html";

    } catch (error) {
        registerMessage.textContent = error.message;
        registerMessage.classList.add("error");
    } finally {
        submitButton.disabled = false;
    }
});