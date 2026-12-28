
/* ==============================
   1. MOBILE NAVIGATION
================================ */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open and close mobile menu
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a navigation link
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


/* ==============================
   2. SCROLL REVEAL ANIMATION
================================ */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                // Stop observing once the element appears
                observer.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.15
    }
);

// Observe every reveal element
revealElements.forEach((element) => {
    revealObserver.observe(element);
});


/* ==============================
   3. NAVBAR SCROLL EFFECT
================================ */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});


/* ==============================
   4. CURRENT YEAR IN FOOTER
================================ */

const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.innerHTML =
        `© ${new Date().getFullYear()} TOMAN Interactive. All rights reserved.`;
}


/* ==============================
   5. INITIALIZATION
================================ */

console.log("TOMAN INTERACTIVE website loaded successfully!");


/* ==============================
   6. LOGIN / SIGNUP FUNCTIONALITY
================================ */

const authModal = document.getElementById("authModal");
const openAuth = document.getElementById("openAuth");
const closeAuth = document.getElementById("closeAuth");

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const authMessage = document.getElementById("authMessage");

// Open modal
openAuth.addEventListener("click", () => {
    authModal.classList.add("show");
    authMessage.textContent = "";
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
});

// Close modal
closeAuth.addEventListener("click", () => {
    authModal.classList.remove("show");
});

// Close when clicking outside the box
authModal.addEventListener("click", (event) => {
    if (event.target === authModal) {
        authModal.classList.remove("show");
    }
});

// Close with Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        authModal.classList.remove("show");
    }
});

// Switch to Login
loginTab.addEventListener("click", () => {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    loginForm.hidden = false;
    signupForm.hidden = true;

    authMessage.textContent = "";
});

// Switch to Signup
signupTab.addEventListener("click", () => {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");

    signupForm.hidden = false;
    loginForm.hidden = true;

    authMessage.textContent = "";
});

// Demo Login
loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    authMessage.textContent =
        "Demo only: Connect authentication to enable login.";
});

// Demo Signup
signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    authMessage.textContent =
        "Demo only: Connect a backend to create your account.";
});

/* ==============================
   7. PASSWORD VISIBILITY
================================ */

const passwordToggles = document.querySelectorAll(".toggle-password");

passwordToggles.forEach((button) => {

    button.addEventListener("click", () => {

        const passwordInput = document.getElementById(
            button.dataset.target
        );

        const eyeIcon = button.querySelector("i");

        const isHidden = passwordInput.type === "password";

        passwordInput.type = isHidden ? "text" : "password";

        eyeIcon.classList.toggle("fa-eye", !isHidden);
        eyeIcon.classList.toggle("fa-eye-slash", isHidden);

        button.setAttribute(
            "aria-label",
            isHidden ? "Hide password" : "Show password"
        );

    });

});
