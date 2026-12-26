const cartButtons = document.querySelectorAll(".add-to-cart");
const cartCount = document.querySelector(".cart-count");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
cartButtons.forEach((button) => {
    button.addEventListener("click", () => {

        const card = button.closest(".product-card");

        const product = {
            id: card.dataset.id,
            name: card.querySelector("h3").textContent.trim(),
            price: Number(
                card.querySelector(".product-price").textContent.replace("$", "")
            ),
            image: card.querySelector("img").getAttribute("src"),
            quantity: 1
        };

        const existingProduct = cart.find((item) => item.id === product.id);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push(product);
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();
    });
});


function updateCartCount() {
    let totalCount = 0;

    cart.forEach((item) => {
        totalCount += item.quantity;
    });

    cartCount.textContent = totalCount;
}

updateCartCount();