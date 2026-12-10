let slideIndex = 1;
const slides = document.querySelectorAll(".mySlides");
const dots = document.querySelectorAll(".dot");

// Show the first slide when the page loads.
showSlides(slideIndex);

// Move forward or backward from the current slide.
function plusSlides(change) {
    showSlides(slideIndex + change);
}

// Show the slide chosen by one of the dots.
function currentSlide(slideNumber) {
    showSlides(slideNumber);
}

function showSlides(slideNumber) {
    // Wrap around when the requested slide is outside the available range.
    if (slideNumber > slides.length) {
        slideIndex = 1;
    } else if (slideNumber < 1) {
        slideIndex = slides.length;
    } else {
        slideIndex = slideNumber;
    }

    // Hide every slide and remove the active style from every dot.
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        dots[i].classList.remove("active");
    }

    // Show the selected slide and highlight its dot.
    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].classList.add("active");
}