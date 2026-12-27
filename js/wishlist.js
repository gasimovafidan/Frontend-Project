// Wishlist

const wishlistButtons = document.querySelectorAll(
    ".product-wishlist, .detail-wishlist-btn"
);
const wishlistCount = document.querySelector(".wishlist-count");

const wishlistBtn = document.querySelector(".wishlist-btn");
const wishlistDropdown = document.querySelector(".wishlist-dropdown");
const wishlistItems = document.querySelector(".wishlist-items");

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function getWishlistProduct(button) {

    if (button.matches(".detail-wishlist-btn")) {

        return {
            id: selectedProduct.id,
            name: selectedProduct.name,
            price: selectedProduct.price,
            image: selectedProduct.image
        };

    }

    const card = button.closest(".product-card");

    return {
        id: card.dataset.id,
        name: card.querySelector("h3").textContent.trim(),
        price: Number(
            card.querySelector(".product-price").textContent.replace("$", "")
        ),
        image: card.querySelector("img").getAttribute("src")
    };

}

// Add or Remove Wishlist Product

wishlistButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const product = getWishlistProduct(button);

        const existingProduct = wishlist.find(
            (item) => item.id === product.id
        );

        if (existingProduct) {

            wishlist = wishlist.filter(
                (item) => item.id !== product.id
            );

        } else {

            wishlist.push(product);

        }

        localStorage.setItem("wishlist", JSON.stringify(wishlist));

        updateWishlist();

    });

});

// Update Wishlist

function updateWishlist() {

    wishlistCount.textContent = wishlist.length;

    wishlistButtons.forEach((button) => {

        const productId = getWishlistProduct(button).id;

        const isFavorite = wishlist.some(
            (item) => item.id === productId
        );

        const icon = button.querySelector("i");

        button.setAttribute("aria-pressed", isFavorite);

        if (isFavorite) {

            button.classList.add("active");

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

            button.setAttribute("aria-label", "Remove from wishlist");

        } else {

            button.classList.remove("active");

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

            button.setAttribute("aria-label", "Add to wishlist");

        }

    });

    displayWishlist();
}

updateWishlist();

// Wishlist Dropdown

wishlistBtn.addEventListener("click", () => {
    const isOpen = wishlistDropdown.classList.toggle("active");

    wishlistBtn.setAttribute("aria-expanded", isOpen);
});

document.addEventListener("click", (event) => {
    if (!event.target.closest(".wishlist-wrapper")) {
        wishlistDropdown.classList.remove("active");
        wishlistBtn.setAttribute("aria-expanded", "false");
    }
});

// Display Wishlist Products

function displayWishlist() {

    wishlistItems.innerHTML = "";

    if (wishlist.length === 0) {
        wishlistItems.innerHTML = `
            <p class="empty-wishlist">
                Your wishlist is empty
            </p>
        `;

        return;
    }

    wishlist.forEach((item) => {

        const wishlistItem = document.createElement("div");

        wishlistItem.classList.add("wishlist-item");
        wishlistItem.dataset.id = item.id;

        wishlistItem.innerHTML = `
            <img alt="">

            <div class="wishlist-item-info">
                <h4></h4>
                <p></p>
            </div>

            <div class="wishlist-actions">

                <button class="wishlist-to-cart"
                        aria-label="Add to cart">
                    <i class="fa-solid fa-cart-shopping"></i>
                </button>

                <button class="remove-wishlist"
                        aria-label="Remove from wishlist">
                    <i class="fa-regular fa-trash-can"></i>
                </button>

            </div>
        `;

        wishlistItem.querySelector("img").src = item.image;
        wishlistItem.querySelector("img").alt = item.name;

        wishlistItem.querySelector("h4").textContent = item.name;
        wishlistItem.querySelector("p").textContent = `$${item.price}`;

        wishlistItems.appendChild(wishlistItem);
    });
}

// Remove Product From Wishlist

wishlistItems.addEventListener("click", (event) => {

    const removeBtn = event.target.closest(".remove-wishlist");

    if (!removeBtn) return;

    event.stopPropagation();

    const wishlistItem = removeBtn.closest(".wishlist-item");

    const productId = wishlistItem.dataset.id;

    wishlist = wishlist.filter((item) => item.id !== productId);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    updateWishlist();
});

// Add Wishlist Product To Cart

wishlistItems.addEventListener("click", (event) => {

    const addBtn = event.target.closest(".wishlist-to-cart");

    if (!addBtn) return;

    const wishlistItem = addBtn.closest(".wishlist-item");

    const productId = wishlistItem.dataset.id;

    const product = wishlist.find(
        (item) => item.id === productId
    );

    if (!product) return;

    const existingProduct = cart.find(
        (item) => item.id === productId
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    displayCart();
});

// Refresh Wishlist When Returning to Page

window.addEventListener("pageshow", () => {

    wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    updateWishlist();

});