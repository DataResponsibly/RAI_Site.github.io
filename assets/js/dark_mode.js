// Keeps the home-page banner in step with the light/dark theme.
// The theme itself is set by theme.js, which writes data-theme="dark" on <html>
// for dark mode and removes the attribute for light mode. The stored value can
// also be null or the string "null" for first-time visitors, so the banner
// follows the attribute rather than localStorage.

function updateBanner() {
    const banner = document.getElementById("banner");
    if (!banner) {
        return; // only the home page has a banner
    }
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    banner.classList.toggle("banner-dark", isDark);
    banner.classList.toggle("banner-light", !isDark);
}

document.addEventListener("DOMContentLoaded", function () {
    updateBanner();

    const mode_toggle = document.getElementById("light-toggle");
    if (mode_toggle) {
        mode_toggle.addEventListener("click", function () {
            toggleTheme(localStorage.getItem("theme"));
            updateBanner();
        });
    }
});
