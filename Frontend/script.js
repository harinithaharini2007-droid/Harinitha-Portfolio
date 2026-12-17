// Mobile menu

let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link

let navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(item) {
    item.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});

// Current year

document.getElementById("year").textContent =
    new Date().getFullYear();

// Contact form

let contactForm = document.getElementById("contactForm");
let formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formStatus.textContent = "Please fill all fields.";
        return;
    }

    formStatus.textContent = "Sending message...";

    try {
        let response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        let result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to send message.");
        }

        formStatus.textContent = result.message;
        contactForm.reset();

    } catch (error) {
        formStatus.textContent =
            "Could not send message. Please try again later.";
    }
});
