document.addEventListener('DOMContentLoaded', function () {
    const productId = parseInt(sessionStorage.getItem('productId'));
    const product = window.productsData?.find(p => p.id === productId);

    if (!product) {
        window.location.href = '../pages/products.html';
        return;
    }

    // Populate product details
    document.getElementById('productName').textContent = product.name;
    document.getElementById('mainImage').src = product.image;
    document.getElementById('productPrice').textContent = `$${product.pricePerDay}/day`;
    document.getElementById('productRating').innerHTML = `
        ${'★'.repeat(Math.floor(product.rating))} 
        <span>(${product.rating}/5)</span>
    `;

    const availabilityIcon = product.available ? 'fa-check-circle available' : 'fa-times-circle unavailable';
    document.getElementById('availabilityStatus').innerHTML = `
        <i class="fas ${availabilityIcon}"></i>
        ${product.available ? 'Available Now' : 'Currently Unavailable'}
    `;

    document.getElementById('productFeatures').innerHTML = `
        <li><i class="fas fa-weight-hanging"></i> High-quality stainless steel</li>
        <li><i class="fas fa-shield-alt"></i> Dishwasher safe</li>
        <li><i class="fas fa-shipping-fast"></i> Free delivery & pickup</li>
        <li><i class="fas fa-sync-alt"></i> 24-hour turnaround</li>
    `;

    document.getElementById('productDescription').textContent = `
        Premium ${product.name} perfect for all your cooking needs. Built to last with professional-grade materials.
        Ideal for home chefs, event catering, and recipe testing. Rent today and elevate your cooking experience!
    `;

    // Date picker functionality
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    const rentalDays = document.getElementById('rentalDays');
    const totalPrice = document.getElementById('totalPrice');
    const rentButton = document.getElementById('rentButton');

    startDateInput.valueAsDate = new Date();
    endDateInput.valueAsDate = new Date(Date.now() + 24 * 60 * 60 * 1000);

    function updateRentalInfo() {
        const start = new Date(startDateInput.value);
        const end = new Date(endDateInput.value);
        const days = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));

        rentalDays.textContent = `${days} day${days > 1 ? 's' : ''}`;
        totalPrice.innerHTML = `<strong>$${product.pricePerDay * days.toFixed(2)}</strong> total`;
    }

    startDateInput.addEventListener('change', updateRentalInfo);
    endDateInput.addEventListener('change', updateRentalInfo);
    updateRentalInfo();

    // Rent button
    rentButton.addEventListener('click', () => {
        if (product.available) {
            addToCart(product.id, startDateInput.value, endDateInput.value);
            window.location.href = 'cart.html';
        }
    });
});