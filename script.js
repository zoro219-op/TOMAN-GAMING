/* =========================================================
   TOMAN GAMING - shared behaviour for every page
   ========================================================= */

const THEME_KEY = "toman-theme";
const root = document.documentElement;

/* ---------- Active page highlighting ---------- */
// Works out which file is open (index.html when the address ends in "/")
// and marks the matching menu link.
const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav-link").forEach(function (link) {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

/* ---------- Mobile menu ---------- */
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

function setMenu(open) {
  siteNav.classList.toggle("open", open);
  menuToggle.textContent = open ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuToggle.addEventListener("click", function () {
  setMenu(!siteNav.classList.contains("open"));
});

/* ---------- Dark / light theme ---------- */
const themeToggle = document.getElementById("themeToggle");

function currentTheme() {
  return root.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function updateThemeLabel() {
  themeToggle.setAttribute(
    "aria-label",
    currentTheme() === "dark" ? "Switch to light theme" : "Switch to dark theme",
  );
}

themeToggle.addEventListener("click", function () {
  const next = currentTheme() === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch (error) {
    // Storage is blocked (private mode): the theme still applies for this visit.
  }
  updateThemeLabel();
});

updateThemeLabel();

/* ---------- Login / Sign Up popup ---------- */
const authModal = document.getElementById("authModal");
const authOpen = document.getElementById("authOpen");
const authClose = document.getElementById("authClose");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const tabs = document.querySelectorAll(".tab");

function openAuth() {
  setMenu(false);
  authModal.hidden = false;
  document.body.style.overflow = "hidden";
  authModal.querySelector("input:not([hidden])").focus();
}

function closeAuth() {
  authModal.hidden = true;
  document.body.style.overflow = "";
  authOpen.focus();
}

authOpen.addEventListener("click", openAuth);
authClose.addEventListener("click", closeAuth);

// Clicking the dark area around the box closes the popup.
authModal.addEventListener("click", function (event) {
  if (event.target === authModal) {
    closeAuth();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !authModal.hidden) {
    closeAuth();
  }
});

// Switch between the Login and Sign Up forms.
tabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    const showLogin = tab.dataset.tab === "login";

    tabs.forEach(function (other) {
      const selected = other === tab;
      other.classList.toggle("active", selected);
      other.setAttribute("aria-selected", String(selected));
    });

    loginForm.hidden = !showLogin;
    signupForm.hidden = showLogin;
  });
});

// Show or hide the password.
document.querySelectorAll(".password-toggle").forEach(function (button) {
  button.addEventListener("click", function () {
    const input = document.getElementById(button.dataset.target);
    const show = input.type === "password";

    input.type = show ? "text" : "password";
    button.textContent = show ? "Hide" : "Show";
    button.setAttribute("aria-pressed", String(show));
  });
});

/* ---------- Form feedback ---------- */
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.hidden = true;
  }, 4000);
}

// The browser checks the required fields first; this only runs when they are valid.
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  showToast("Login form submitted successfully! Authentication is not connected yet.");
  loginForm.reset();
});

signupForm.addEventListener("submit", function (event) {
  event.preventDefault();
  showToast("Account form submitted successfully! Database connection is not configured yet.");
  signupForm.reset();
});

/* ---------- Questions (accordion) ---------- */
// Opening one question closes the others in the same list.
document.querySelectorAll(".faq-question").forEach(function (question) {
  question.addEventListener("click", function () {
    const wasOpen = question.getAttribute("aria-expanded") === "true";

    question
      .closest(".faq")
      .querySelectorAll(".faq-question")
      .forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        other.nextElementSibling.hidden = true;
      });

    if (!wasOpen) {
      question.setAttribute("aria-expanded", "true");
      question.nextElementSibling.hidden = false;
    }
  });
});
