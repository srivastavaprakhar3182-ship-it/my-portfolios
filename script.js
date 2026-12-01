
document.addEventListener("DOMContentLoaded", function () {

    // Smooth reveal animation when sections enter the screen
    const elements = document.querySelectorAll(
        "#about, #skills, #projects, #contact, .project"
    );

    elements.forEach(function (element) {
        element.classList.add("reveal");
    });

    // Detect when elements become visible
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    // Observe all selected elements
    elements.forEach(function (element) {
        observer.observe(element);
    });

    // Highlight the navigation link for the current section
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("nav ul li a");

    window.addEventListener("scroll", function () {
        let currentSection = "";

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }
        });
    });

    // JavaScript Form Validation
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (name === "" || email === "" || message === "") {
                alert("Please fill in all the fields.");
            }
            else if (!email.includes("@") || !email.includes(".")) {
                alert("Please enter a valid email address.");
            }
            else {
                alert("Your form has been validated successfully!");
                contactForm.reset();
            }

        });
    }

    // Display messages in browser console
    console.log("Welcome to Prakhar's Portfolio!");
    console.log("Website successfully loaded.");

});
