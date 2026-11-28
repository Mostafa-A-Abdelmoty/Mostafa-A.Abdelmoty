/* Set the same saved theme before the browser paints each page. */
(() => {
    const storageKey = "mostafa-portfolio-theme";

    try {
        const savedTheme = localStorage.getItem(storageKey);
        const systemPrefersDark = window.matchMedia
            ? window.matchMedia("(prefers-color-scheme: dark)").matches
            : false;

        document.documentElement.dataset.theme =
            savedTheme === "light" || savedTheme === "dark"
                ? savedTheme
                : (systemPrefersDark ? "dark" : "light");
    } catch (error) {
        document.documentElement.dataset.theme = "light";
    }
})();
