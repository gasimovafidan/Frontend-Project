// Product Details Data

const detailProducts = [
    {
        id: "1",
        name: "Holiday Candle",
        price: 38,
        image: "./assets/images/products/1.jpg",
        description: "A beautiful Christmas candle decorated with pine branches and red berries."
    },
    {
        id: "2",
        name: "Christmas Tree",
        price: 38,
        image: "./assets/images/products/2.jpg",
        description: "A beautiful Christmas tree decorated with colorful ornaments and a golden star."
    },
    {
        id: "3",
        name: "Santa Claus Doll",
        price: 38,
        image: "./assets/images/products/3.jpg",
        description: "A lovely Santa Claus doll that brings Christmas joy to your home."
    },
    {
        id: "4",
        name: "Holiday Cap",
        price: 38,
        image: "./assets/images/products/4.jpg",
        description: "A classic red Christmas cap with soft white details."
    },
    {
        id: "5",
        name: "Holiday Doll",
        price: 38,
        image: "./assets/images/products/5.jpg",
        description: "A cheerful snowman decorated with a festive hat and scarf."
    },
    {
        id: "6",
        name: "Christmas Gifts",
        price: 38,
        image: "./assets/images/products/6.jpg",
        description: "Beautiful golden Christmas gift boxes decorated with ribbons."
    }
];

// Get Product ID From URL

const params = new URLSearchParams(window.location.search);

const selectedId = params.get("id");

const selectedProduct = detailProducts.find(
    (product) => product.id === selectedId
) || detailProducts[0];


// Product Image Gallery

const thumbnails = document.querySelectorAll(".thumbnail");

const mainProductImage = document.querySelector("#main-product-img");

// Display Selected Product

const detailTitle = document.querySelector(".detail-title");
const detailPrice = document.querySelector(".detail-price");
const detailDescription = document.querySelector(".product-description p");
const productThumbnails = document.querySelector(".product-thumbnails");

detailTitle.textContent = selectedProduct.name;

detailPrice.textContent = `$${selectedProduct.price}`;

detailDescription.textContent = selectedProduct.description;

mainProductImage.alt = selectedProduct.name;

document.title = `${selectedProduct.name} - Christ`;

// Product Image

if (selectedProduct.id === "1") {

    mainProductImage.src = "./assets/images/product-details/1.jpg";

} else {

    mainProductImage.src = selectedProduct.image;

    productThumbnails.style.display = "none";

}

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


// Product Details Add To Cart

const detailCartBtn = document.querySelector(".detail-cart-btn");
detailCartBtn.addEventListener("click", () => {

    const quantity = Number(quantityInput.value);

    const existingProduct = cart.find(
        (item) => item.id === selectedProduct.id
    );

    if (existingProduct) {

        existingProduct.quantity += quantity;

    } else {

        cart.push({
            id: selectedProduct.id,
            name: selectedProduct.name,
            price: selectedProduct.price,
            image: selectedProduct.image,
            quantity: quantity
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    displayCart();

    quantityInput.value = 1;

    detailCartBtn.textContent = "Added ✓";

detailCartBtn.classList.add("added");

setTimeout(() => {

    detailCartBtn.textContent = "Add to Cart";

    detailCartBtn.classList.remove("added");

}, 1500);

});


// Product Tabs

const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".product-tabs .tab-content");

tabButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const tabId = button.dataset.tab;

        tabButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        tabContents.forEach((content) => {
            content.classList.remove("active");
        });

        button.classList.add("active");

        document.getElementById(tabId).classList.add("active");

    });

});