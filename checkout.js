// 1. Kuhanin ang data mula sa localStorage
const cart = JSON.parse(localStorage.getItem('myCart')) || [];
const displayCart = document.getElementById('display-cart');
const orderSummary = document.getElementById('order-summary');
const totalEl = document.getElementById('total-price');
const cartBadge = document.getElementById('cart-count-badge');

// 2. I-display ang items sa page
if (cart.length > 0) {
displayCart.innerHTML = cart.map(item => `
    <div class="cart-row">
        <div class="cart-item-name">
            ${item.name} (x${item.quantity})
        </div>

        <div class="cart-item-price">
            ₱${(item.price * item.quantity).toLocaleString()}.00
        </div>
    </div>
`).join('');

    // 3. I-calculate ang total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalEl.innerText = "Total: ₱" + total.toLocaleString() + ".00";

    // 4. I-format ang items para sa email (mas madaling basahin sa email)
    // Nilagyan natin ng "\n" para bawat item ay nasa bagong linya
    const itemsList = cart.map(item => 
        `${item.name} | Qty: ${item.quantity} | Subtotal: ₱${item.price * item.quantity}`
    ).join('\n');

    orderSummary.value = `ORDER SUMMARY:\n${itemsList}\n\n${totalEl.innerText}`;

    // 5. I-update ang cart count badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartBadge) {
        cartBadge.innerText = totalItems;
    }
} else {
    displayCart.innerHTML = "<p>Your cart is empty.</p>";
    totalEl.innerText = "Total: ₱0.00";
}