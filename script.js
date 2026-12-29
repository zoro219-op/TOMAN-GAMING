document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // THEME TOGGLE
    // =========================

    const themeToggle = document.getElementById("themeToggle");

    const savedTheme = localStorage.getItem("toman-theme") || "dark";

    document.documentElement.setAttribute("data-theme", savedTheme);

    if (themeToggle) {
        themeToggle.textContent = savedTheme === "dark" ? "☀" : "☾";

        themeToggle.addEventListener("click", function () {

            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            document.documentElement.setAttribute("data-theme", newTheme);

            localStorage.setItem("toman-theme", newTheme);

            themeToggle.textContent = newTheme === "dark" ? "☀" : "☾";

        });
    }


    // =========================
    // MOBILE NAVIGATION
    // =========================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("open");
            });
        });

    }


    // =========================
    // ACTIVE NAVIGATION LINK
    // =========================

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }

    });


    // =========================
    // AUTHENTICATION POPUP
    // =========================

    const authOverlay = document.getElementById("authOverlay");
    const closeAuth = document.getElementById("closeAuth");

    const openAuthButtons =
        document.querySelectorAll("[data-open-auth]");

    openAuthButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            if (authOverlay) {
                authOverlay.classList.add("show");
            }

        });

    });

    if (closeAuth && authOverlay) {

        closeAuth.addEventListener("click", function () {
            authOverlay.classList.remove("show");
        });

        authOverlay.addEventListener("click", function (event) {

            if (event.target === authOverlay) {
                authOverlay.classList.remove("show");
            }

        });

    }


    // =========================
    // LOGIN / SIGNUP TABS
    // =========================

    const loginTab = document.getElementById("loginTab");
    const signupTab = document.getElementById("signupTab");

    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    if (loginTab && signupTab && loginForm && signupForm) {

        loginTab.addEventListener("click", function () {

            loginTab.classList.add("active");
            signupTab.classList.remove("active");

            loginForm.hidden = false;
            signupForm.hidden = true;

        });

        signupTab.addEventListener("click", function () {

            signupTab.classList.add("active");
            loginTab.classList.remove("active");

            signupForm.hidden = false;
            loginForm.hidden = true;

        });

    }


    // =========================
    // SHOW / HIDE PASSWORD
    // =========================

    document.querySelectorAll(".toggle-password").forEach(function (button) {

        button.addEventListener("click", function () {

            const targetId = button.getAttribute("data-target");
            const passwordInput = document.getElementById(targetId);

            if (!passwordInput) return;

            if (passwordInput.type === "password") {

                passwordInput.type = "text";
                button.textContent = "Hide";

            } else {

                passwordInput.type = "password";
                button.textContent = "Show";

            }

        });

    });


    // =========================
    // LOGIN FORM
    // =========================

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            alert("Login form submitted successfully! Authentication is not connected yet.");

            loginForm.reset();

        });

    }


    // =========================
    // SIGNUP FORM
    // =========================

    if (signupForm) {

        signupForm.addEventListener("submit", function (event) {

            event.preventDefault();

            alert("Account form submitted successfully! Database connection is not configured yet.");

            signupForm.reset();

        });

    }

});
