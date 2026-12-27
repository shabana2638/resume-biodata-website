
// Contact Form Validation
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !subject || !message) {
                document.getElementById("formMessage").textContent =
                    "Please fill in all the fields.";
                return;
            }

            document.getElementById("formMessage").textContent =
                "Thank you, " + name + "! Your form has been validated successfully.";

            contactForm.reset();
        });
    }

});

// jQuery Page Animation
$(document).ready(function () {

    $(".content-page, .home").hide();

    $(".content-page, .home").fadeIn(800);

    $(".nav-links a").hover(
        function () {
            $(this).css("color", "#9874c8");
        },
        function () {
            $(this).css("color", "#423b50");
        }
    );

});
