const CART_KEY = "shopping_cart";

function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || {};
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function displayCart() {
    const cart = getCart();
    const container = document.getElementById("cart-items");
    const totalEl = document.getElementById("grand-total");

    container.innerHTML = "";
    let total = 0;

    if (Object.keys(cart).length === 0) {
        container.innerHTML = "<h3>Your cart is empty</h3>";
        totalEl.textContent = "";
        return;
    }

    for (let id in cart) {
        const item = cart[id];
        const itemTotal = item.price * item.qty;
        total += itemTotal;

        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
            <img src="${item.image}">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <div class="qty">
                <button onclick="changeQty('${id}',-1)">➖</button>
                <span>${item.qty}</span>
                <button onclick="changeQty('${id}',1)">➕</button>
            </div>
            <p><b>Total: ₹${itemTotal}</b></p>
            <button onclick="removeItem('${id}')">❌ Remove</button>
        `;
        container.appendChild(div);
    }

    totalEl.textContent = "Grand Total: ₹" + total;
}

function changeQty(id, change) {
    const cart = getCart();
    cart[id].qty += change;

    if (cart[id].qty <= 0) delete cart[id];

    saveCart(cart);
    displayCart();
}

function removeItem(id) {
    const cart = getCart();
    delete cart[id];
    saveCart(cart);
    displayCart();
}

function clearCart() {
    localStorage.removeItem(CART_KEY);
    displayCart();
}
