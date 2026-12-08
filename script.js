// PORTFOLIO ERWAN — interactions : thème, menu, navigation et animations

const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const year = document.getElementById("year");
const readingProgress = document.getElementById("readingProgress");

// 1. Charger le thème précédemment choisi (clair ou sombre)
let savedTheme = null;
try {
    savedTheme = localStorage.getItem("erwan-portfolio-theme");
} catch (error) {
    // Le site reste utilisable même si le navigateur bloque le stockage local.
}

function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    themeIcon.textContent = isDark ? "☀" : "☾";
    themeLabel.textContent = isDark ? "Clair" : "Sombre";
    themeToggle.setAttribute("aria-label", isDark ? "Passer au thème clair" : "Passer au thème sombre");
    document.querySelector('meta[name="theme-color"]').setAttribute("content", isDark ? "#080808" : "#ffffff");
}

applyTheme(savedTheme === "light" ? "light" : "dark");

themeToggle.addEventListener("click", function () {
    const nextTheme = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
        localStorage.setItem("erwan-portfolio-theme", nextTheme);
    } catch (error) {
        // Le changement fonctionne même sans mémorisation.
    }
});

// 2. Ouvrir et fermer le menu sur téléphone
function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
}

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
});

navItems.forEach(function (link) {
    link.addEventListener("click", function () {
        closeMenu();
    });
});

document.addEventListener("click", function (event) {
    if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
    }
});

// 3. Année automatique dans le pied de page
if (year) year.textContent = new Date().getFullYear();

// 4. Barre de progression de lecture
function updateReadingProgress() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    readingProgress.style.width = progress + "%";
}
window.addEventListener("scroll", updateReadingProgress, { passive: true });
updateReadingProgress();

// 5. Mettre en évidence la section visible dans le menu
const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                navItems.forEach(function (link) {
                    link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
                });
            }
        });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach(function (section) { sectionObserver.observe(section); });
}

// 6. Apparition douce des blocs pendant le défilement
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealElements.forEach(function (element) { revealObserver.observe(element); });
} else {
    revealElements.forEach(function (element) { element.classList.add("visible"); });
}
