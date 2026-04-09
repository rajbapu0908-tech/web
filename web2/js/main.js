// Helper to fix paths depending on whether we are in root or /pages/
const getBasePath = () => window.location.pathname.includes('/pages/') ? '../' : './';

async function loadProducts() {
    try {
        // First, check if Admin made any edits saved to local storage
        const storedProducts = localStorage.getItem('productsData');

        if (storedProducts) {
            window.productsData = JSON.parse(storedProducts);
        } else {
            // Fetch fresh from JSON if no local edits exist
            const response = await fetch(getBasePath() + 'data/products.json');
            const products = await response.json();
            window.productsData = products;
            localStorage.setItem('productsData', JSON.stringify(products));
        }

        // Populate featured on index
        if (document.getElementById('featuredProducts')) {
            displayFeaturedProducts(window.productsData.slice(0, 6));
        }
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

function displayFeaturedProducts(products) {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    container.innerHTML = products.map(product => `
        <div class="product-card" onclick="viewProduct(${product.id})">
            <img src="${product.image}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">$${product.pricePerDay}/day</div>
            </div>
        </div>
    `).join('');
}

function viewProduct(id) {
    sessionStorage.setItem('productId', id);
    window.location.href = getBasePath() + 'pages/product-detail.html';
}

// Mobile menu toggle
document.querySelector('.hamburger')?.addEventListener('click', function () {
    document.querySelector('.nav-menu').classList.toggle('active');
});

// Run Initialization
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    if (typeof updateAuthUI === "function") {
        updateAuthUI();
    }
});