let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    if (cartCount) cartCount.textContent = count;
}

function addToCart(productId, startDate, endDate) {
    const product = window.productsData.find(p => p.id === productId);
    if (!product || !product.available) return;

    const existingItem = cart.find(item => item.id === productId);
    const days = calculateRentalDays(startDate, endDate);

    if (existingItem) {
        existingItem.quantity += 1;
        existingItem.days = days;
        existingItem.total = existingItem.quantity * product.pricePerDay * days;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            pricePerDay: product.pricePerDay,
            image: product.image,
            quantity: 1,
            days: days,
            total: product.pricePerDay * days
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('Added to cart!');
}

function displayCart() {
    const cartItems = document.getElementById('cartItems');
    if (!cartItems) return;

    const totalItemsEl = document.getElementById('totalItems');
    const totalDaysEl = document.getElementById('totalDays');
    const grandTotalEl = document.getElementById('grandTotal');

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart" style="font-size: 4rem; color: #ddd; margin-bottom: 20px;"></i>
                <h3>Your cart is empty</h3>
                <p>Add some cookware to get started!</p>
                <a href="../pages/products.html" class="btn btn-primary" style="margin-top: 15px;">Browse Products</a>
            </div>
        `;
        totalItemsEl.textContent = '0';
        totalDaysEl.textContent = '0';
        grandTotalEl.textContent = '$0.00';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>$${item.pricePerDay}/day × ${item.days} days</p>
            </div>
            <div class="cart-item-quantity">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span style="margin: 0 10px;">${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <div class="cart-item-total" style="font-weight: bold;">$${item.total.toFixed(2)}</div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    totalItemsEl.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    totalDaysEl.textContent = cart.reduce((sum, item) => sum + (item.quantity * item.days), 0);
    grandTotalEl.textContent = `$${cart.reduce((sum, item) => sum + item.total, 0).toFixed(2)}`;
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, item.quantity + change);
        item.total = item.quantity * item.pricePerDay * item.days;
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
        updateCartCount();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

function calculateRentalDays(startDate, endDate) {
    if (!startDate || !endDate) return 1;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    return Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

document.addEventListener('DOMContentLoaded', updateCartCount);