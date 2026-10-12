
async function updateNavigation() {
    const navLinks = document.querySelector(".nav-links");

    if (!navLinks) {
        return;
    }

    const accountLink = Array.from(
        navLinks.querySelectorAll("a")
    ).find(link =>
        link.getAttribute("href") === "login.html"
    );

    if (!accountLink) {
        return;
    }

    try {
        const response = await fetch("/auth/me", {
            credentials: "include"
        });

        if (response.ok) {
            accountLink.textContent = "Profile";
            accountLink.href = "profile.html";
        } else {
            accountLink.textContent = "Login";
            accountLink.href = "login.html";
        }

    } catch (error) {
        accountLink.textContent = "Login";
        accountLink.href = "login.html";
    }

    const currentPage = window.location.pathname.split("/").pop();
    const isActive = accountLink.getAttribute("href") === currentPage;

    accountLink.classList.toggle("active", isActive);

    if (isActive) {
        accountLink.setAttribute("aria-current", "page");
    } else {
        accountLink.removeAttribute("aria-current");
    }
}

updateNavigation();
