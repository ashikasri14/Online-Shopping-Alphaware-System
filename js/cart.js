const cartBody = document.getElementById("cartItems");
const grandTotalEl = document.getElementById("grandTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
    cartBody.innerHTML = "";
    let grandTotal = 0;

   
    if (cart.length === 0) {
        cartBody.innerHTML = `
            <tr>
                <td colspan="5" style="padding:20px;">
                    Your cart is empty 🛒<br>
                    Add products to see them here
                </td>
            </tr>
        `;
        grandTotalEl.textContent = "0";
        return;
    }

    cart.forEach((item, index) => {
        const total = item.price * item.quantity;
        grandTotal += total;

        cartBody.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.price}</td>
                <td>
                    <input type="number" min="1" value="${item.quantity}"
                    onchange="updateQty(${index}, this.value)">
                </td>
                <td>${total}</td>
                <td>
                    <button class="remove-btn" onclick="removeItem(${index})">
                        Remove
                    </button>
                </td>
            </tr>
        `;
    });

    grandTotalEl.textContent = grandTotal;
}

function updateQty(index, qty) {
    cart[index].quantity = parseInt(qty);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Order placed successfully ✅");
        localStorage.removeItem("cart");
        cart = [];
        renderCart();
    }
});

renderCart();
