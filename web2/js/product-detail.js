document.addEventListener('DOMContentLoaded', async () => {
    await loadProducts(); // Ensure data is loaded

    const productId = sessionStorage.getItem('productId');
    if (!productId) {
        window.location.href = 'products.html';
        return;
    }

    const product = window.productsData.find(p => p.id === parseInt(productId));
    if (!product) {
        document.querySelector('.product-detail-grid').innerHTML = '<h2>Product not found.</h2>';
        return;
    }

    // Populate DOM
    document.getElementById('mainImage').src = product.image;
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productPrice').textContent = `$${product.pricePerDay} / day`;

    const statusEl = document.getElementById('availabilityStatus');
    statusEl.innerHTML = `<i class="fas fa-circle ${product.available ? 'available' : 'unavailable'}"></i> ${product.available ? 'In Stock and Ready to Rent' : 'Currently Unavailable'}`;
    statusEl.style.color = product.available ? '#28a745' : '#dc3545';

    // Date Logic
    const startInput = document.getElementById('startDate');
    const endInput = document.getElementById('endDate');
    const daysDisplay = document.getElementById('rentalDays');
    const rentBtn = document.getElementById('rentButton');

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    startInput.min = today;
    endInput.min = today;

    function updateDays() {
        if (startInput.value && endInput.value) {
            const days = calculateRentalDays(startInput.value, endInput.value);
            daysDisplay.textContent = days;
        }
    }

    startInput.addEventListener('change', () => {
        endInput.min = startInput.value;
        updateDays();
    });

    endInput.addEventListener('change', updateDays);

    if (!product.available) {
        rentBtn.disabled = true;
        rentBtn.style.background = '#ccc';
        rentBtn.textContent = 'Unavailable';
    } else {
        rentBtn.addEventListener('click', () => {
            if (!startInput.value || !endInput.value) {
                alert("Please select a start and end date for your rental.");
                return;
            }
            addToCart(product.id, startInput.value, endInput.value);
        });
    }
});