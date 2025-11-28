// Simple registration form validation (same logic as before)
function validateRegistrationForm(event) {
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var dept = document.getElementById("department").value.trim();
    var eventSelect = document.getElementById("eventName").value;

    if (name === "" || email === "" || dept === "" || eventSelect === "") {
        alert("Please fill all required fields before submitting the form.");
        event.preventDefault();
    }
}

// FAQ toggle
function setupFAQ() {
    var questions = document.querySelectorAll(".faq-question");
    questions.forEach(function (q) {
        q.addEventListener("click", function () {
            var answer = this.nextElementSibling;
            if (answer.style.display === "block") {
                answer.style.display = "none";
            } else {
                answer.style.display = "block";
            }
        });
    });
}

// Mobile nav toggle
function setupNavToggle() {
    var toggle = document.getElementById("menuToggle");
    var navLinks = document.querySelector(".nav-links");
    if (toggle && navLinks) {
        toggle.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });
    }
}

document.addEventListener("DOMContentLoaded", function () {
    var regForm = document.getElementById("registrationForm");
    if (regForm) {
        regForm.addEventListener("submit", validateRegistrationForm);
    }
    setupFAQ();
    setupNavToggle();
});
