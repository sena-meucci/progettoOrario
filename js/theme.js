const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("theme");

function setTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.querySelector(".theme-toggle-icon").textContent = isDark ? "☀️" : "🌙";
    themeToggle.querySelector(".theme-toggle-label").textContent =
        isDark ? "Modalità chiara" : "Modalità scura";
}

setTheme(savedTheme === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", function () {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(theme);
    localStorage.setItem("theme", theme);
});
