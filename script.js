
// PORTFOLIO JAVASCRIPT

console.log("Portfolio Yandri berhasil dijalankan!");

// SCROLL ANIMATION

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .content-card, .skill-card, .experience-card, .project-card, .contact-container"
);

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
    element.classList.add("reveal");
    observer.observe(element);
});
