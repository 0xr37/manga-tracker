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

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    registerMessage.textContent = "";
    registerMessage.classList.remove("error");

    if (password.value !== confirmPassword.value) {
        registerMessage.textContent =
            "Passwords do not match.";

        registerMessage.classList.add("error");
        return;
    }

    if (password.value.length < 8) {
        registerMessage.textContent =
            "Password must be at least 8 characters.";

        registerMessage.classList.add("error");
        return;
    }

    registerMessage.textContent =
        "Registration will be available once authentication is connected.";
});