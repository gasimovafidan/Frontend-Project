const cartButtons = document.querySelectorAll(".add-to-cart");
const cartCount = document.querySelector(".cart-count");

const cartItems = document.querySelector(".cart-items");
const totalPrice = document.querySelector(".total-price");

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
displayCart();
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


// Cart Dropdown

const cartBtn = document.querySelector(".cart-btn");
const cartDropdown = document.querySelector(".cart-dropdown");

cartBtn.addEventListener("click", () => {
    const isOpen = cartDropdown.classList.toggle("active");

    cartBtn.setAttribute("aria-expanded", isOpen);
});

document.addEventListener("click", (event) => {
    if (!event.target.closest(".cart-wrapper")) {
        cartDropdown.classList.remove("active");
        cartBtn.setAttribute("aria-expanded", "false");
    }
});

// Display Cart Products

function displayCart() {
    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p class="empty-cart">Your cart is empty</p>
        `;
    }

    cart.forEach((item) => {

        total += item.price * item.quantity;

        const cartItem = document.createElement("div");

        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <img alt="">

            <div class="cart-item-info">
                <h4></h4>
                <p></p>
            </div>

            <button class="remove-cart" aria-label="Remove product">
                <i class="fa-regular fa-trash-can"></i>
            </button>
        `;

        cartItem.querySelector("img").src = item.image;
        cartItem.querySelector("img").alt = item.name;
        cartItem.querySelector("h4").textContent = item.name;
        cartItem.querySelector("p").textContent =
            `${item.quantity} × $${item.price}`;

        cartItem.querySelector(".remove-cart").dataset.id = item.id;

        cartItems.appendChild(cartItem);
    });

    totalPrice.textContent = `$${total}`;
}

displayCart();

// Remove Product From Cart

cartItems.addEventListener("click", (event) => {

    const removeBtn = event.target.closest(".remove-cart");

    if (!removeBtn) return;

    event.stopPropagation();

    const productId = removeBtn.dataset.id;

    cart = cart.filter((item) => item.id !== productId);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    displayCart();
});

// Refresh Cart When Returning to Page

window.addEventListener("pageshow", () => {

    cart = JSON.parse(localStorage.getItem("cart")) || [];

    updateCartCount();
    displayCart();

});