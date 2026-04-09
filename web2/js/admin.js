function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

async function loadAdminProducts() {
    await loadProducts();
    displayAdminProducts();
}

function displayAdminProducts() {
    const container = document.getElementById('productsList');
    container.innerHTML = window.productsData.map(product => `
        <div class="admin-product" style="align-items: center; background: white;">
            <img src="${product.image}" alt="${product.name}">
            <div style="flex-grow: 1;">
                <h4 style="margin-bottom: 5px;">${product.name}</h4>
                <p style="color: #ff6b35; font-weight: bold;">$${product.pricePerDay}/day</p>
                <p style="font-size: 0.8rem; color: ${product.available ? 'green' : 'red'};">${product.available ? 'Available' : 'Unavailable'}</p>
            </div>
            <div class="admin-actions">
                <button onclick="deleteProduct(${product.id})" class="delete-btn">Delete</button>
            </div>
        </div>
    `).join('');
}

document.getElementById('addProductForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const newProduct = {
        id: Date.now(),
        name: document.getElementById('productName').value,
        pricePerDay: parseFloat(document.getElementById('productPrice').value),
        category: document.getElementById('productCategory').value,
        image: document.getElementById('productImage').value,
        available: document.getElementById('productAvailable').value === 'true',
        rating: 5.0
    };

    window.productsData.push(newProduct);
    localStorage.setItem('productsData', JSON.stringify(window.productsData));
    displayAdminProducts();
    this.reset();
    alert('Product added successfully!');
});

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        window.productsData = window.productsData.filter(p => p.id !== id);
        localStorage.setItem('productsData', JSON.stringify(window.productsData));
        displayAdminProducts();
    }
}

document.addEventListener('DOMContentLoaded', loadAdminProducts);