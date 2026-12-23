
// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link
document.querySelectorAll("#navLinks a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// Display current year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Booking button functionality
document.querySelectorAll(".book-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        const packageName =
            button.closest(".package")?.querySelector("h3")?.textContent ||
            "Ocean View Suite";

        alert("Thank you for choosing " + packageName +
              "! Our booking team will contact you soon.");
    });
});
