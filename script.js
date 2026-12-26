
// ===================================
// PORTFOLIO JAVASCRIPT
// ===================================

// 1. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".section-heading, .about-container, .skill-card, .experience-card, .project-card, .contact-container"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    observer.observe(element);
});


// 2. NAVBAR SCROLL EFFECT

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});


// 3. CURRENT YEAR FOOTER

const currentYear = new Date().getFullYear();
const footerText = document.querySelector(".footer p");

if (footerText) {
    footerText.textContent =
        `© ${currentYear} Yandri Prasetya. All Rights Reserved.`;
}

console.log("Portfolio JavaScript berhasil dijalankan!");
