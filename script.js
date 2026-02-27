document.addEventListener("DOMContentLoaded", () => {

    const hamburger = document.getElementById("hamburger-menu");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav__link");
    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;
    const header = document.querySelector(".header");
    const icon = themeToggle.querySelector("i");

    /* ================= MOBILE NAVIGATION ================= */
    const toggleMenu = () => {
        navMenu.classList.toggle("open");
        const isOpen = navMenu.classList.contains("open");
        hamburger.setAttribute("aria-expanded", isOpen);
    };

    hamburger.addEventListener("click", toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            hamburger.setAttribute("aria-expanded", "false");
        });
    });

    /* ================= THEME TOGGLE ================= */
    const setTheme = (theme) => {
        if (theme === "light") {
            body.classList.add("light-theme");
            icon.classList.replace("fa-sun", "fa-moon");
        } else {
            body.classList.remove("light-theme");
            icon.classList.replace("fa-moon", "fa-sun");
        }
        localStorage.setItem("theme", theme);
    };

    themeToggle.addEventListener("click", () => {
        const currentTheme = body.classList.contains("light-theme") ? "dark" : "light";
        setTheme(currentTheme);
    });

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setTheme(savedTheme);

    /* ================= SMOOTH SCROLLING ================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    /* ================= HEADER SCROLL EFFECT ================= */
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

});