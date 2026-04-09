let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = count;
    }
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
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', updateCartCount);