const CART_KEY = "shopping_cart";

function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || {};
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    let count = 0;
    for (let id in cart) {
        count += cart[id].qty;
    }
    document.getElementById("cart-count").textContent = count;
}

function addToCart(id, name, price, image) {
    id = id.toString();
    const cart = getCart();

    if (cart[id]) {
        cart[id].qty++;
    } else {
        cart[id] = { name, price, image, qty: 1 };
    }

    saveCart(cart);
    alert("Added to cart!");
}

updateCartCount();
