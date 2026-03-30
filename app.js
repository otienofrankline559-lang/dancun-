const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Message sent successfully!");
    form.reset();
});


// Simple Image Click Alert (Gallery)
const images = document.querySelectorAll(".project-item img");

images.forEach(function(img) {
    img.addEventListener("click", function() {
        alert("You clicked on " + img.alt);
    });
});