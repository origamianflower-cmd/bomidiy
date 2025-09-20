// StationeryHub - Modern E-commerce Website JavaScript

// Global variables
let currentSlide = 1;
let slideInterval;
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let compareList = JSON.parse(localStorage.getItem('compareList')) || [];
let isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

// Product data (in a real app, this would come from an API)
const products = [
    {
        id: 1,
        name: "Premium Fountain Pen Set",
        category: "pens",
        price: 89.99,
        originalPrice: 129.99,
        image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Elegant fountain pen set with luxury gift box",
        rating: 4.9,
        reviews: 234,
        badge: "sale",
        colors: ["black", "blue", "silver"],
        inStock: true,
        bestseller: true
    },
    {
        id: 2,
        name: "Moleskine Classic Notebook",
        category: "notebooks",
        price: 24.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Classic hardcover notebook with dotted pages",
        rating: 4.7,
        reviews: 456,
        badge: "bestseller",
        colors: ["black", "red", "green"],
        inStock: true,
        bestseller: true
    },
    {
        id: 3,
        name: "Watercolor Paint Set",
        category: "art",
        price: 49.99,
        originalPrice: 65.99,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Professional watercolor set with 24 colors",
        rating: 4.8,
        reviews: 189,
        badge: "new",
        colors: ["multicolor"],
        inStock: true,
        newArrival: true
    },
    {
        id: 4,
        name: "Desk Organizer Set",
        category: "office",
        price: 34.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Bamboo desk organizer with multiple compartments",
        rating: 4.6,
        reviews: 123,
        badge: null,
        colors: ["natural", "dark"],
        inStock: true,
        trending: true
    },
    {
        id: 5,
        name: "Mechanical Pencil Set",
        category: "pens",
        price: 19.99,
        originalPrice: 29.99,
        image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Professional mechanical pencils with refills",
        rating: 4.5,
        reviews: 89,
        badge: "sale",
        colors: ["black", "silver"],
        inStock: true,
        deals: true
    },
    {
        id: 6,
        name: "Sticky Notes Collection",
        category: "office",
        price: 12.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Colorful sticky notes in various sizes",
        rating: 4.4,
        reviews: 267,
        badge: "bestseller",
        colors: ["multicolor"],
        inStock: true,
        bestseller: true
    },
    {
        id: 7,
        name: "Calligraphy Brush Set",
        category: "art",
        price: 39.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Traditional calligraphy brushes with ink",
        rating: 4.7,
        reviews: 156,
        badge: "new",
        colors: ["natural"],
        inStock: true,
        newArrival: true
    },
    {
        id: 8,
        name: "Bullet Journal Starter Kit",
        category: "notebooks",
        price: 44.99,
        originalPrice: 59.99,
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Complete bullet journal kit with templates",
        rating: 4.8,
        reviews: 345,
        badge: "sale",
        colors: ["beige", "gray"],
        inStock: true,
        trending: true
    }
];

// Search suggestions data
const searchSuggestions = [
    "fountain pen", "notebook", "watercolor", "pencil set", "organizer",
    "sticky notes", "brush set", "bullet journal", "markers", "highlighters",
    "planners", "folders", "staplers", "calculator", "art supplies"
];

// DOM loaded event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize application
function initializeApp() {
    // Hide loading screen
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 2000);

    // Initialize hero slider
    initHeroSlider();

    // Initialize scroll animations
    initScrollAnimations();

    // Initialize search functionality
    initSearch();

    // Initialize product displays
    loadProducts();

    // Initialize cart functionality
    updateCartCount();
    updateWishlistCount();
    updateCompareCount();

    // Initialize event listeners
    initEventListeners();

    // Initialize countdown timer
    initCountdownTimer();

    // Start auto-scroll for hero
    startHeroAutoSlide();

    // Initialize authentication state
    updateAuthUI();

    // Initialize scroll header effect
    initScrollHeader();
}

// Hero Slider Functions
function initHeroSlider() {
    showSlide(currentSlide);
}

function showSlide(n) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    
    if (n > slides.length) currentSlide = 1;
    if (n < 1) currentSlide = slides.length;
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (slides[currentSlide - 1]) {
        slides[currentSlide - 1].classList.add('active');
    }
    if (dots[currentSlide - 1]) {
        dots[currentSlide - 1].classList.add('active');
    }
}

function plusSlides(n) {
    currentSlide += n;
    showSlide(currentSlide);
    resetAutoSlide();
}

function currentSlide(n) {
    currentSlide = n;
    showSlide(currentSlide);
    resetAutoSlide();
}

function startHeroAutoSlide() {
    slideInterval = setInterval(() => {
        currentSlide++;
        showSlide(currentSlide);
    }, 5000);
}

function resetAutoSlide() {
    clearInterval(slideInterval);
    startHeroAutoSlide();
}

// Scroll Animations
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// Header scroll effect
function initScrollHeader() {
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Search Functionality
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        
        if (query.length > 0) {
            const filtered = products.filter(product => 
                product.name.toLowerCase().includes(query) || 
                product.category.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query)
            );
            
            showSearchSuggestions(filtered, searchSuggestions);
        } else {
            searchSuggestions.classList.remove('show');
        }
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
            searchSuggestions.classList.remove('show');
        }
    });
}

function showSearchSuggestions(results, container) {
    if (results.length === 0) {
        container.innerHTML = '<div style="padding: 1rem; text-align: center; color: #666;">No products found</div>';
    } else {
        container.innerHTML = results.slice(0, 5).map(product => `
            <div class="search-suggestion" onclick="viewProduct(${product.id})" style="display: flex; align-items: center; padding: 0.75rem 1rem; cursor: pointer; transition: background 0.3s ease;">
                <img src="${product.image}" alt="${product.name}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px; margin-right: 1rem;">
                <div>
                    <div style="font-weight: 500; font-size: 0.9rem;">${product.name}</div>
                    <div style="color: #667eea; font-weight: 600; font-size: 0.8rem;">$${product.price}</div>
                </div>
            </div>
        `).join('');
    }
    
    container.classList.add('show');
}

// Product Display Functions
function loadProducts() {
    loadBestsellers();
    loadNewArrivals();
    loadDeals();
    loadTrending();
    loadRecommended();
}

function loadBestsellers() {
    const bestsellers = products.filter(p => p.bestseller);
    displayProducts(bestsellers, 'bestsellersGrid');
}

function loadNewArrivals() {
    const newArrivals = products.filter(p => p.newArrival);
    displayCarouselProducts(newArrivals, 'newArrivalsTrack');
}

function loadDeals() {
    const deals = products.filter(p => p.deals || p.originalPrice);
    displayDeals(deals, 'dealsGrid');
}

function loadTrending() {
    const trending = products.filter(p => p.trending);
    displayProducts(trending, 'trendingGrid', 'trending-item');
}

function loadRecommended() {
    const recommended = products.slice(0, 6); // First 6 products as recommended
    displayProducts(recommended, 'recommendedGrid');
}

function displayProducts(products, containerId, itemClass = 'product-card') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = products.map(product => {
        if (itemClass === 'trending-item') {
            return createTrendingItemHTML(product);
        }
        return createProductCardHTML(product);
    }).join('');
}

function displayCarouselProducts(products, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = products.map(product => createProductCardHTML(product)).join('');
}

function displayDeals(products, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = products.map(product => createDealCardHTML(product)).join('');
}

// HTML generation functions
function createProductCardHTML(product) {
    const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
    
    return `
        <div class="product-card animate-on-scroll" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<div class="product-badge ${product.badge}">${product.badge.toUpperCase()}</div>` : ''}
                <div class="product-actions">
                    <button class="action-icon" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="action-icon" onclick="addToCompare(${product.id})" title="Compare">
                        <i class="fas fa-balance-scale"></i>
                    </button>
                    <button class="action-icon" onclick="quickView(${product.id})" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="rating">
                    ${generateStarRating(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <div class="price-section">
                    <span class="current-price">$${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                    ${discount > 0 ? `<span class="discount">${discount}% OFF</span>` : ''}
                </div>
                <button class="btn btn-primary add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i>
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

function createTrendingItemHTML(product) {
    return `
        <div class="trending-item animate-on-scroll" onclick="quickView(${product.id})">
            <div class="trending-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="trending-info">
                <h4>${product.name}</h4>
                <div class="rating">
                    ${generateStarRating(product.rating)}
                </div>
                <div class="price-section">
                    <span class="current-price">$${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                </div>
            </div>
        </div>
    `;
}

function createDealCardHTML(product) {
    const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
    const savings = product.originalPrice ? (product.originalPrice - product.price).toFixed(2) : 0;
    
    return `
        <div class="deal-card animate-on-scroll" onclick="quickView(${product.id})">
            <div class="deal-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy" style="width: 100%; height: 150px; object-fit: cover; border-radius: 8px;">
            </div>
            <h4 style="margin: 1rem 0 0.5rem; color: white;">${product.name}</h4>
            <div class="deal-price" style="margin-bottom: 1rem;">
                <span style="font-size: 1.5rem; font-weight: 700;">$${product.price}</span>
                ${product.originalPrice ? `<span style="text-decoration: line-through; opacity: 0.7; margin-left: 0.5rem;">$${product.originalPrice}</span>` : ''}
            </div>
            ${discount > 0 ? `
                <div style="background: rgba(255, 255, 255, 0.2); padding: 0.5rem 1rem; border-radius: 20px; margin-bottom: 1rem;">
                    Save $${savings} (${discount}% OFF)
                </div>
            ` : ''}
            <button class="btn btn-white" onclick="event.stopPropagation(); addToCart(${product.id})" style="width: 100%;">
                Grab Deal
            </button>
        </div>
    `;
}

function generateStarRating(rating) {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars.push('<i class="fas fa-star"></i>');
    }
    
    if (hasHalfStar) {
        stars.push('<i class="fas fa-star-half-alt"></i>');
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars.push('<i class="far fa-star"></i>');
    }
    
    return stars.join('');
}

// Product interaction functions
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Populate quick view modal
    document.getElementById('quickViewImage').src = product.image;
    document.getElementById('quickViewTitle').textContent = product.name;
    document.getElementById('quickViewRating').innerHTML = generateStarRating(product.rating) + ` <span>(${product.reviews})</span>`;
    document.getElementById('quickViewDescription').textContent = product.description;
    
    // Price section
    const priceSection = document.getElementById('quickViewPrice');
    const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
    priceSection.innerHTML = `
        <span class="current-price">$${product.price}</span>
        ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
        ${discount > 0 ? `<span class="discount">${discount}% OFF</span>` : ''}
    `;
    
    // Color options
    const colorOptions = document.getElementById('colorOptions');
    colorOptions.innerHTML = product.colors.map(color => `
        <div class="color-option" style="background-color: ${getColorHex(color)}" onclick="selectColor('${color}')"></div>
    `).join('');
    
    // Store current product for quick actions
    window.currentQuickViewProduct = product;
    
    // Show modal
    showModal('quickViewModal');
}

function getColorHex(colorName) {
    const colors = {
        'black': '#000000',
        'blue': '#0066cc',
        'silver': '#c0c0c0',
        'red': '#cc0000',
        'green': '#00cc00',
        'natural': '#d4b896',
        'dark': '#4a4a4a',
        'multicolor': 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4)',
        'beige': '#f5f5dc',
        'gray': '#808080'
    };
    return colors[colorName] || '#cccccc';
}

function selectColor(color) {
    document.querySelectorAll('.color-option').forEach(option => {
        option.classList.remove('active');
    });
    event.target.classList.add('active');
}

function changeQuantity(delta) {
    const quantityInput = document.getElementById('quantity');
    let currentQuantity = parseInt(quantityInput.value);
    const newQuantity = Math.max(1, currentQuantity + delta);
    quantityInput.value = newQuantity;
}

// Cart functions
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity,
            addedAt: new Date().toISOString()
        });
    }
    
    updateCartCount();
    saveCart();
    showNotification('Product added to cart!', 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    updateCartDisplay();
    saveCart();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            updateCartCount();
            updateCartDisplay();
            saveCart();
        }
    }
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const badge = document.getElementById('cartCount');
    if (badge) {
        badge.textContent = count;
        badge.classList.toggle('show', count > 0);
    }
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div style="text-align: center; padding: 2rem; color: #666;">Your cart is empty</div>';
        cartSubtotal.textContent = '$0.00';
        cartTotal.textContent = '$0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">$${item.price}</div>
                <div class="cart-item-quantity">
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
            </div>
            <button onclick="removeFromCart(${item.id})" style="background: none; border: none; color: #ff4757; cursor: pointer;">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    cartTotal.textContent = `$${subtotal.toFixed(2)}`;
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    if (cartSidebar.classList.contains('open')) {
        cartSidebar.classList.remove('open');
        overlay.classList.remove('show');
    } else {
        updateCartDisplay();
        cartSidebar.classList.add('open');
        overlay.classList.add('show');
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Wishlist functions
function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    if (wishlist.find(item => item.id === productId)) {
        showNotification('Product is already in wishlist!', 'warning');
        return;
    }
    
    wishlist.push(product);
    updateWishlistCount();
    saveWishlist();
    showNotification('Product added to wishlist!', 'success');
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    updateWishlistCount();
    saveWishlist();
}

function updateWishlistCount() {
    const badge = document.getElementById('wishlistCount');
    if (badge) {
        badge.textContent = wishlist.length;
        badge.classList.toggle('show', wishlist.length > 0);
    }
}

function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Compare functions
function addToCompare(productId) {
    if (compareList.length >= 4) {
        showNotification('You can compare maximum 4 products!', 'warning');
        return;
    }
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    if (compareList.find(item => item.id === productId)) {
        showNotification('Product is already in comparison!', 'warning');
        return;
    }
    
    compareList.push(product);
    updateCompareCount();
    saveCompareList();
    showNotification('Product added to comparison!', 'success');
}

function removeFromCompare(productId) {
    compareList = compareList.filter(item => item.id !== productId);
    updateCompareCount();
    saveCompareList();
}

function updateCompareCount() {
    const badge = document.getElementById('compareCount');
    if (badge) {
        badge.textContent = compareList.length;
        badge.classList.toggle('show', compareList.length > 0);
    }
}

function saveCompareList() {
    localStorage.setItem('compareList', JSON.stringify(compareList));
}

// Filter functions
function filterProducts(category) {
    const filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);
    displayProducts(filteredProducts, 'bestsellersGrid');
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        }
    });
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#2ed573' : type === 'warning' ? '#ffa502' : '#667eea'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(300px);
        transition: transform 0.3s ease;
        font-weight: 500;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(300px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Modal functions
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    const overlay = document.getElementById('overlay');
    
    if (modal) {
        modal.classList.add('show');
        overlay.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    const overlay = document.getElementById('overlay');
    
    if (modal) {
        modal.classList.remove('show');
        overlay.classList.remove('show');
        document.body.style.overflow = '';
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('show');
    });
    document.getElementById('overlay').classList.remove('show');
    document.body.style.overflow = '';
}

// Countdown timer
function initCountdownTimer() {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7); // 7 days from now
    
    function updateTimer() {
        const now = new Date().getTime();
        const distance = endDate.getTime() - now;
        
        if (distance < 0) {
            // Timer expired
            document.getElementById('dealCountdown').innerHTML = '<div style="text-align: center; color: white;">Deal Expired!</div>';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    }
    
    updateTimer();
    setInterval(updateTimer, 1000);
}

// Event listeners
function initEventListeners() {
    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
        });
    }
    
    // Cart button
    document.getElementById('cartBtn').addEventListener('click', toggleCart);
    
    // User button
    document.getElementById('userBtn').addEventListener('click', () => {
        if (isAuthenticated) {
            // Show user menu
            showUserMenu();
        } else {
            showModal('authModal');
        }
    });
    
    // Auth tabs
    document.querySelectorAll('.auth-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            switchAuthTab(btn.dataset.tab);
        });
    });
    
    // Blog tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            switchTab(btn.dataset.tab);
        });
    });
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            filterProducts(btn.dataset.filter);
        });
    });
    
    // Newsletter subscription
    document.addEventListener('keypress', (e) => {
        if (e.target.id === 'newsletterEmail' && e.key === 'Enter') {
            subscribeNewsletter();
        }
    });
    
    // Carousel navigation
    initCarouselNavigation();
}

function switchAuthTab(tab) {
    // Remove active class from all tabs and forms
    document.querySelectorAll('.auth-tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    
    // Add active class to selected tab and form
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    document.getElementById(`${tab}Form`).classList.add('active');
}

function switchTab(tab) {
    // Remove active class from all tabs and panes
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
    
    // Add active class to selected tab and pane
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    document.getElementById(`${tab}-tab`).classList.add('active');
    
    // Load content based on tab
    loadTabContent(tab);
}

function loadTabContent(tab) {
    switch(tab) {
        case 'gallery':
            loadGalleryContent();
            break;
        case 'videos':
            loadVideoContent();
            break;
        case 'submit':
            // Form is already loaded
            break;
        default:
            // Blog tab is default loaded
            break;
    }
}

function loadGalleryContent() {
    const container = document.getElementById('gallery-tab').querySelector('.gallery-grid');
    if (!container) return;
    
    // Sample gallery images
    const galleryImages = [
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    ];
    
    container.innerHTML = galleryImages.map(img => `
        <div class="gallery-item">
            <img src="${img}" alt="Community artwork" loading="lazy">
            <div class="gallery-overlay">
                <i class="fas fa-expand"></i>
            </div>
        </div>
    `).join('');
}

function loadVideoContent() {
    const container = document.getElementById('videos-tab').querySelector('.videos-grid');
    if (!container) {
        const videosTab = document.getElementById('videos-tab');
        videosTab.innerHTML = '<div class="videos-grid"></div>';
    }
    
    const videosGrid = document.getElementById('videos-tab').querySelector('.videos-grid');
    
    // Sample video content
    const videos = [
        { title: "Calligraphy Basics", thumbnail: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", duration: "15:30" },
        { title: "Bullet Journal Setup", thumbnail: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", duration: "12:45" },
        { title: "Watercolor Techniques", thumbnail: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", duration: "18:20" }
    ];
    
    videosGrid.innerHTML = videos.map(video => `
        <div class="video-item">
            <div class="video-thumbnail">
                <img src="${video.thumbnail}" alt="${video.title}" loading="lazy">
                <div class="play-button">
                    <i class="fas fa-play"></i>
                </div>
                <div class="video-duration">${video.duration}</div>
            </div>
            <div class="video-info">
                <h4>${video.title}</h4>
            </div>
        </div>
    `).join('');
}

// Carousel navigation
function initCarouselNavigation() {
    const newArrivalsPrev = document.getElementById('newArrivalsPrev');
    const newArrivalsNext = document.getElementById('newArrivalsNext');
    const newArrivalsTrack = document.getElementById('newArrivalsTrack');
    
    if (newArrivalsPrev && newArrivalsNext && newArrivalsTrack) {
        let currentPosition = 0;
        const cardWidth = 300; // Approximate card width + gap
        
        newArrivalsNext.addEventListener('click', () => {
            const maxScroll = newArrivalsTrack.scrollWidth - newArrivalsTrack.clientWidth;
            if (currentPosition < maxScroll) {
                currentPosition += cardWidth;
                newArrivalsTrack.style.transform = `translateX(-${currentPosition}px)`;
            }
        });
        
        newArrivalsPrev.addEventListener('click', () => {
            if (currentPosition > 0) {
                currentPosition -= cardWidth;
                newArrivalsTrack.style.transform = `translateX(-${currentPosition}px)`;
            }
        });
    }
}

// Chatbot functions
function toggleChatbot() {
    const chatbot = document.getElementById('chatbot');
    const chatbotToggle = document.getElementById('chatbotToggle');
    
    if (chatbot.classList.contains('open')) {
        chatbot.classList.remove('open');
        chatbotToggle.querySelector('.notification-badge').style.display = 'none';
    } else {
        chatbot.classList.add('open');
    }
}

function sendMessage() {
    const input = document.getElementById('chatbotInput');
    const messagesContainer = document.getElementById('chatbotMessages');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    const userMessage = document.createElement('div');
    userMessage.className = 'message user-message';
    userMessage.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-user"></i>
        </div>
        <div class="message-content">
            <p>${message}</p>
            <span class="message-time">Just now</span>
        </div>
    `;
    
    messagesContainer.appendChild(userMessage);
    
    // Clear input
    input.value = '';
    
    // Simulate bot response
    setTimeout(() => {
        const botResponse = getBotResponse(message);
        const botMessage = document.createElement('div');
        botMessage.className = 'message bot-message';
        botMessage.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>${botResponse}</p>
                <span class="message-time">Just now</span>
            </div>
        `;
        
        messagesContainer.appendChild(botMessage);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getBotResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    if (message.includes('hello') || message.includes('hi')) {
        return "Hello! How can I help you find the perfect stationery items today?";
    } else if (message.includes('pen') || message.includes('write')) {
        return "We have an amazing collection of pens! From fountain pens to gel pens, what type are you looking for?";
    } else if (message.includes('notebook') || message.includes('journal')) {
        return "Our notebooks are perfect for any purpose! Are you interested in bullet journals, lined notebooks, or something specific?";
    } else if (message.includes('price') || message.includes('cost')) {
        return "Our products range from budget-friendly options to premium items. What's your budget range?";
    } else if (message.includes('shipping') || message.includes('delivery')) {
        return "We offer free shipping on orders over $50! Standard delivery takes 3-5 business days.";
    } else if (message.includes('return') || message.includes('refund')) {
        return "We have a 30-day return policy for unused items. Would you like more details about our return process?";
    } else {
        return "That's a great question! Let me help you with that. You can also browse our products or contact our support team for more specific assistance.";
    }
}

// Newsletter subscription
function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        showNotification('Please enter your email address', 'warning');
        return;
    }
    
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'warning');
        return;
    }
    
    // Simulate newsletter subscription
    showNotification('Successfully subscribed to newsletter!', 'success');
    document.getElementById('newsletterEmail').value = '';
}

// Authentication functions
function updateAuthUI() {
    const userBtn = document.getElementById('userBtn');
    if (isAuthenticated) {
        userBtn.innerHTML = '<i class="fas fa-user-circle"></i>';
        userBtn.title = 'My Account';
    } else {
        userBtn.innerHTML = '<i class="fas fa-user"></i>';
        userBtn.title = 'Login / Register';
    }
}

function showUserMenu() {
    // Create user menu dropdown (simplified)
    showNotification('Welcome back! User dashboard coming soon.', 'info');
}

// Video player functions
function playVideo(videoId) {
    // In a real app, this would open a video player
    showNotification('Video player would open here in a real implementation', 'info');
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'warning');
        return;
    }
    
    if (!isAuthenticated) {
        closeModal('cartSidebar');
        showModal('authModal');
        showNotification('Please login to proceed with checkout', 'info');
        return;
    }
    
    // Simulate checkout process
    showNotification('Redirecting to checkout...', 'info');
    
    setTimeout(() => {
        showNotification('Checkout completed successfully!', 'success');
        cart = [];
        updateCartCount();
        updateCartDisplay();
        saveCart();
        toggleCart();
    }, 2000);
}

// Upload form handling
document.addEventListener('DOMContentLoaded', function() {
    const uploadForm = document.getElementById('uploadForm');
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');
    
    if (uploadArea && fileInput) {
        // Drag and drop functionality
        uploadArea.addEventListener('click', () => fileInput.click());
        
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#667eea';
            uploadArea.style.backgroundColor = 'rgba(102, 126, 234, 0.05)';
        });
        
        uploadArea.addEventListener('dragleave', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#e0e0e0';
            uploadArea.style.backgroundColor = '';
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#e0e0e0';
            uploadArea.style.backgroundColor = '';
            
            const files = e.dataTransfer.files;
            handleFileSelection(files);
        });
        
        fileInput.addEventListener('change', (e) => {
            handleFileSelection(e.target.files);
        });
    }
    
    if (uploadForm) {
        uploadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            submitCommunityPost();
        });
    }
});

function handleFileSelection(files) {
    const uploadArea = document.getElementById('uploadArea');
    
    if (files.length > 0) {
        const fileNames = Array.from(files).map(file => file.name).join(', ');
        uploadArea.innerHTML = `
            <i class="fas fa-check-circle" style="color: #2ed573;"></i>
            <p>Files selected: ${fileNames}</p>
            <p style="font-size: 0.8rem; color: #666;">Click to change selection</p>
        `;
    }
}

function submitCommunityPost() {
    const title = document.getElementById('uploadTitle').value;
    const description = document.getElementById('uploadDescription').value;
    const category = document.getElementById('uploadCategory').value;
    const files = document.getElementById('fileInput').files;
    
    if (!title || !description) {
        showNotification('Please fill in all required fields', 'warning');
        return;
    }
    
    // Simulate form submission
    showNotification('Uploading your post...', 'info');
    
    setTimeout(() => {
        showNotification('Post shared with community successfully!', 'success');
        // Reset form
        document.getElementById('uploadForm').reset();
        document.getElementById('uploadArea').innerHTML = `
            <i class="fas fa-cloud-upload-alt"></i>
            <p>Drag & drop images/videos here or click to browse</p>
        `;
    }, 2000);
}

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}