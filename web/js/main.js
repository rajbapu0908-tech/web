// Load products data
async function loadProducts() {
    try {
        // In a real app, this would fetch from backend API
        const response = await fetch('data/products.json');
        const products = await response.json();
        displayFeaturedProducts(products.slice(0, 6));
        window.productsData = products; // Store globally for other pages
    } catch (error) {
        console.error('Error loading products:', error);
        // Fallback products
        window.productsData = [
            {
                id: 1,
                name: "Premium Pressure Cooker",
                pricePerDay: 5.99,
                category: "Cookers",
                image: "https://images.unsplash.com/photo-1592914455687-cd85bc4e6ab7?w=400",
                available: true,
                rating: 4.8
            },
            {
                id: 2,
                name: "Non-Stick Frying Pan Set",
                pricePerDay: 3.99,
                category: "Pans",
                image: "https://images.unsplash.com/photo-1567306226418-fb7e205e7e06?w=400",
                available: true,
                rating: 4.7
            },
            // More fallback products...
            {
                id: 3,
                name: "Professional Stand Mixer",
                pricePerDay: 12.99,
                category: "Mixers",
                image: "https://images.unsplash.com/photo-1582359646-dd955e0a8f9e?w=400",
                available: true,
                rating: 4.9
            },
            {
                id: 4,
                name: "Cast Iron Dutch Oven",
                pricePerDay: 4.99,
                category: "Pots",
                image: "https://images.unsplash.com/photo-1583560204350-18e9b7e18d02?w=400",
                available: false,
                rating: 4.6
            }
        ];
        displayFeaturedProducts(window.productsData.slice(0, 4));
    }
}

function displayFeaturedProducts(products) {
    const container = document.getElementById('featuredProducts');
    container.innerHTML = products.map(product => `
        <div class="product-card" onclick="viewProduct(${product.id})">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">$${product.pricePerDay}/day</div>
                <div class="product-availability">
                    <i class="fas fa-circle ${product.available ? 'available' : 'unavailable'}"></i>
                    <span>${product.available ? 'Available' : 'Unavailable'}</span>
                </div>
                <div class="product-rating">
                    <i class="fas fa-star"></i>
                    <span>${product.rating}</span>
                </div>
                <button class="rent-btn" ${!product.available ? 'disabled' : ''}>
                    ${product.available ? 'Rent Now' : 'Unavailable'}
                </button>
            </div>
        </div>
    `).join('');
}

// Search functionality
document.getElementById('searchInput')?.addEventListener('input', function (e) {
    const query = e.target.value.toLowerCase();
    const products = window.productsData || [];
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );
    if (document.querySelector('.products-grid')) {
        displayProducts(filtered);
    }
});

// Mobile menu toggle
document.querySelector('.hamburger')?.addEventListener('click', function () {
    document.querySelector('.nav-menu').classList.toggle('active');
});

// Smooth scrolling for navbar links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

function viewProduct(id) {
    sessionStorage.setItem('productId', id);
    window.location.href = 'pages/product-detail.html';
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255,255,255,0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#fff';
        navbar.style.backdropFilter = 'none';
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', loadProducts);