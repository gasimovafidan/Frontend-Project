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

// Sticky Navbar

const headerBottom = document.querySelector(".header-bottom");
const headerTop = document.querySelector(".header-top");

if (headerBottom && headerTop) {
    window.addEventListener("scroll", () => {
        if (window.scrollY >= headerTop.offsetHeight) {
            headerBottom.classList.add("sticky");
        } else {
            headerBottom.classList.remove("sticky");
        }
    });
}