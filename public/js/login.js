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

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    loginMessage.textContent =
        "Login will be available once authentication is connected.";
});