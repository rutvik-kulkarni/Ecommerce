// E-commerce Application - Amazon Style

class ECommerceApp {
    constructor() {
        this.currentUser = null;
        this.cart = [];
        this.currentPage = 'home';
        this.currentProduct = null;
        this.currentCategory = null;
        this.searchResults = [];
        this.filters = {
            category: '',
            minPrice: '',
            maxPrice: '',
            sortBy: 'relevance'
        };
        
        // Load data from provided JSON
        this.data = {
            "categories": [
                {"id": 1, "name": "Electronics", "description": "Computers, phones, and gadgets", "image": "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400", "subcategories": ["Laptops", "Smartphones", "Headphones", "Cameras"]},
                {"id": 2, "name": "Clothing", "description": "Fashion for men, women, and kids", "image": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400", "subcategories": ["Men's Clothing", "Women's Clothing", "Kids & Baby", "Shoes"]},
                {"id": 3, "name": "Books", "description": "Books, eBooks, and audiobooks", "image": "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400", "subcategories": ["Fiction", "Non-Fiction", "Textbooks", "Children's Books"]},
                {"id": 4, "name": "Home & Kitchen", "description": "Home improvement and kitchen essentials", "image": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400", "subcategories": ["Kitchen & Dining", "Home Decor", "Tools", "Garden"]},
                {"id": 5, "name": "Sports & Outdoors", "description": "Sports equipment and outdoor gear", "image": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400", "subcategories": ["Exercise & Fitness", "Outdoor Recreation", "Sports", "Team Sports"]}
            ],
            "products": [
                {"id": 1, "name": "MacBook Pro 16-inch", "description": "Apple MacBook Pro with M3 chip, 16GB RAM, 512GB SSD. Perfect for professionals and creators.", "price": 2399.99, "originalPrice": 2599.99, "stock": 15, "category_id": 1, "category": "Electronics", "subcategory": "Laptops", "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=400&fit=crop", "rating": 4.8, "reviews": 1247, "brand": "Apple", "features": ["M3 Chip", "16GB RAM", "512GB SSD", "Retina Display"], "bestseller": true},
                {"id": 2, "name": "iPhone 15 Pro", "description": "Latest iPhone with titanium design, advanced camera system, and A17 Pro chip.", "price": 1199.99, "stock": 32, "category_id": 1, "category": "Electronics", "subcategory": "Smartphones", "image": "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500&h=400&fit=crop", "rating": 4.7, "reviews": 892, "brand": "Apple", "features": ["A17 Pro Chip", "Titanium Design", "48MP Camera", "USB-C"], "choice": true},
                {"id": 3, "name": "Sony WH-1000XM5", "description": "Industry-leading noise canceling wireless headphones with 30-hour battery life.", "price": 349.99, "originalPrice": 399.99, "stock": 28, "category_id": 1, "category": "Electronics", "subcategory": "Headphones", "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=400&fit=crop", "rating": 4.6, "reviews": 2156, "brand": "Sony", "features": ["Noise Canceling", "30hr Battery", "Hi-Res Audio", "Touch Controls"]},
                {"id": 4, "name": "Nike Air Jordan 1", "description": "Classic basketball shoes with premium leather and iconic design.", "price": 179.99, "stock": 42, "category_id": 2, "category": "Clothing", "subcategory": "Shoes", "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=400&fit=crop", "rating": 4.5, "reviews": 658, "brand": "Nike", "features": ["Premium Leather", "Classic Design", "Comfortable Fit", "Multiple Colors"]},
                {"id": 5, "name": "Levi's 501 Jeans", "description": "Original straight fit jeans. The first blue jean ever created by Levi's in 1873.", "price": 89.99, "originalPrice": 109.99, "stock": 67, "category_id": 2, "category": "Clothing", "subcategory": "Men's Clothing", "image": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=400&fit=crop", "rating": 4.3, "reviews": 412, "brand": "Levi's", "features": ["100% Cotton", "Straight Fit", "Classic Design", "Multiple Sizes"]},
                {"id": 6, "name": "The Psychology of Programming", "description": "Essential book for software developers on coding practices and team dynamics.", "price": 34.99, "stock": 89, "category_id": 3, "category": "Books", "subcategory": "Non-Fiction", "image": "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500&h=400&fit=crop", "rating": 4.4, "reviews": 234, "brand": "Programming Press", "features": ["352 Pages", "Expert Author", "Practical Examples", "Industry Insights"]},
                {"id": 7, "name": "Harry Potter Complete Series", "description": "All seven books in the beloved Harry Potter series by J.K. Rowling.", "price": 59.99, "originalPrice": 79.99, "stock": 156, "category_id": 3, "category": "Books", "subcategory": "Fiction", "image": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=400&fit=crop", "rating": 4.9, "reviews": 5678, "brand": "Scholastic", "features": ["7 Books", "Hardcover", "Gift Set", "Collectible"], "bestseller": true},
                {"id": 8, "name": "KitchenAid Stand Mixer", "description": "Professional 5-quart stand mixer perfect for baking and cooking enthusiasts.", "price": 379.99, "originalPrice": 429.99, "stock": 23, "category_id": 4, "category": "Home & Kitchen", "subcategory": "Kitchen & Dining", "image": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop", "rating": 4.7, "reviews": 1834, "brand": "KitchenAid", "features": ["5-Quart Bowl", "10 Speeds", "Multiple Attachments", "Durable Design"]},
                {"id": 9, "name": "Instant Pot Duo 7-in-1", "description": "Multi-use pressure cooker that replaces 7 kitchen appliances in one.", "price": 99.99, "originalPrice": 129.99, "stock": 78, "category_id": 4, "category": "Home & Kitchen", "subcategory": "Kitchen & Dining", "image": "https://images.unsplash.com/photo-1585515656935-2809c4ac03dc?w=500&h=400&fit=crop", "rating": 4.6, "reviews": 3456, "brand": "Instant Pot", "features": ["7-in-1 Functions", "6-Quart", "Smart Programs", "Safe Design"], "choice": true},
                {"id": 10, "name": "Fitbit Charge 6", "description": "Advanced fitness tracker with GPS, heart rate monitoring, and 7-day battery.", "price": 199.99, "stock": 45, "category_id": 5, "category": "Sports & Outdoors", "subcategory": "Exercise & Fitness", "image": "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&h=400&fit=crop", "rating": 4.4, "reviews": 987, "brand": "Fitbit", "features": ["GPS Tracking", "7-Day Battery", "Heart Rate Monitor", "Water Resistant"]},
                {"id": 11, "name": "Coleman Camping Tent", "description": "4-person dome tent perfect for family camping trips with easy setup.", "price": 149.99, "stock": 34, "category_id": 5, "category": "Sports & Outdoors", "subcategory": "Outdoor Recreation", "image": "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=500&h=400&fit=crop", "rating": 4.2, "reviews": 456, "brand": "Coleman", "features": ["4-Person Capacity", "Easy Setup", "Weather Resistant", "Compact Storage"]},
                {"id": 12, "name": "Canon EOS R6 Mark II", "description": "Professional mirrorless camera with 24.2MP sensor and 4K video recording.", "price": 2499.99, "stock": 8, "category_id": 1, "category": "Electronics", "subcategory": "Cameras", "image": "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&h=400&fit=crop", "rating": 4.8, "reviews": 167, "brand": "Canon", "features": ["24.2MP Sensor", "4K Video", "Image Stabilization", "Dual Card Slots"], "choice": true}
            ],
            "users": [
                {"id": 1, "name": "John Doe", "email": "john@example.com", "password": "password123", "phone": "555-123-4567", "address": "123 Main St, Anytown, USA", "role": "customer"},
                {"id": 2, "name": "Admin User", "email": "admin@ecommerce.com", "password": "admin123", "phone": "555-999-0000", "address": "Admin Office", "role": "admin"},
                {"id": 3, "name": "Jane Smith", "email": "jane@example.com", "password": "password123", "phone": "555-987-6543", "address": "456 Oak Ave, Somewhere, USA", "role": "customer"}
            ],
            "deals": [
                {"id": 1, "title": "Lightning Deal", "discount": 25, "product_id": 3, "ends_in": "2h 15m"},
                {"id": 2, "title": "Daily Deal", "discount": 15, "product_id": 8, "ends_in": "12h 45m"},
                {"id": 3, "title": "Prime Day", "discount": 20, "product_id": 9, "ends_in": "1d 8h"}
            ],
            "orders": []
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadHomePage();
        this.updateCartUI();
        this.checkAuthStatus();
        this.populateSearchCategories();
    }

    setupEventListeners() {
        // Search functionality
        const searchBtn = document.getElementById('searchBtn');
        const searchInput = document.getElementById('searchInput');
        if (searchBtn) searchBtn.addEventListener('click', () => this.performSearch());
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.performSearch();
            });
        }

        // Filter functionality
        const applyFiltersBtn = document.getElementById('applyFilters');
        const categoryFilter = document.getElementById('categoryFilter');
        const sortFilter = document.getElementById('sortFilter');
        
        if (applyFiltersBtn) applyFiltersBtn.addEventListener('click', () => this.applyFilters());
        if (categoryFilter) categoryFilter.addEventListener('change', () => this.applyFilters());
        if (sortFilter) sortFilter.addEventListener('change', () => this.applyFilters());

        // Form event listeners
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const productForm = document.getElementById('productForm');
        const categoryForm = document.getElementById('categoryForm');

        if (loginForm) loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        if (registerForm) registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        if (productForm) productForm.addEventListener('submit', (e) => this.handleProductForm(e));
        if (categoryForm) categoryForm.addEventListener('submit', (e) => this.handleCategoryForm(e));

        // Cart event listeners with delegation
        document.addEventListener('click', (e) => {
            if (e.target.matches('.add-to-cart-btn')) {
                e.preventDefault();
                const productId = parseInt(e.target.dataset.productId);
                this.addToCart(productId);
            }
            
            if (e.target.matches('.remove-from-cart')) {
                e.preventDefault();
                const productId = parseInt(e.target.dataset.productId);
                this.removeFromCart(productId);
            }
        });

        document.addEventListener('change', (e) => {
            if (e.target.matches('.quantity-select')) {
                const productId = parseInt(e.target.dataset.productId);
                const quantity = parseInt(e.target.value);
                this.updateCartQuantity(productId, quantity);
            }
        });
    }

    // Navigation Methods
    showPage(pageName) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // Show target page
        const targetPage = document.getElementById(pageName + 'Page');
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = pageName;

            // Load page content
            switch (pageName) {
                case 'home':
                    this.loadHomePage();
                    break;
                case 'products':
                    this.loadProductsPage();
                    break;
                case 'cart':
                    this.loadCartPage();
                    break;
                case 'admin':
                    this.loadAdminPage();
                    break;
                case 'productDetail':
                    this.loadProductDetailPage();
                    break;
                default:
                    this.showPlaceholderPage(pageName);
            }
        }
    }

    showPlaceholderPage(pageName) {
        this.showAlert(`${pageName.charAt(0).toUpperCase() + pageName.slice(1)} page coming soon!`, 'info');
    }

    showProduct(productId) {
        const product = this.data.products.find(p => p.id === productId);
        if (product) {
            this.currentProduct = product;
            this.showPage('productDetail');
        }
    }

    filterByCategory(categoryId) {
        this.filters.category = categoryId;
        this.currentCategory = categoryId;
        this.showPage('products');
    }

    // Home Page Methods
    loadHomePage() {
        this.loadCategoriesGrid();
        this.loadRecommendedProducts();
        this.loadDealsCarousel();
        this.loadElectronicsCarousel();
        this.loadFashionCarousel();
    }

    loadCategoriesGrid() {
        const grid = document.getElementById('categoriesGrid');
        if (!grid) return;

        grid.innerHTML = this.data.categories.map(category => `
            <div class="category-card" onclick="app.filterByCategory(${category.id})">
                <img src="${category.image}" alt="${category.name}" onerror="this.src='https://via.placeholder.com/200x120/cccccc/666666?text=${encodeURIComponent(category.name)}'">
                <h3>${category.name}</h3>
                <p>${category.description}</p>
            </div>
        `).join('');
    }

    loadRecommendedProducts() {
        const grid = document.getElementById('recommendedProducts');
        if (!grid) return;

        const products = this.data.products.slice(0, 8);
        grid.innerHTML = products.map(product => this.createProductCard(product)).join('');
    }

    loadDealsCarousel() {
        const carousel = document.getElementById('dealsCarousel');
        if (!carousel) return;

        const dealsProducts = this.data.products.filter(p => p.originalPrice && p.originalPrice > p.price).slice(0, 6);
        carousel.innerHTML = dealsProducts.map(product => this.createProductCard(product)).join('');
    }

    loadElectronicsCarousel() {
        const carousel = document.getElementById('electronicsCarousel');
        if (!carousel) return;

        const electronicsProducts = this.data.products.filter(p => p.category_id === 1).slice(0, 6);
        carousel.innerHTML = electronicsProducts.map(product => this.createProductCard(product)).join('');
    }

    loadFashionCarousel() {
        const carousel = document.getElementById('fashionCarousel');
        if (!carousel) return;

        const fashionProducts = this.data.products.filter(p => p.category_id === 2).slice(0, 6);
        carousel.innerHTML = fashionProducts.map(product => this.createProductCard(product)).join('');
    }

    // Product Methods
    createProductCard(product) {
        const discount = product.originalPrice && product.originalPrice > product.price ? 
            Math.round((1 - product.price / product.originalPrice) * 100) : 0;
        
        const stars = this.generateStarRating(product.rating || 4.0);
        const reviewCount = product.reviews || Math.floor(Math.random() * 1000) + 100;

        // Enhanced image with fallback
        const imageUrl = product.image || `https://via.placeholder.com/500x400/cccccc/666666?text=${encodeURIComponent(product.name)}`;

        return `
            <div class="product-card" onclick="app.showProduct(${product.id})">
                <div class="product-image" style="background-image: url('${imageUrl}')" 
                     onload="this.style.backgroundColor='transparent'"
                     onerror="this.style.backgroundImage='url(https://via.placeholder.com/500x400/cccccc/666666?text=${encodeURIComponent(product.name)})'">
                    ${discount > 0 ? `<div class="product-discount">-${discount}%</div>` : ''}
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="product-rating">
                        <span class="stars">${stars}</span>
                        <span class="review-count">(${reviewCount})</span>
                    </div>
                    <div class="product-price">
                        <span class="current-price">$${product.price.toFixed(2)}</span>
                        ${product.originalPrice && product.originalPrice > product.price ? 
                            `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <div class="product-delivery">
                        <span class="product-prime">FREE delivery</span> tomorrow
                    </div>
                    <button class="btn btn--add-cart add-to-cart-btn" data-product-id="${product.id}" 
                            ${product.stock === 0 ? 'disabled' : ''} onclick="event.stopPropagation();">
                        ${product.stock === 0 ? 'Out of Stock' : 'Add to cart'}
                    </button>
                </div>
            </div>
        `;
    }

    generateStarRating(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        let stars = '';
        
        for (let i = 0; i < fullStars; i++) {
            stars += '★';
        }
        if (hasHalfStar) {
            stars += '☆';
        }
        for (let i = fullStars + (hasHalfStar ? 1 : 0); i < 5; i++) {
            stars += '☆';
        }
        
        return stars;
    }

    // Products Page Methods
    loadProductsPage() {
        this.populateCategoryFilter();
        this.displayProducts();
        this.updateBreadcrumb();
    }

    populateCategoryFilter() {
        const filter = document.getElementById('categoryFilter');
        if (!filter) return;

        filter.innerHTML = '<option value="">All Categories</option>' +
            this.data.categories.map(cat => 
                `<option value="${cat.id}" ${this.filters.category == cat.id ? 'selected' : ''}>${cat.name}</option>`
            ).join('');
    }

    displayProducts() {
        let products = [...this.data.products];

        // Apply filters
        if (this.filters.category) {
            products = products.filter(p => p.category_id == this.filters.category);
        }

        if (this.filters.minPrice) {
            products = products.filter(p => p.price >= parseFloat(this.filters.minPrice));
        }

        if (this.filters.maxPrice) {
            products = products.filter(p => p.price <= parseFloat(this.filters.maxPrice));
        }

        // Apply sorting
        this.sortProducts(products);

        // Update UI
        this.updateResultsCount(products.length);
        this.renderProductsGrid(products);
        this.updateProductsTitle();
    }

    sortProducts(products) {
        switch (this.filters.sortBy) {
            case 'price-low':
                products.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                products.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                products.sort((a, b) => (b.rating || 4.0) - (a.rating || 4.0));
                break;
            case 'newest':
                products.sort((a, b) => b.id - a.id);
                break;
            default:
                break;
        }
    }

    renderProductsGrid(products) {
        const grid = document.getElementById('productsGrid');
        if (!grid) return;

        if (products.length === 0) {
            grid.innerHTML = '<div style="text-align: center; padding: 2rem; color: var(--color-text-secondary);">No products found matching your criteria.</div>';
        } else {
            grid.innerHTML = products.map(product => this.createProductCard(product)).join('');
        }
    }

    updateResultsCount(count) {
        const resultsCount = document.getElementById('resultsCount');
        if (resultsCount) {
            resultsCount.textContent = `${count} results`;
        }
    }

    updateProductsTitle() {
        const title = document.getElementById('productsTitle');
        if (!title) return;

        if (this.filters.category) {
            const category = this.data.categories.find(c => c.id == this.filters.category);
            title.textContent = category ? category.name : 'Products';
        } else {
            title.textContent = 'All Products';
        }
    }

    updateBreadcrumb() {
        const breadcrumb = document.getElementById('categoryBreadcrumb');
        if (!breadcrumb) return;

        if (this.filters.category) {
            const category = this.data.categories.find(c => c.id == this.filters.category);
            breadcrumb.innerHTML = `<a href="#" onclick="app.showPage('products')">Products</a> > ${category ? category.name : 'Category'}`;
        } else {
            breadcrumb.textContent = 'Products';
        }
    }

    applyFilters() {
        const categoryFilter = document.getElementById('categoryFilter');
        const sortFilter = document.getElementById('sortFilter');
        const minPrice = document.getElementById('minPrice');
        const maxPrice = document.getElementById('maxPrice');

        if (categoryFilter) this.filters.category = categoryFilter.value;
        if (sortFilter) this.filters.sortBy = sortFilter.value;
        if (minPrice) this.filters.minPrice = minPrice.value;
        if (maxPrice) this.filters.maxPrice = maxPrice.value;

        this.displayProducts();
    }

    // Product Detail Page Methods
    loadProductDetailPage() {
        if (!this.currentProduct) {
            this.showPage('home');
            return;
        }

        const product = this.currentProduct;
        const content = document.getElementById('productDetailContent');
        const breadcrumb = document.getElementById('productBreadcrumb');

        if (breadcrumb) {
            const category = this.data.categories.find(c => c.id === product.category_id);
            breadcrumb.innerHTML = `
                <a href="#" onclick="app.showPage('home')">Home</a> > 
                <a href="#" onclick="app.filterByCategory(${product.category_id})">${category ? category.name : 'Category'}</a> > 
                ${product.name}
            `;
        }

        if (content) {
            content.innerHTML = this.createProductDetailHTML(product);
        }
    }

    createProductDetailHTML(product) {
        const discount = product.originalPrice && product.originalPrice > product.price ? 
            Math.round((1 - product.price / product.originalPrice) * 100) : 0;
        const stars = this.generateStarRating(product.rating || 4.0);
        const reviewCount = product.reviews || Math.floor(Math.random() * 1000) + 100;

        // Enhanced image with fallback
        const imageUrl = product.image || `https://via.placeholder.com/500x400/cccccc/666666?text=${encodeURIComponent(product.name)}`;

        return `
            <div class="product-images">
                <div class="main-image" style="background-image: url('${imageUrl}')"
                     onload="this.style.backgroundColor='transparent'"
                     onerror="this.style.backgroundImage='url(https://via.placeholder.com/500x400/cccccc/666666?text=${encodeURIComponent(product.name)})'"></div>
            </div>

            <div class="product-details">
                <a href="#" class="product-brand">${product.brand}</a>
                <h1>${product.name}</h1>
                
                <div class="detail-rating">
                    <span class="stars">${stars}</span>
                    <span>${product.rating || 4.0}</span>
                    <span>${reviewCount} ratings</span>
                </div>

                <hr>

                <div class="detail-price">
                    ${discount > 0 ? `<div class="savings">Save ${discount}% - Limited time deal</div>` : ''}
                    <div class="current-price">$${product.price.toFixed(2)}</div>
                    ${product.originalPrice && product.originalPrice > product.price ? 
                        `<div>List Price: <span style="text-decoration: line-through;">$${product.originalPrice.toFixed(2)}</span></div>` : ''}
                </div>

                <div class="quantity-selector">
                    <label>Qty:</label>
                    <select id="productQuantity">
                        ${[...Array(Math.min(10, product.stock))].map((_, i) => 
                            `<option value="${i + 1}">${i + 1}</option>`
                        ).join('')}
                    </select>
                </div>

                <div class="product-actions">
                    <button class="btn btn--add-cart" onclick="app.addToCartFromDetail(${product.id})"
                            ${product.stock === 0 ? 'disabled' : ''}>
                        ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                    <button class="btn btn--buy-now" onclick="app.buyNow(${product.id})"
                            ${product.stock === 0 ? 'disabled' : ''}>
                        Buy Now
                    </button>
                </div>

                <hr>

                <div class="product-features">
                    <h4>About this item</h4>
                    <ul>
                        ${product.features ? product.features.map(feature => `<li>${feature}</li>`).join('') : ''}
                        <li>${product.description}</li>
                    </ul>
                </div>
            </div>
        `;
    }

    // Search Methods
    populateSearchCategories() {
        const select = document.getElementById('searchCategory');
        if (!select) return;

        select.innerHTML = '<option value="">All</option>' +
            this.data.categories.map(cat => 
                `<option value="${cat.id}">${cat.name}</option>`
            ).join('');
    }

    performSearch() {
        const searchInput = document.getElementById('searchInput');
        const searchCategory = document.getElementById('searchCategory');
        
        const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
        const category = searchCategory ? searchCategory.value : '';

        if (!query && !category) {
            this.showAlert('Please enter a search term', 'info');
            return;
        }

        // Enhanced search logic
        this.searchResults = this.data.products.filter(product => {
            const matchesQuery = !query || 
                product.name.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query) ||
                product.brand.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query) ||
                product.subcategory.toLowerCase().includes(query) ||
                (product.features && product.features.some(feature => feature.toLowerCase().includes(query)));

            const matchesCategory = !category || product.category_id.toString() === category;

            return matchesQuery && matchesCategory;
        });

        // Clear current filters and set new category filter if specified
        this.filters = {
            category: category,
            minPrice: '',
            maxPrice: '',
            sortBy: 'relevance'
        };

        this.showPage('products');
        
        // Override the normal product display with search results
        this.renderProductsGrid(this.searchResults);
        this.updateResultsCount(this.searchResults.length);
        
        const title = document.getElementById('productsTitle');
        if (title) {
            title.textContent = query ? `Search results for "${searchInput.value}"` : 'Search Results';
        }

        // Update breadcrumb for search results
        const breadcrumb = document.getElementById('categoryBreadcrumb');
        if (breadcrumb) {
            if (query && category) {
                const cat = this.data.categories.find(c => c.id.toString() === category);
                breadcrumb.innerHTML = `<a href="#" onclick="app.showPage('products')">Products</a> > ${cat ? cat.name : 'Category'} > Search: "${searchInput.value}"`;
            } else if (query) {
                breadcrumb.innerHTML = `<a href="#" onclick="app.showPage('products')">Products</a> > Search: "${searchInput.value}"`;
            } else {
                breadcrumb.innerHTML = `<a href="#" onclick="app.showPage('products')">Products</a> > Search Results`;
            }
        }
    }

    // Cart Methods
    addToCart(productId, quantity = 1) {
        const product = this.data.products.find(p => p.id === productId);
        if (!product) return;

        if (product.stock === 0) {
            this.showAlert('Product is out of stock', 'error');
            return;
        }

        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image || `https://via.placeholder.com/120x120/cccccc/666666?text=${encodeURIComponent(product.name)}`,
                brand: product.brand,
                quantity: quantity
            });
        }

        this.updateCartUI();
        this.showAlert(`${product.name} added to cart!`, 'success');
    }

    addToCartFromDetail(productId) {
        const quantitySelect = document.getElementById('productQuantity');
        const quantity = quantitySelect ? parseInt(quantitySelect.value) || 1 : 1;
        this.addToCart(productId, quantity);
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.updateCartUI();
        this.loadCartPage();
        this.showAlert('Item removed from cart', 'success');
    }

    updateCartQuantity(productId, quantity) {
        if (quantity <= 0) {
            this.removeFromCart(productId);
            return;
        }

        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = quantity;
            this.updateCartUI();
            this.refreshCartSummary();
        }
    }

    refreshCartSummary() {
        const cartSummary = document.getElementById('cartSummary');
        if (cartSummary && this.currentPage === 'cart') {
            cartSummary.innerHTML = this.createCartSummaryHTML();
        }
    }

    updateCartUI() {
        const cartCount = document.getElementById('cartCount');
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        
        if (cartCount) {
            cartCount.textContent = totalItems;
        }
    }

    loadCartPage() {
        const cartItems = document.getElementById('cartItems');
        const cartEmpty = document.getElementById('cartEmpty');
        const cartSummary = document.getElementById('cartSummary');

        if (this.cart.length === 0) {
            if (cartItems) cartItems.innerHTML = '';
            if (cartEmpty) cartEmpty.classList.remove('hidden');
            if (cartSummary) cartSummary.innerHTML = '';
        } else {
            if (cartEmpty) cartEmpty.classList.add('hidden');
            
            if (cartItems) {
                cartItems.innerHTML = this.cart.map(item => this.createCartItemHTML(item)).join('');
            }
            
            if (cartSummary) {
                cartSummary.innerHTML = this.createCartSummaryHTML();
            }
        }
    }

    createCartItemHTML(item) {
        // Ensure image has fallback
        const imageUrl = item.image || `https://via.placeholder.com/120x120/cccccc/666666?text=${encodeURIComponent(item.name)}`;
        
        return `
            <div class="cart-item">
                <div class="cart-item-image" style="background-image: url('${imageUrl}')"
                     onerror="this.style.backgroundImage='url(https://via.placeholder.com/120x120/cccccc/666666?text=${encodeURIComponent(item.name)})'"></div>
                <div class="cart-item-details">
                    <a href="#" class="cart-item-title" onclick="app.showProduct(${item.id})">${item.name}</a>
                    <div style="font-size: 0.9rem; color: var(--color-text-secondary); margin: 0.5rem 0;">by ${item.brand}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-actions">
                        <select class="quantity-select" data-product-id="${item.id}">
                            ${[...Array(10)].map((_, i) => 
                                `<option value="${i + 1}" ${item.quantity === i + 1 ? 'selected' : ''}>${i + 1}</option>`
                            ).join('')}
                        </select>
                        <button class="btn btn--outline btn--sm remove-from-cart" data-product-id="${item.id}">Delete</button>
                    </div>
                </div>
            </div>
        `;
    }

    createCartSummaryHTML() {
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.08;
        const total = subtotal + tax;

        return `
            <h3>Order Summary</h3>
            <div class="summary-row">
                <span>Subtotal (${this.cart.reduce((sum, item) => sum + item.quantity, 0)} items):</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Shipping:</span>
                <span>FREE</span>
            </div>
            <div class="summary-row">
                <span>Tax:</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <hr>
            <div class="summary-row total">
                <span>Order Total:</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            <button class="btn btn--primary btn--full-width" onclick="app.proceedToCheckout()" style="margin-top: 1rem;">
                Proceed to checkout
            </button>
        `;
    }

    proceedToCheckout() {
        if (!this.currentUser) {
            this.showAlert('Please sign in to proceed to checkout', 'info');
            this.openModal('loginModal');
            return;
        }

        const order = {
            id: Date.now(),
            userId: this.currentUser.id,
            items: [...this.cart],
            subtotal: this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            tax: this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.08,
            total: this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.08,
            status: 'pending',
            date: new Date().toISOString()
        };

        this.data.orders.push(order);
        this.cart = [];
        this.updateCartUI();
        
        this.showAlert(`Order #${order.id} placed successfully! Thank you for your purchase.`, 'success');
        this.showPage('home');
    }

    buyNow(productId) {
        this.addToCart(productId);
        this.showPage('cart');
    }

    // Authentication Methods
    checkAuthStatus() {
        // No localStorage usage as per instructions
        this.currentUser = null;
    }

    handleLogin(e) {
        e.preventDefault();
        
        const emailInput = document.getElementById('loginEmail');
        const passwordInput = document.getElementById('loginPassword');
        
        if (!emailInput || !passwordInput) return;
        
        const email = emailInput.value;
        const password = passwordInput.value;

        const user = this.data.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.currentUser = user;
            this.updateAuthUI();
            this.closeModal('loginModal');
            this.showAlert(`Welcome back, ${user.name}!`, 'success');
        } else {
            this.showAlert('Invalid email or password', 'error');
        }
    }

    handleRegister(e) {
        e.preventDefault();
        
        const nameInput = document.getElementById('registerName');
        const emailInput = document.getElementById('registerEmail');
        const phoneInput = document.getElementById('registerPhone');
        const addressInput = document.getElementById('registerAddress');
        const passwordInput = document.getElementById('registerPassword');

        if (!nameInput || !emailInput || !phoneInput || !addressInput || !passwordInput) return;
        
        const name = nameInput.value;
        const email = emailInput.value;
        const phone = phoneInput.value;
        const address = addressInput.value;
        const password = passwordInput.value;

        if (this.data.users.find(u => u.email === email)) {
            this.showAlert('Email already exists', 'error');
            return;
        }

        const newUser = {
            id: this.data.users.length + 1,
            name,
            email,
            phone,
            address,
            password,
            role: 'customer'
        };

        this.data.users.push(newUser);
        this.currentUser = newUser;

        this.updateAuthUI();
        this.closeModal('registerModal');
        this.showAlert(`Welcome to ShopHub, ${name}!`, 'success');
    }

    logout() {
        this.currentUser = null;
        this.updateAuthUI();
        
        if (this.currentPage === 'admin') {
            this.showPage('home');
        }
        
        this.showAlert('Logged out successfully', 'success');
    }

    updateAuthUI() {
        const userGreeting = document.getElementById('userGreeting');
        const signedOutMenu = document.getElementById('signedOutMenu');
        const signedInMenu = document.getElementById('signedInMenu');
        const adminMenuLink = document.getElementById('adminMenuLink');

        if (this.currentUser) {
            if (userGreeting) userGreeting.textContent = this.currentUser.name;
            if (signedOutMenu) signedOutMenu.classList.add('hidden');
            if (signedInMenu) signedInMenu.classList.remove('hidden');
            
            if (adminMenuLink) {
                if (this.currentUser.role === 'admin') {
                    adminMenuLink.classList.remove('hidden');
                } else {
                    adminMenuLink.classList.add('hidden');
                }
            }
        } else {
            if (userGreeting) userGreeting.textContent = 'Sign in';
            if (signedOutMenu) signedOutMenu.classList.remove('hidden');
            if (signedInMenu) signedInMenu.classList.add('hidden');
            if (adminMenuLink) adminMenuLink.classList.add('hidden');
        }
    }

    // Admin Methods
    loadAdminPage() {
        if (!this.currentUser || this.currentUser.role !== 'admin') {
            this.showAlert('Access denied. Admin privileges required.', 'error');
            this.showPage('home');
            return;
        }

        this.showAdminTab('products');
    }

    showAdminTab(tabName) {
        document.querySelectorAll('.admin-section').forEach(section => {
            section.classList.remove('active');
        });

        const targetSection = document.getElementById(`admin${tabName.charAt(0).toUpperCase() + tabName.slice(1)}`);
        if (targetSection) targetSection.classList.add('active');

        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Find and activate the correct tab button
        const activeBtn = Array.from(document.querySelectorAll('.tab-btn')).find(btn => 
            btn.textContent.toLowerCase().includes(tabName.toLowerCase())
        );
        if (activeBtn) activeBtn.classList.add('active');

        switch (tabName) {
            case 'products':
                this.loadAdminProducts();
                break;
            case 'categories':
                this.loadAdminCategories();
                break;
            case 'users':
                this.loadAdminUsers();
                break;
            case 'orders':
                this.loadAdminOrders();
                break;
        }
    }

    loadAdminProducts() {
        const tbody = document.getElementById('adminProductsTable');
        if (!tbody) return;

        tbody.innerHTML = this.data.products.map(product => `
            <tr>
                <td>${product.id}</td>
                <td><img src="${product.image || `https://via.placeholder.com/50x50/cccccc/666666?text=${encodeURIComponent(product.name.substring(0, 3))}`}" alt="${product.name}" 
                         onerror="this.src='https://via.placeholder.com/50x50/cccccc/666666?text=${encodeURIComponent(product.name.substring(0, 3))}'"></td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>$${product.price.toFixed(2)}</td>
                <td><span class="stock-status stock-${this.getStockStatus(product.stock)}">${product.stock}</span></td>
                <td>${product.rating || 'N/A'}</td>
                <td class="admin-actions-cell">
                    <button class="btn btn--sm btn--secondary" onclick="app.editProduct(${product.id})">Edit</button>
                    <button class="btn btn--sm btn--outline" onclick="app.deleteProduct(${product.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    }

    loadAdminCategories() {
        const tbody = document.getElementById('adminCategoriesTable');
        if (!tbody) return;

        tbody.innerHTML = this.data.categories.map(category => {
            const productCount = this.data.products.filter(p => p.category_id === category.id).length;
            return `
                <tr>
                    <td>${category.id}</td>
                    <td>${category.name}</td>
                    <td>${category.description}</td>
                    <td>${productCount}</td>
                    <td class="admin-actions-cell">
                        <button class="btn btn--sm btn--secondary" onclick="app.editCategory(${category.id})">Edit</button>
                        <button class="btn btn--sm btn--outline" onclick="app.deleteCategory(${category.id})">Delete</button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    loadAdminUsers() {
        const tbody = document.getElementById('adminUsersTable');
        if (!tbody) return;

        tbody.innerHTML = this.data.users.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.phone}</td>
                <td><span class="status status--${user.role === 'admin' ? 'info' : 'success'}">${user.role}</span></td>
                <td class="admin-actions-cell">
                    ${user.id !== this.currentUser.id ? 
                        `<button class="btn btn--sm btn--outline" onclick="app.deleteUser(${user.id})">Delete</button>` : 
                        '<span>Current User</span>'
                    }
                </td>
            </tr>
        `).join('');
    }

    loadAdminOrders() {
        const tbody = document.getElementById('adminOrdersTable');
        if (!tbody) return;

        tbody.innerHTML = this.data.orders.map(order => {
            const user = this.data.users.find(u => u.id === order.userId);
            return `
                <tr>
                    <td>#${order.id}</td>
                    <td>${user ? user.name : 'Unknown'}</td>
                    <td>${new Date(order.date).toLocaleDateString()}</td>
                    <td>$${order.total.toFixed(2)}</td>
                    <td><span class="status status--info">${order.status}</span></td>
                    <td class="admin-actions-cell">
                        <button class="btn btn--sm btn--secondary" onclick="app.viewOrder(${order.id})">View</button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    getStockStatus(stock) {
        if (stock === 0) return 'out';
        if (stock <= 5) return 'low';
        return 'good';
    }

    // Admin CRUD Operations
    openProductForm(productId = null) {
        const title = document.getElementById('productFormTitle');
        
        if (productId) {
            const product = this.data.products.find(p => p.id === productId);
            if (title) title.textContent = 'Edit Product';
            this.populateProductForm(product);
        } else {
            if (title) title.textContent = 'Add Product';
            const form = document.getElementById('productForm');
            if (form) form.reset();
            const idField = document.getElementById('productFormId');
            if (idField) idField.value = '';
        }

        this.populateProductFormCategories();
        this.openModal('productFormModal');
    }

    populateProductForm(product) {
        if (!product) return;
        
        const fields = {
            'productFormId': product.id,
            'productFormName': product.name,
            'productFormBrand': product.brand,
            'productFormDescription': product.description,
            'productFormPrice': product.price,
            'productFormStock': product.stock,
            'productFormCategory': product.category_id,
            'productFormImage': product.image
        };

        Object.entries(fields).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) element.value = value;
        });
    }

    populateProductFormCategories() {
        const select = document.getElementById('productFormCategory');
        if (!select) return;

        select.innerHTML = this.data.categories.map(cat => 
            `<option value="${cat.id}">${cat.name}</option>`
        ).join('');
    }

    handleProductForm(e) {
        e.preventDefault();

        const getFieldValue = (id) => {
            const element = document.getElementById(id);
            return element ? element.value : '';
        };

        const id = getFieldValue('productFormId');
        const productData = {
            name: getFieldValue('productFormName'),
            brand: getFieldValue('productFormBrand'),
            description: getFieldValue('productFormDescription'),
            price: parseFloat(getFieldValue('productFormPrice')) || 0,
            stock: parseInt(getFieldValue('productFormStock')) || 0,
            category_id: parseInt(getFieldValue('productFormCategory')) || 1,
            image: getFieldValue('productFormImage') || `https://via.placeholder.com/500x400/cccccc/666666?text=${encodeURIComponent(getFieldValue('productFormName') || 'Product')}`
        };

        const category = this.data.categories.find(c => c.id === productData.category_id);
        productData.category = category ? category.name : 'Uncategorized';

        if (id) {
            const index = this.data.products.findIndex(p => p.id === parseInt(id));
            if (index !== -1) {
                this.data.products[index] = { ...this.data.products[index], ...productData };
                this.showAlert('Product updated successfully!', 'success');
            }
        } else {
            productData.id = Math.max(...this.data.products.map(p => p.id)) + 1;
            productData.rating = 4.0 + Math.random();
            productData.reviews = Math.floor(Math.random() * 1000);
            this.data.products.push(productData);
            this.showAlert('Product added successfully!', 'success');
        }

        this.closeModal('productFormModal');
        this.loadAdminProducts();
    }

    editProduct(productId) {
        this.openProductForm(productId);
    }

    deleteProduct(productId) {
        if (confirm('Are you sure you want to delete this product?')) {
            this.data.products = this.data.products.filter(p => p.id !== productId);
            this.loadAdminProducts();
            this.showAlert('Product deleted successfully!', 'success');
        }
    }

    openCategoryForm(categoryId = null) {
        const title = document.getElementById('categoryFormTitle');
        
        if (categoryId) {
            const category = this.data.categories.find(c => c.id === categoryId);
            if (title) title.textContent = 'Edit Category';
            if (category) {
                const fields = {
                    'categoryFormId': category.id,
                    'categoryFormName': category.name,
                    'categoryFormDescription': category.description,
                    'categoryFormImage': category.image || ''
                };
                
                Object.entries(fields).forEach(([id, value]) => {
                    const element = document.getElementById(id);
                    if (element) element.value = value;
                });
            }
        } else {
            if (title) title.textContent = 'Add Category';
            const form = document.getElementById('categoryForm');
            if (form) form.reset();
            const idField = document.getElementById('categoryFormId');
            if (idField) idField.value = '';
        }

        this.openModal('categoryFormModal');
    }

    handleCategoryForm(e) {
        e.preventDefault();

        const getFieldValue = (id) => {
            const element = document.getElementById(id);
            return element ? element.value : '';
        };

        const id = getFieldValue('categoryFormId');
        const categoryData = {
            name: getFieldValue('categoryFormName'),
            description: getFieldValue('categoryFormDescription'),
            image: getFieldValue('categoryFormImage') || 'https://via.placeholder.com/400x300/cccccc/666666?text=Category'
        };

        if (id) {
            const index = this.data.categories.findIndex(c => c.id === parseInt(id));
            if (index !== -1) {
                this.data.categories[index] = { ...this.data.categories[index], ...categoryData };
                this.showAlert('Category updated successfully!', 'success');
            }
        } else {
            categoryData.id = Math.max(...this.data.categories.map(c => c.id)) + 1;
            this.data.categories.push(categoryData);
            this.showAlert('Category added successfully!', 'success');
        }

        this.closeModal('categoryFormModal');
        this.loadAdminCategories();
        this.populateSearchCategories();
        this.populateCategoryFilter();
    }

    editCategory(categoryId) {
        this.openCategoryForm(categoryId);
    }

    deleteCategory(categoryId) {
        if (confirm('Are you sure you want to delete this category?')) {
            this.data.categories = this.data.categories.filter(c => c.id !== categoryId);
            
            this.data.products.forEach(product => {
                if (product.category_id === categoryId) {
                    product.category_id = 1;
                    product.category = 'Electronics';
                }
            });

            this.loadAdminCategories();
            this.populateSearchCategories();
            this.populateCategoryFilter();
            this.showAlert('Category deleted successfully!', 'success');
        }
    }

    deleteUser(userId) {
        if (confirm('Are you sure you want to delete this user?')) {
            this.data.users = this.data.users.filter(u => u.id !== userId);
            this.loadAdminUsers();
            this.showAlert('User deleted successfully!', 'success');
        }
    }

    viewOrder(orderId) {
        const order = this.data.orders.find(o => o.id === orderId);
        if (order) {
            alert(`Order #${order.id}\nTotal: $${order.total.toFixed(2)}\nItems: ${order.items.length}\nStatus: ${order.status}`);
        }
    }

    // Modal Methods
    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.remove('hidden');
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('hidden');
    }

    switchModal(currentModal, newModal) {
        this.closeModal(currentModal);
        this.openModal(newModal);
    }

    // Utility Methods
    showAlert(message, type = 'info') {
        const existingAlert = document.querySelector('.alert');
        if (existingAlert) {
            existingAlert.remove();
        }

        const alert = document.createElement('div');
        alert.className = `alert alert--${type}`;
        alert.textContent = message;
        
        document.body.appendChild(alert);
        
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 3000);
    }

    showProfile() {
        if (!this.currentUser) {
            this.openModal('loginModal');
            return;
        }
        this.showAlert('Profile page coming soon!', 'info');
    }

    showOrders() {
        if (!this.currentUser) {
            this.openModal('loginModal');
            return;
        }
        this.showAlert('Orders page coming soon!', 'info');
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new ECommerceApp();
});