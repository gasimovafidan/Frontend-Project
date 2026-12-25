
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".slider-dots .dot");

let currentSlide = 0;

function showSlide(index) {
    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");

    currentSlide = index;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

currentSlide = index;
slides[currentSlide].classList.add("active");
dots[currentSlide].classList.add("active");

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showSlide(index);
    });
});

if (slides.length > 1) {
    setInterval(() => {
        let nextSlide = currentSlide + 1;

        if (nextSlide === slides.length) {
            nextSlide = 0;
        }

        showSlide(nextSlide);
    }, 5000);
}