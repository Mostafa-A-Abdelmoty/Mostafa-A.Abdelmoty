/* =========================================================
   PORTFOLIO INTERACTIONS
   One shared theme control for every page on this website,
   responsive home navigation, About disclosure, and motion.
========================================================= */

(() => {
    "use strict";

    const root = document.documentElement;
    const storageKey = "mostafa-portfolio-theme";
    const systemThemeQuery = window.matchMedia
        ? window.matchMedia("(prefers-color-scheme: dark)")
        : null;
    const reducedMotion = window.matchMedia
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false;

    const readSavedTheme = () => {
        try {
            const value = localStorage.getItem(storageKey);
            return value === "light" || value === "dark" ? value : null;
        } catch (error) {
            return null;
        }
    };

    const applyTheme = (theme, save = false) => {
        const safeTheme = theme === "dark" ? "dark" : "light";
        root.dataset.theme = safeTheme;
        updateThemeButton();

        if (save) {
            try {
                localStorage.setItem(storageKey, safeTheme);
            } catch (error) {
                // Theme still changes on this page if storage is unavailable.
            }
        }
    };

    const createHomeLink = (className = "site-home-link", href = "index.html") => {
        const link = document.createElement("a");
        link.className = className;
        link.href = href;
        link.textContent = "⌂  Home";
        link.setAttribute("aria-label", "Return to the main landing page");
        link.setAttribute("title", "Return to the main landing page");
        return link;
    };

    const createThemeButton = () => {
        let button = document.querySelector(".theme-toggle");
        const nestedPage = /\/(projects|visits)\//i.test(window.location.pathname);
        const homeHref = nestedPage ? "../index.html" : "index.html";

        // The landing page is already Home. Keep its theme button in its own header
        // and never inject a redundant Home button there.
        if (document.querySelector(".landing-header") && button) {
            return button;
        }

        // Project details: Home, Back to Projects, and the theme icon share one row.
        const projectNav = document.querySelector(".project-nav-inner");
        if (projectNav) {
            let actions = projectNav.querySelector(".project-nav-actions");
            if (!actions) {
                actions = document.createElement("div");
                actions.className = "project-nav-actions";
                const backLink = projectNav.querySelector(".back-link");
                if (backLink) {
                    projectNav.insertBefore(actions, backLink);
                    actions.append(backLink);
                } else {
                    projectNav.append(actions);
                }
            }

            if (!actions.querySelector(".site-home-link")) {
                const homeLink = createHomeLink("site-home-link", "../index.html");
                actions.insertBefore(homeLink, actions.querySelector(".back-link"));
            }

            if (!button) {
                button = document.createElement("button");
                button.type = "button";
                button.className = "theme-toggle";
                button.innerHTML = '<span class="theme-toggle-icon" aria-hidden="true">☾</span><span class="theme-toggle-label">Night</span>';
            }
            if (button.parentElement !== actions) actions.append(button);
            return button;
        }

        // Root-level experience pages get a Home control beside their back link.
        const experienceNav = document.querySelector(".experience-page-nav");
        if (experienceNav) {
            if (!experienceNav.querySelector(".site-home-link")) {
                const homeLink = createHomeLink("site-home-link", "index.html");
                experienceNav.insertBefore(homeLink, experienceNav.querySelector(".back-link") || experienceNav.firstChild);
            }
            const pageIndex = experienceNav.querySelector(".page-index");
            if (button && button.parentElement !== experienceNav) {
                if (pageIndex) experienceNav.insertBefore(button, pageIndex);
                else experienceNav.append(button);
            }
            if (!button) {
                button = document.createElement("button");
                button.type = "button";
                button.className = "theme-toggle";
                button.innerHTML = '<span class="theme-toggle-icon" aria-hidden="true">☾</span><span class="theme-toggle-label">Night</span>';
                if (pageIndex) experienceNav.insertBefore(button, pageIndex);
                else experienceNav.append(button);
            }
            return button;
        }

        // Other pages use their existing nav actions if they have them.
        const host = document.querySelector(".navbar .nav-actions");
        if (host) {
            if (!button) {
                button = document.createElement("button");
                button.type = "button";
                button.className = "theme-toggle";
                button.innerHTML = '<span class="theme-toggle-icon" aria-hidden="true">☾</span><span class="theme-toggle-label">Night</span>';
                host.prepend(button);
            }
            return button;
        }

        // Standalone detail pages without a header get two fixed, separate controls.
        if (!button) {
            button = document.createElement("button");
            button.type = "button";
            button.className = "theme-toggle theme-toggle--floating";
            button.innerHTML = '<span class="theme-toggle-icon" aria-hidden="true">☾</span><span class="theme-toggle-label">Night</span>';
            document.body.append(button);
        } else {
            button.classList.add("theme-toggle--floating");
        }
        if (!document.querySelector(".site-home-link--floating")) {
            document.body.append(createHomeLink("site-home-link site-home-link--floating", homeHref));
        }
        return button;
    };

    let themeButton;

    function updateThemeButton() {
        if (!themeButton) return;
        const isDark = root.dataset.theme === "dark";
        const label = isDark ? "Switch to light mode" : "Switch to dark mode";
        const icon = themeButton.querySelector(".theme-toggle-icon");
        const text = themeButton.querySelector(".theme-toggle-label");
        const actionLabel = isDark ? "Day" : "Night";

        themeButton.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
        themeButton.setAttribute("title", `Switch to ${isDark ? "light" : "dark"} mode`);
        themeButton.setAttribute("aria-pressed", String(isDark));
        if (icon) icon.textContent = isDark ? "☀" : "☾";
        if (text) text.textContent = actionLabel;
    }

    // The HTML head initializer normally sets this before paint. This is a fallback.
    if (!root.dataset.theme) {
        root.dataset.theme = readSavedTheme() ||
            (systemThemeQuery && systemThemeQuery.matches ? "dark" : "light");
    }

    // The script is loaded with defer, so the document has already been parsed.
    themeButton = createThemeButton();
    updateThemeButton();

    themeButton.addEventListener("click", () => {
        applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
    });

    // Keep already-open tabs in sync when another tab changes the saved theme.
    window.addEventListener("storage", (event) => {
        if (event.key === storageKey && (event.newValue === "dark" || event.newValue === "light")) {
            applyTheme(event.newValue, false);
        }
    });

    // Follow the operating system only until the visitor chooses a theme manually.
    if (systemThemeQuery) {
        systemThemeQuery.addEventListener?.("change", (event) => {
            if (!readSavedTheme()) applyTheme(event.matches ? "dark" : "light");
        });
    }

    /* HOME PAGE: RESPONSIVE NAVIGATION */
    const navbar = document.querySelector(".navbar");
    const menuButton = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector("#primary-navigation");

    const setMenuOpen = (open) => {
        if (!navbar || !menuButton) return;
        navbar.classList.toggle("is-menu-open", open);
        menuButton.setAttribute("aria-expanded", String(open));
        menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    };

    if (navbar && menuButton && navMenu) {
        menuButton.addEventListener("click", () => {
            setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
        });

        navMenu.addEventListener("click", (event) => {
            if (event.target.closest("a")) setMenuOpen(false);
        });

        document.addEventListener("click", (event) => {
            if (!navbar.contains(event.target)) setMenuOpen(false);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
                setMenuOpen(false);
                menuButton.focus();
            }
        });

        window.matchMedia?.("(min-width: 768px)").addEventListener?.("change", () => setMenuOpen(false));
    }

    /* HOME PAGE: ABOUT READ MORE / READ LESS */
    const aboutDescription = document.querySelector(".about-description");
    const aboutButton = document.querySelector(".about-toggle");
    const aboutMore = document.querySelector("#about-more");

    if (aboutDescription && aboutButton && aboutMore) {
        aboutButton.addEventListener("click", () => {
            const expanded = aboutButton.getAttribute("aria-expanded") === "true";
            const next = !expanded;

            aboutDescription.classList.toggle("is-expanded", next);
            aboutButton.setAttribute("aria-expanded", String(next));
            aboutMore.setAttribute("aria-hidden", String(!next));
            aboutMore.inert = !next;

            const label = aboutButton.querySelector(".about-toggle-label");
            if (label) label.textContent = next ? "Read less" : "Read more";
        });
    }

    /* SCROLL REVEAL */
    const revealTargets = document.querySelectorAll([
        ".about-title", ".about-description", ".projects-header", ".project-card",
        ".skills-header", ".skill-card", ".experience-header", ".experience-card",
        ".contact-header", ".contact-card", ".experience-page-header", ".visit-card",
        ".project-section", ".visit-section"
    ].join(","));

    if (!reducedMotion && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

        revealTargets.forEach((element, index) => {
            element.classList.add("reveal-on-scroll");
            element.style.setProperty("--reveal-delay", `${(index % 4) * 65}ms`);
            revealObserver.observe(element);
        });
    }

    /* HOME PAGE: ACTIVE SECTION LINK */
    const sectionLinks = Array.from(document.querySelectorAll('#primary-navigation a[href^="#"]'));
    const sections = sectionLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                sectionLinks.forEach((link) => {
                    if (link.getAttribute("href") === `#${entry.target.id}`) {
                        link.setAttribute("aria-current", "location");
                    } else {
                        link.removeAttribute("aria-current");
                    }
                });
            });
        }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

        sections.forEach((section) => sectionObserver.observe(section));
    }

    /* BACK TO TOP */
    const backToTop = document.createElement("button");
    backToTop.type = "button";
    backToTop.className = "back-to-top";
    backToTop.setAttribute("aria-label", "Back to top");
    backToTop.setAttribute("title", "Back to top");
    backToTop.textContent = "↑";
    document.body.append(backToTop);

    const updateBackToTop = () => backToTop.classList.toggle("is-visible", window.scrollY > 600);
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
})();
