// Feature 1: Dark and Light Mode

// Toggle the dark-mode class when the button is clicked.
// Change the button text according to the current theme.

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent = "Light Mode";

    } else {

        themeToggle.textContent = "Dark Mode";

    }

});


// Feature 2: Contact Form Validation

// Check whether the email is empty or incorrectly formatted.
// Display an error or validate the remaining form fields.

const contactForm = document.getElementById("contact-form");
const email = document.getElementById("email");
const formMessage = document.getElementById("form-message");

contactForm.noValidate = true;

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const emailValue = email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formMessage.classList.remove("success");

    if (emailValue === "") {

        formMessage.textContent = "Email address is required.";
        email.setAttribute("aria-invalid", "true");
        email.focus();

    } else if (!emailPattern.test(emailValue)) {

        formMessage.textContent = "Please enter a valid email address.";
        email.setAttribute("aria-invalid", "true");
        email.focus();

    } else {

        email.removeAttribute("aria-invalid");
        formMessage.textContent = "";

        if (contactForm.reportValidity()) {

            formMessage.textContent =
                "Form validated successfully!";

            formMessage.classList.add("success");

        }

    }

});


// Feature 3: Back to Top Button

// Display the button after scrolling down 300 pixels.
// Clicking the button smoothly returns the user to the top.

const backToTop = document.getElementById("back-to-top");

function updateScrollButton() {

    backToTop.hidden = window.scrollY <= 300;

}

window.addEventListener("scroll", updateScrollButton);

updateScrollButton();

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});