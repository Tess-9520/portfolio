const form = document.getElementById("contact-form");
const response = document.getElementById("response");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    response.textContent = "Thank you! Your message has been sent.";
    form.reset();
});
