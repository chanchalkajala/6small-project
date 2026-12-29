// Category Select

const categories = document.querySelectorAll(".item-1");

// All Products

const products = document.querySelectorAll(".right-img");

// Category Click Event

categories.forEach((category) => {

    category.addEventListener("click", () => {

        const selectedCategory = category.dataset.category;

        products.forEach((product) => {

            if (product.dataset.product === selectedCategory) {
                product.style.display = "flex";
            } 
            else {
                product.style.display = "none";
            }

        });

    });

});

// Cart Count
let cartCount = 0;

// Store Cart Products
let cartItems = [];

// HTML Elements
const cartCountElement = document.querySelector(".cart-count");

const addToCartButtons = document.querySelectorAll(
    ".product-details button"
);

const cartIcon = document.querySelector(".add-cart");


// Add To Cart Functionality

addToCartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Get Product Name
        const productName = button
            .closest(".right-img")
            .querySelector(".product-details h2")
            .textContent;

        // Add Product To Cart
        cartItems.push(productName);

        // Increase Cart Count
        cartCount++;

        // Update Cart Count
        cartCountElement.textContent = cartCount;

        alert(productName + " Added To Cart!");

    });

});


// Show Cart Products

cartIcon.addEventListener("click", function () {

    if (cartItems.length === 0) {

        alert("Your Cart Is Empty!");

    } else {

        alert(
            "Your Cart Products:\n\n" +
            cartItems.map(function (product, index) {
                return (index + 1) + ". " + product;
            }).join("\n")
        );

    }

});