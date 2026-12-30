
// Welcome message in console
console.log("Welcome to Mansi's Portfolio!");

// Active navigation link
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Button click message
const exploreBtn = document.querySelector(".btn");

exploreBtn.addEventListener("click", function () {
    console.log("Exploring my projects!");
});

// Scroll animation
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

sections.forEach(section => {
    observer.observe(section);
});


