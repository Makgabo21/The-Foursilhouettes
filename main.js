let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart button: Makgabo
document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {

        const card = button.parentElement;

        const name = card.querySelector("h3").innerText;
        const priceText = card.querySelector(".price").innerText;
        const price = parseFloat(priceText.replace("R", ""));
        const img = card.querySelector("img").src;
        const size = card.querySelector("input[type='radio']:checked");

        if (!size) {
            alert("Please select a size!");
            return;

        }

        const product = {
            id: Date.now(),
            name,
            price,
            size: size.value,
            img,
            quantity: 1
        };
        

        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        alert("Added to cart!");
    });
});  

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let totalQty = 0;

    cart.forEach(function(item) {
        totalQty += item.quantity;
    });

    let cartLink = document.querySelector(".cart");

    if (cartLink) {
        cartLink.innerText = "Cart (" + totalQty + ")";
    }
}


const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});


window.addEventListener("storage", function () {
    updateCartCount();
});

updateCartCount();