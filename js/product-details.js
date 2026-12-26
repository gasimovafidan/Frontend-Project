// Product Image Gallery

const thumbnails = document.querySelectorAll(".thumbnail");

const mainProductImage = document.querySelector("#main-product-img");

thumbnails.forEach((thumbnail) => {

    thumbnail.addEventListener("click", () => {

        const imageId = thumbnail.dataset.image;

        mainProductImage.src =
            `./assets/images/product-details/${imageId}.jpg`;

        thumbnails.forEach((item) => {
            item.classList.remove("active");
        });

        thumbnail.classList.add("active");

    });

});

const increaseBtn = document.querySelector(".increase-btn");
const decreaseBtn = document.querySelector(".decrease-btn");
const quantityInput = document.querySelector("#quantity");

increaseBtn.addEventListener("click", () => {

    let quantity = Number(quantityInput.value);

    if (quantity < 99) {
        quantityInput.value = quantity + 1;
    }

});

decreaseBtn.addEventListener("click", () => {

    let quantity = Number(quantityInput.value);

    if (quantity > 1) {
        quantityInput.value = quantity - 1;
    }

});

const printBtn = document.querySelector(".print-btn");

printBtn.addEventListener("click", () => {
    window.print();
});