// Google Sheets Integration for Bomi.diy
// Configuration
const SPREADSHEET_ID = '1rT7LHCyIcnXhcJUksmhOoJ36aqLRORYu9V7HLmBPGAg';
const API_KEY = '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'; // You'll need to create an API key
const SHEET_NAME = 'Bomi';
const CLIENT_ID = '1091833725081-bf51pq1kphpi3g13jo3tvd9kb8jbrhft.apps.googleusercontent.com';

// DOM Elements
const productsGrid = document.querySelector('.products-grid');
const bestsellersGrid = document.querySelector('#bestsellers .products-grid') || document.querySelector('.products-grid');
const newArrivalsGrid = document.querySelector('#new-arrivals .products-grid') || document.querySelector('.products-grid');

// Initialize the Google Sheets integration
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on a page that needs product data
    if (productsGrid || bestsellersGrid || newArrivalsGrid) {
        initializeGoogleSheets();
    }
});

// Initialize Google Sheets API
function initializeGoogleSheets() {
    gapi.load('client', initClient);
}

// Initialize the API client with API key
async function initClient() {
    try {
        await gapi.client.init({
            apiKey: API_KEY,
            discoveryDocs: ['https://sheets.googleapis.com/$discovery/rest?version=v4'],
        });
        
        console.log('Google Sheets API initialized successfully');
        
        // Fetch and display products
        fetchProducts();
    } catch (error) {
        console.error('Error initializing Google Sheets API:', error);
        // Fallback to fetch API if gapi fails
        fetchProductsWithFetchAPI();
    }
}

// Fetch products from Google Sheets using gapi
async function fetchProducts() {
    try {
        const range = `${SHEET_NAME}!A:Z`;
        const response = await gapi.client.sheets.spreadsheets.values.get({
            spreadsheetId: SPREADSHEET_ID,
            range: range,
        });
        
        const data = response.result.values;
        if (data && data.length > 0) {
            processProductData(data);
        } else {
            console.log('No data found in the spreadsheet');
        }
    } catch (error) {
        console.error('Error fetching data from Google Sheets with gapi:', error);
        // Fallback to fetch API
        fetchProductsWithFetchAPI();
    }
}

// Alternative method using Fetch API
async function fetchProductsWithFetchAPI() {
    try {
        const range = `${SHEET_NAME}!A:Z`;
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${range}?key=${API_KEY}`;
        
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.values && data.values.length > 0) {
            processProductData(data.values);
        } else {
            console.log('No data found in the spreadsheet');
            // Show sample data if no data is found
            showSampleData();
        }
    } catch (error) {
        console.error('Error fetching data from Google Sheets with fetch:', error);
        // Show sample data as fallback
        showSampleData();
    }
}

// Process the product data from the spreadsheet
function processProductData(data) {
    // Extract headers (first row)
    const headers = data[0];
    
    // Convert rows to objects
    const products = data.slice(1).map(row => {
        const product = {};
        headers.forEach((header, index) => {
            // Clean up header names and handle empty values
            const cleanHeader = header.toLowerCase().replace(/\s+/g, '_').trim();
            product[cleanHeader] = row[index] || '';
        });
        return product;
    });
    
    // Filter and display products based on category
    displayProducts(products);
}

// Display products in the appropriate sections
function displayProducts(products) {
    // Filter products by category
    const bestsellers = products.filter(product => 
        product.category && product.category.toLowerCase().includes('bestseller'));
    const newArrivals = products.filter(product => 
        product.category && product.category.toLowerCase().includes('new'));
    const regularProducts = products.filter(product => 
        !product.category || 
        (!product.category.toLowerCase().includes('bestseller') && 
         !product.category.toLowerCase().includes('new')));
    
    // Display products in their respective sections
    if (bestsellersGrid && bestsellers.length > 0) {
        renderProducts(bestsellers, bestsellersGrid);
    }
    
    if (newArrivalsGrid && newArrivals.length > 0) {
        renderProducts(newArrivals, newArrivalsGrid);
    }
    
    if (productsGrid && regularProducts.length > 0) {
        renderProducts(regularProducts, productsGrid);
    }
}

// Render products to the DOM
function renderProducts(products, container) {
    // Clear existing content but keep the section title
    const sectionTitle = container.closest('section').querySelector('.section-title');
    container.innerHTML = '';
    if (sectionTitle) {
        container.closest('section').insertBefore(sectionTitle, container);
    }
    
    // Create product cards for each product
    products.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
    });
    
    // Add event listeners to the new product cards
    addProductEventListeners();
}

// Create a product card HTML element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category || '');
    card.setAttribute('data-id', product.id || '');
    
    // Create badge if product is on sale or new
    let badgeHTML = '';
    if (product.badge) {
        badgeHTML = `<div class="product-badge">${product.badge}</div>`;
    }
    
    // Create price HTML
    let priceHTML = '';
    if (product.old_price && product.old_price !== product.price) {
        priceHTML = `
            <span class="current-price">${formatPrice(product.price)}</span>
            <span class="old-price">${formatPrice(product.old_price)}</span>
        `;
    } else {
        priceHTML = `<span class="current-price">${formatPrice(product.price)}</span>`;
    }
    
    // Create rating HTML
    let ratingHTML = '';
    if (product.rating) {
        const rating = parseFloat(product.rating) || 0;
        ratingHTML = createRatingStars(rating);
    }
    
    // Build the product card HTML
    card.innerHTML = `
        ${badgeHTML}
        <div class="product-image">
            <img src="${product.image_url || 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'}" alt="${product.name}">
            <div class="product-actions">
                <button class="product-action-btn" data-action="wishlist"><i class="fas fa-heart"></i></button>
                <button class="product-action-btn" data-action="quickview"><i class="fas fa-search"></i></button>
                <button class="product-action-btn" data-action="addtocart"><i class="fas fa-shopping-cart"></i></button>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <div class="product-price">
                ${priceHTML}
            </div>
            <div class="product-rating">
                ${ratingHTML}
            </div>
            <a href="product.html?id=${product.id}" class="add-to-cart">View Product</a>
        </div>
    `;
    
    return card;
}

// Format price with currency symbol
function formatPrice(price) {
    if (!price) return '₹0';
    return `₹${parseFloat(price).toLocaleString('en-IN')}`;
}

// Create rating stars HTML
function createRatingStars(rating) {
    let starsHTML = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    // Add full stars
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    
    // Add half star if needed
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Add empty stars
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    
    return starsHTML;
}

// Add event listeners to product cards
function addProductEventListeners() {
    // Add to cart functionality
    const addToCartButtons = document.querySelectorAll('[data-action="addtocart"]');
    const cartCount = document.querySelector('#cart-btn .cart-count');
    let count = parseInt(cartCount.textContent) || 0;
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            count++;
            cartCount.textContent = count;
            
            // Animation effect
            button.classList.add('animate-pulse');
            setTimeout(() => {
                button.classList.remove('animate-pulse');
            }, 1000);
            
            // Show confirmation
            alert('Product added to cart!');
        });
    });
    
    // Add to wishlist functionality
    const wishlistButtons = document.querySelectorAll('[data-action="wishlist"]');
    const wishlistCount = document.querySelector('#wishlist-btn .cart-count');
    let wishCount = parseInt(wishlistCount.textContent) || 0;
    
    wishlistButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            wishCount++;
            wishlistCount.textContent = wishCount;
            
            // Animation effect
            button.classList.add('animate-bounce');
            setTimeout(() => {
                button.classList.remove('animate-bounce');
            }, 1000);
            
            // Show confirmation
            alert('Product added to wishlist!');
        });
    });
    
    // Quick view functionality
    const quickViewButtons = document.querySelectorAll('[data-action="quickview"]');
    
    quickViewButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Quick view feature would open a modal with product details here.');
        });
    });
}

// Show sample data if Google Sheets is not accessible
function showSampleData() {
    console.log('Showing sample data');
    
    const sampleProducts = [
        {
            id: 1,
            name: 'Premium Fountain Pen',
            category: 'Bestseller',
            price: 3499,
            old_price: 4299,
            image_url: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            rating: 4.5,
            badge: 'Sale'
        },
        {
            id: 2,
            name: 'Leather Journal',
            category: 'Bestseller',
            price: 2599,
            old_price: '',
            image_url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            rating: 5,
            badge: ''
        },
        {
            id: 3,
            name: 'Watercolor Set',
            category: 'New Arrival',
            price: 3199,
            old_price: '',
            image_url: 'https://images.unsplash.com/photo-1622401295730-baae5fafff2e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            rating: 5,
            badge: 'New'
        }
    ];
    
    displayProducts(sampleProducts);
}

// Initialize product filtering
function initProductFiltering() {
    const productNavBtns = document.querySelectorAll('.product-nav-btn');
    
    productNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            productNavBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-category');
            const productCards = document.querySelectorAll('.product-card');
            
            // Show/hide products based on category
            productCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category').toLowerCase().includes(category)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initProductFiltering();
});