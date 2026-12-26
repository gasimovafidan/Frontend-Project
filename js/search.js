const searchBtn = document.querySelector(".search-btn");
const searchBox = document.querySelector(".search-box");
const searchInput = document.querySelector(".search-input");
const searchResults = document.querySelector(".search-results");
const searchIcon = searchBtn.querySelector("i");

const productCards = document.querySelectorAll(".product-card");

function toggleSearch(isOpen) {

    searchBox.classList.toggle("active", isOpen);

    searchIcon.classList.toggle("fa-magnifying-glass", !isOpen);
    searchIcon.classList.toggle("fa-xmark", isOpen);

    searchBtn.setAttribute("aria-expanded", isOpen);

    if (isOpen) {
        searchInput.focus();
    } else {
        searchInput.value = "";
        searchResults.innerHTML = "";
    }
}

searchBtn.addEventListener("click", () => {

    const isOpen = searchBox.classList.contains("active");

    toggleSearch(!isOpen);

});

document.addEventListener("click", (event) => {

    if (!event.target.closest(".search-wrapper")) {
        toggleSearch(false);
    }

});

searchInput.addEventListener("input", () => {

    const searchValue = searchInput.value.toLowerCase().trim();

    searchResults.innerHTML = "";

    if (searchValue === "") {
        return;
    }

    productCards.forEach((card) => {

        const productName = card.querySelector("h3").textContent.trim();

        const productImage = card.querySelector("img").getAttribute("src");

        const productId = card.dataset.id;

        if (productName.toLowerCase().includes(searchValue)) {

            const searchItem = document.createElement("a");

            searchItem.classList.add("search-item");

            searchItem.href = `./product-details.html?id=${productId}`;

            const image = document.createElement("img");
            image.src = productImage;
            image.alt = productName;

            const name = document.createElement("span");
            name.textContent = productName;

            searchItem.append(image, name);

            searchResults.appendChild(searchItem);
        }

    });

    if (searchResults.children.length === 0) {
        searchResults.innerHTML = `
            <p class="no-results">No products found</p>
        `;
    }

});