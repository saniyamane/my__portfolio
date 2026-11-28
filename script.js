
console.log("Welcome to My Portfolio!");


// =========================
// DARK AND LIGHT MODE
// =========================

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.innerHTML = "🌙 Dark Mode";
    } else {
        themeButton.innerHTML = "☀️ Light Mode";
    }

});


// =========================
// MOBILE NAVIGATION
// =========================

const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function () {

    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.innerHTML = isOpen ? "✕" : "☰";

});


// Close mobile menu after clicking a link

const navLinks = document.querySelectorAll("#navigation a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.innerHTML = "☰";

    });

});


// =========================
// SCROLL ANIMATIONS
// =========================

const hiddenSections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show-section");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.1
});

hiddenSections.forEach(function (section) {

    section.classList.add("hidden-section");

    observer.observe(section);

});


// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contact-form");

const formMessage = document.getElementById("form-message");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();


        if (name === "" || email === "" || message === "") {

            formMessage.textContent = "Please fill in all fields.";

            formMessage.style.color = "#ff6b6b";

            return;

        }


        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            formMessage.textContent = "Please enter a valid email address.";

            formMessage.style.color = "#ff6b6b";

            return;

        }


        formMessage.textContent = "Opening your email application...";

        formMessage.style.color = "#4ade80";


        const subject = encodeURIComponent("Portfolio Contact Message");

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        window.location.href =
            "mailto:saniyamane20@gmail.com?subject=" +
            subject + "&body=" + body;

    });

}
