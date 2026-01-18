
const bottomItems = document.querySelectorAll(".bottom-item");

bottomItems.forEach(item => {
    item.addEventListener("click", () => {
        bottomItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");
        const page = item.innerText.trim();

        if (page === "Home") {
            window.location.href = "/html/home.html";
        }
        else if (page === "Wallet") {
            window.location.href = "/html/wallet.html";
        }
        else if (page === "Account") {
            window.location.href = "/html/account.html";
        }
        else if (page === "Cart") {
            window.location.href = "/html/cart.html";
        }
    });
});

const searchInput = document.getElementById("search");
const products = document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    products.forEach(card => {
        const title = card.querySelector("h3").innerText.toLowerCase();
        card.style.display = title.includes(value) ? "block" : "none";
    });
});
const addToCartBtns = document.querySelectorAll(".product-card button");

addToCartBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const productName = btn.parentElement.querySelector("h3").innerText;
        alert(productName + " added to cart 🛒");
    });
});