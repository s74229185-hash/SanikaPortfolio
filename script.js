
document.addEventListener("DOMContentLoaded", function() {

    // Animate cards when hovered
    document.querySelectorAll(".card, .about-card, .contact-box")
    .forEach(function(item) {
        item.addEventListener("mouseenter", function() {
            item.style.transition = "0.3s ease";
        });
    });

    // Console message
    console.log("Welcome to Sanika's Portfolio!");

});
