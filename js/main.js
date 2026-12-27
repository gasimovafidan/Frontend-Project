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

// Customer Reviews Slider

const reviewsTrack = document.querySelector(".reviews-track");
const reviewDots = document.querySelectorAll(".review-dot");

reviewDots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        reviewsTrack.style.transform = `translateX(-${index * 100}%)`;

        reviewDots.forEach((item) => {
            item.classList.remove("active");
        });

        dot.classList.add("active");

    });

});

// Newsletter Form

const newsletterForm = document.querySelector(".newsletter-form");
const newsletterMessage = document.querySelector(".newsletter-message");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", (event) => {

        event.preventDefault();

        newsletterMessage.textContent =
            "Email is valid. Demo mode — no subscription was sent.";

        newsletterForm.reset();

    });

}
// Mobile Menu

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const menuIcon = menuToggle.querySelector("i");

function toggleMenu(isOpen) {

    navMenu.classList.toggle("active", isOpen);

    menuIcon.classList.toggle("fa-bars", !isOpen);
    menuIcon.classList.toggle("fa-xmark", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);
}

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.contains("active");

    toggleMenu(!isOpen);

});
document.addEventListener("click", (event) => {

    if (!event.target.closest(".navbar")) {
        toggleMenu(false);
    }

});
navMenu.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {
        toggleMenu(false);
    });

});
document.querySelector(".search-btn").addEventListener("click", () => {
    toggleMenu(false);
});

// Mobile Menu Cart and Wishlist

function connectListMenu(menuSelector, headerSelector) {

    const menuButton = document.querySelector(menuSelector);
    const headerButton = document.querySelector(headerSelector);

    menuButton.addEventListener("click", (event) => {

        event.stopPropagation();

        toggleMenu(false);

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

        headerButton.focus({
            preventScroll: true
        });

        if (headerButton.getAttribute("aria-expanded") !== "true") {
            headerButton.click();
        }

    });

}

connectListMenu(".menu-cart-btn", ".cart-btn");

connectListMenu(".menu-wishlist-btn", ".wishlist-btn");