
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.setAttribute(
        "aria-expanded",
        navLinks.classList.contains("open")
    );
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Dark and light theme
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    themeToggle.textContent =
        document.body.classList.contains("light-theme")
        ? "☾"
        : "☼";
});

// Typing animation
const typingText = document.getElementById("typingText");

const roles = [
    "Student",
    "Frontend Developer",
    "AI Enthusiast",
    "Creative Learner"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const reducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function typeEffect() {
    if (reducedMotion) {
        typingText.textContent = roles[0];
        return;
    }

    const currentRole = roles[roleIndex];

    if (!deleting) {
        typingText.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }
    } else {
        typingText.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 100);
}

typeEffect();

// Contact form validation
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
        formFeedback.textContent =
            "Please enter your name correctly.";
        return;
    }

    if (!emailPattern.test(email)) {
        formFeedback.textContent =
            "Please enter a valid email address.";
        return;
    }

    if (message.length < 10) {
        formFeedback.textContent =
            "Message must contain at least 10 characters.";
        return;
    }

    formFeedback.textContent =
        "Your details are valid! This demo does not send emails.";

    contactForm.reset();
});

// Automatic copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();
