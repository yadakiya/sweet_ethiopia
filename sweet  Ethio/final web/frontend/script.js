// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sweet Ethiopia website loaded');
    
    // Initialize all interactive components
    initMobileMenu();
    initContactForm();
    initImageModal();
    initProductFilter();
    initCartSystem();
    initTestimonialSlider();
    initScrollAnimations();
    initThemeToggle();
    initNewsletterSignup();
});

// 1. Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    
    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
            mobileMenuBtn.innerHTML = mobileNav.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Close mobile menu when clicking a link
        const mobileLinks = document.querySelectorAll('.mobile-nav a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileNav.contains(e.target) && !mobileMenuBtn.contains(e.target) && mobileNav.classList.contains('active')) {
                mobileNav.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    }
}

// 2. Contact Form with Validation
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone')?.value.trim() || '';
            const message = document.getElementById('message').value.trim();
            
            // Validation
            let errors = [];
            
            if (!name) errors.push('Name is required');
            if (!email) {
                errors.push('Email is required');
            } else if (!isValidEmail(email)) {
                errors.push('Please enter a valid email address');
            }
            if (!message) errors.push('Message is required');
            if (phone && !isValidPhone(phone)) {
                errors.push('Please enter a valid phone number');
            }
            
            // Display errors or success
            if (errors.length > 0) {
                showFormMessage(errors.join('<br>'), 'error');
            } else {
                // Simulate form submission
                showFormMessage('Thank you for your message! We will get back to you soon.', 'success');
                
                // In a real app, you would send data to server here
                console.log('Form submitted:', { name, email, phone, message });
                
                // Reset form
                this.reset();
            }
        });
        
        // Add real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    }
}

// Email validation helper
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Phone validation helper
function isValidPhone(phone) {
    const re = /^[\+]?[0-9\s\-\(\)]+$/;
    return re.test(phone);
}

// Field validation
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    } else if (field.type === 'email' && value && !isValidEmail(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email';
    } else if (field.id === 'phone' && value && !isValidPhone(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number';
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        clearFieldError(field);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '0.85rem';
    errorDiv.style.marginTop = '5px';
    
    field.parentNode.appendChild(errorDiv);
    field.classList.add('error');
}

function clearFieldError(field) {
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    field.classList.remove('error');
}

function showFormMessage(message, type) {
    // Remove existing message
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.innerHTML = message;
    
    // Style the message
    messageDiv.style.padding = '15px';
    messageDiv.style.borderRadius = '8px';
    messageDiv.style.margin = '20px 0';
    messageDiv.style.fontWeight = '500';
    
    if (type === 'success') {
        messageDiv.style.backgroundColor = '#d4edda';
        messageDiv.style.color = '#155724';
        messageDiv.style.border = '1px solid #c3e6cb';
    } else {
        messageDiv.style.backgroundColor = '#f8d7da';
        messageDiv.style.color = '#721c24';
        messageDiv.style.border = '1px solid #f5c6cb';
    }
    
    // Insert message
    const form = document.getElementById('contactForm');
    if (form) {
        form.insertBefore(messageDiv, form.firstChild);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 5000);
    }
}

// 3. Image Modal/Gallery
function initImageModal() {
    // Create modal HTML
    const modalHTML = `
        <div class="image-modal" id="imageModal">
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <img class="modal-image" src="" alt="Enlarged view">
                <div class="modal-caption"></div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add click handlers to product images
    const productImages = document.querySelectorAll('.product-img, .about-image img');
    const modal = document.getElementById('imageModal');
    const modalImg = modal.querySelector('.modal-image');
    const modalCaption = modal.querySelector('.modal-caption');
    const closeBtn = modal.querySelector('.modal-close');
    
    productImages.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', function() {
            modal.style.display = 'block';
            modalImg.src = this.style.backgroundImage 
                ? this.style.backgroundImage.slice(5, -2) 
                : this.src;
            modalCaption.textContent = this.alt || 'Product Image';
        });
    });
    
    // Close modal
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    // Close when clicking outside image
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Add CSS for modal
    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
        .image-modal {
            display: none;
            position: fixed;
            z-index: 2000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            animation: fadeIn 0.3s;
        }
        
        .modal-content {
            position: relative;
            margin: auto;
            padding: 20px;
            width: 90%;
            max-width: 800px;
            top: 50%;
            transform: translateY(-50%);
            animation: slideUp 0.3s;
        }
        
        .modal-image {
            width: 100%;
            max-height: 70vh;
            object-fit: contain;
            border-radius: 10px;
        }
        
        .modal-close {
            position: absolute;
            top: -40px;
            right: 0;
            color: white;
            font-size: 40px;
            font-weight: bold;
            cursor: pointer;
            transition: 0.3s;
        }
        
        .modal-close:hover {
            color: #f8b5d1;
        }
        
        .modal-caption {
            color: white;
            text-align: center;
            padding: 10px;
            font-size: 1.2rem;
        }
    `;
    document.head.appendChild(modalStyle);
}

// 4. Product Filter System
function initProductFilter() {
    // Only on menu page
    if (!document.querySelector('.menu-category')) return;
    
    // Create filter buttons
    const filterHTML = `
        <div class="menu-filters" id="menuFilters">
            <button class="filter-btn active" data-filter="all">All Items</button>
            <button class="filter-btn" data-filter="cake">Cakes</button>
            <button class="filter-btn" data-filter="pastry">Pastries</button>
            <button class="filter-btn" data-filter="dessert">Desserts</button>
            <button class="filter-btn" data-filter="beverage">Beverages</button>
        </div>
    `;
    
    const menuContainer = document.querySelector('.page-content .container');
    if (menuContainer) {
        menuContainer.insertAdjacentHTML('afterbegin', filterHTML);
        
        // Add category data attributes to menu items
        const categories = document.querySelectorAll('.menu-category');
        categories.forEach(category => {
            const h2 = category.querySelector('h2');
            let filter = 'all';
            
            if (h2.textContent.includes('Cake')) filter = 'cake';
            else if (h2.textContent.includes('Pastry')) filter = 'pastry';
            else if (h2.textContent.includes('Dessert')) filter = 'dessert';
            else if (h2.textContent.includes('Beverage')) filter = 'beverage';
            
            category.setAttribute('data-category', filter);
        });
        
        // Filter button functionality
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Filter categories
                const filter = this.getAttribute('data-filter');
                const categories = document.querySelectorAll('.menu-category');
                
                categories.forEach(category => {
                    if (filter === 'all' || category.getAttribute('data-category') === filter) {
                        category.style.display = 'block';
                        setTimeout(() => {
                            category.style.opacity = '1';
                            category.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        category.style.opacity = '0';
                        category.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            category.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
        
        // Add CSS for filters
        const filterStyle = document.createElement('style');
        filterStyle.textContent = `
            .menu-filters {
                display: flex;
                justify-content: center;
                flex-wrap: wrap;
                gap: 10px;
                margin-bottom: 30px;
                padding: 20px 0;
            }
            
            .filter-btn {
                padding: 10px 20px;
                background: white;
                border: 2px solid #8a4baf;
                border-radius: 25px;
                color: #8a4baf;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s;
            }
            
            .filter-btn:hover {
                background: #f9f0ff;
                transform: translateY(-2px);
            }
            
            .filter-btn.active {
                background: #8a4baf;
                color: white;
            }
            
            .menu-category {
                transition: all 0.3s ease;
            }
        `;
        document.head.appendChild(filterStyle);
    }
}

// 5. Simple Cart System
function initCartSystem() {
    // Create cart button
    const cartHTML = `
        <button class="cart-btn" id="cartBtn">
            <i class="fas fa-shopping-cart"></i>
            <span class="cart-count">0</span>
        </button>
        
        <div class="cart-sidebar" id="cartSidebar">
            <div class="cart-header">
                <h3>Your Cart</h3>
                <button class="cart-close">&times;</button>
            </div>
            <div class="cart-items" id="cartItems">
                <p class="empty-cart">Your cart is empty</p>
            </div>
            <div class="cart-footer">
                <div class="cart-total">
                    Total: $<span id="cartTotal">0.00</span>
                </div>
                <button class="btn checkout-btn" disabled>Checkout</button>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', cartHTML);
    
    // Cart data
    let cart = JSON.parse(localStorage.getItem('sweetEthiopiaCart')) || [];
    
    // DOM elements
    const cartBtn = document.getElementById('cartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartClose = cartSidebar.querySelector('.cart-close');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.querySelector('.cart-count');
    const checkoutBtn = document.querySelector('.checkout-btn');
    
    // Toggle cart sidebar
    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.toggle('active');
        updateCartDisplay();
    });
    
    cartClose.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
    });
    
    // Close cart when clicking outside
    document.addEventListener('click', (e) => {
        if (!cartSidebar.contains(e.target) && !cartBtn.contains(e.target) && cartSidebar.classList.contains('active')) {
            cartSidebar.classList.remove('active');
        }
    });
    
    // Add to cart buttons (add to product cards)
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        const addBtn = document.createElement('button');
        addBtn.className = 'add-to-cart-btn';
        addBtn.innerHTML = '<i class="fas fa-plus"></i> Add to Cart';
        
        addBtn.addEventListener('click', () => {
            const productName = card.querySelector('h3').textContent;
            const productPrice = parseFloat(card.querySelector('.price').textContent.replace(/[^0-9.]/g, ''));
            
            addToCart(productName, productPrice);
            showNotification(`${productName} added to cart!`);
        });
        
        card.querySelector('.product-info').appendChild(addBtn);
    });
    
    // Add to cart from menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        const addBtn = document.createElement('button');
        addBtn.className = 'menu-add-to-cart';
        addBtn.innerHTML = '<i class="fas fa-cart-plus"></i>';
        addBtn.title = 'Add to cart';
        
        addBtn.addEventListener('click', () => {
            const productName = item.querySelector('h3').textContent;
            const productPrice = parseFloat(item.querySelector('.menu-item-price').textContent.replace(/[^0-9.]/g, ''));
            
            addToCart(productName, productPrice);
            showNotification(`${productName} added to cart!`);
        });
        
        item.appendChild(addBtn);
    });
    
    // Cart functions
    function addToCart(name, price) {
        const existingItem = cart.find(item => item.name === name);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }
        
        saveCart();
        updateCartDisplay();
    }
    
    function removeFromCart(index) {
        cart.splice(index, 1);
        saveCart();
        updateCartDisplay();
    }
    
    function updateQuantity(index, change) {
        cart[index].quantity += change;
        
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        
        saveCart();
        updateCartDisplay();
    }
    
    function saveCart() {
        localStorage.setItem('sweetEthiopiaCart', JSON.stringify(cart));
    }
    
    function updateCartDisplay() {
        // Update count
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Update cart items display
        cartItems.innerHTML = '';
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            checkoutBtn.disabled = true;
            cartTotal.textContent = '0.00';
            return;
        }
        
        let total = 0;
        
        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const itemHTML = `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)} × ${item.quantity}</p>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="qty-btn minus" data-index="${index}">-</button>
                            <span class="qty">${item.quantity}</span>
                            <button class="qty-btn plus" data-index="${index}">+</button>
                        </div>
                        <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
                        <button class="remove-item" data-index="${index}"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            `;
            
            cartItems.insertAdjacentHTML('beforeend', itemHTML);
        });
        
        // Update total
        cartTotal.textContent = total.toFixed(2);
        checkoutBtn.disabled = false;
        
        // Add event listeners to cart item buttons
        document.querySelectorAll('.qty-btn.minus').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                updateQuantity(index, -1);
            });
        });
        
        document.querySelectorAll('.qty-btn.plus').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                updateQuantity(index, 1);
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                removeFromCart(index);
            });
        });
        
        // Checkout button
        checkoutBtn.onclick = () => {
            alert('Checkout functionality would be implemented here! Total: $' + total.toFixed(2));
            cart = [];
            saveCart();
            updateCartDisplay();
            cartSidebar.classList.remove('active');
        };
    }
    
    // Add CSS for cart
    const cartStyle = document.createElement('style');
    cartStyle.textContent = `
        .cart-btn {
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: #8a4baf;
            color: white;
            border: none;
            border-radius: 50%;
            width: 60px;
            height: 60px;
            font-size: 24px;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(138, 75, 175, 0.3);
            z-index: 100;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
        }
        
        .cart-btn:hover {
            background: #5a2a7a;
            transform: scale(1.1);
        }
        
        .cart-count {
            position: absolute;
            top: -5px;
            right: -5px;
            background: #ffd166;
            color: #333;
            border-radius: 50%;
            width: 25px;
            height: 25px;
            font-size: 14px;
            font-weight: bold;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .cart-sidebar {
            position: fixed;
            top: 0;
            right: -400px;
            width: 350px;
            height: 100%;
            background: white;
            box-shadow: -5px 0 15px rgba(0,0,0,0.1);
            z-index: 1000;
            transition: right 0.3s;
            display: flex;
            flex-direction: column;
        }
        
        .cart-sidebar.active {
            right: 0;
        }
        
        .cart-header {
            padding: 20px;
            background: #f9f0ff;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid #eee;
        }
        
        .cart-header h3 {
            margin: 0;
            color: #5a2a7a;
        }
        
        .cart-close {
            background: none;
            border: none;
            font-size: 30px;
            cursor: pointer;
            color: #8a4baf;
        }
        
        .cart-items {
            flex: 1;
            padding: 20px;
            overflow-y: auto;
        }
        
        .cart-item {
            padding: 15px 0;
            border-bottom: 1px solid #eee;
        }
        
        .cart-item-info h4 {
            margin: 0 0 5px 0;
            color: #333;
        }
        
        .cart-item-actions {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-top: 10px;
        }
        
        .quantity-controls {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .qty-btn {
            width: 30px;
            height: 30px;
            border: 1px solid #ddd;
            background: white;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .qty-btn:hover {
            background: #f9f0ff;
        }
        
        .qty {
            min-width: 30px;
            text-align: center;
        }
        
        .remove-item {
            background: none;
            border: none;
            color: #e74c3c;
            cursor: pointer;
            font-size: 16px;
        }
        
        .cart-footer {
            padding: 20px;
            border-top: 1px solid #eee;
            background: #f9f0ff;
        }
        
        .cart-total {
            font-size: 20px;
            font-weight: bold;
            margin-bottom: 15px;
            color: #5a2a7a;
        }
        
        .checkout-btn {
            width: 100%;
        }
        
        .checkout-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }
        
        .empty-cart {
            text-align: center;
            color: #999;
            font-style: italic;
            padding: 40px 0;
        }
        
        .add-to-cart-btn {
            background: #ffd166;
            color: #333;
            border: none;
            padding: 8px 15px;
            border-radius: 20px;
            font-weight: 600;
            cursor: pointer;
            margin-top: 10px;
            display: flex;
            align-items: center;
            gap: 5px;
            transition: all 0.3s;
        }
        
        .add-to-cart-btn:hover {
            background: #f8b5d1;
            transform: translateY(-2px);
        }
        
        .menu-add-to-cart {
            background: #8a4baf;
            color: white;
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
        }
        
        .menu-add-to-cart:hover {
            background: #5a2a7a;
            transform: scale(1.1);
        }
    `;
    document.head.appendChild(cartStyle);
    
    // Initialize cart display
    updateCartDisplay();
}

// 6. Testimonial Slider
function initTestimonialSlider() {
    const testimonialContainer = document.querySelector('.testimonials-container');
    if (!testimonialContainer) return;
    
    const testimonials = testimonialContainer.querySelectorAll('.testimonial-card');
    if (testimonials.length <= 2) return;
    
    // Add slider controls
    const sliderHTML = `
        <div class="testimonial-controls">
            <button class="slider-prev"><i class="fas fa-chevron-left"></i></button>
            <div class="slider-dots"></div>
            <button class="slider-next"><i class="fas fa-chevron-right"></i></button>
        </div>
    `;
    
    testimonialContainer.insertAdjacentHTML('afterend', sliderHTML);
    
    // Create dots
    const dotsContainer = document.querySelector('.slider-dots');
    testimonials.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
        dot.setAttribute('data-index', index);
        dotsContainer.appendChild(dot);
    });
    
    // Slider state
    let currentIndex = 0;
    const totalSlides = testimonials.length;
    
    // Show slide function
    function showSlide(index) {
        testimonials.forEach((testimonial, i) => {
            testimonial.style.display = Math.abs(i - index) <= 1 ? 'block' : 'none';
            testimonial.style.opacity = i === index ? '1' : '0.6';
            testimonial.style.transform = i === index ? 'scale(1.05)' : 'scale(0.95)';
            testimonial.style.transition = 'all 0.3s';
        });
        
        // Update dots
        document.querySelectorAll('.slider-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        
        currentIndex = index;
    }
    
    // Event listeners
    document.querySelector('.slider-prev').addEventListener('click', () => {
        let newIndex = currentIndex - 1;
        if (newIndex < 0) newIndex = totalSlides - 1;
        showSlide(newIndex);
    });
    
    document.querySelector('.slider-next').addEventListener('click', () => {
        let newIndex = currentIndex + 1;
        if (newIndex >= totalSlides) newIndex = 0;
        showSlide(newIndex);
    });
    
    // Dot click events
    document.querySelectorAll('.slider-dot').forEach(dot => {
        dot.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            showSlide(index);
        });
    });
    
    // Auto slide every 5 seconds
    let slideInterval = setInterval(() => {
        let newIndex = currentIndex + 1;
        if (newIndex >= totalSlides) newIndex = 0;
        showSlide(newIndex);
    }, 5000);
    
    // Pause on hover
    testimonialContainer.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    testimonialContainer.addEventListener('mouseleave', () => {
        slideInterval = setInterval(() => {
            let newIndex = currentIndex + 1;
            if (newIndex >= totalSlides) newIndex = 0;
            showSlide(newIndex);
        }, 5000);
    });
    
    // Add CSS for slider
    const sliderStyle = document.createElement('style');
    sliderStyle.textContent = `
        .testimonial-controls {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 20px;
            margin-top: 30px;
        }
        
        .slider-prev, .slider-next {
            background: #8a4baf;
            color: white;
            border: none;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
        }
        
        .slider-prev:hover, .slider-next:hover {
            background: #5a2a7a;
            transform: scale(1.1);
        }
        
        .slider-dots {
            display: flex;
            gap: 10px;
        }
        
        .slider-dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            border: none;
            background: #ddd;
            cursor: pointer;
            transition: all 0.3s;
        }
        
        .slider-dot.active {
            background: #8a4baf;
            transform: scale(1.2);
        }
    `;
    document.head.appendChild(sliderStyle);
    
    // Initialize first slide
    showSlide(0);
}

// 7. Scroll Animations
function initScrollAnimations() {
    // Add reveal class to elements
    const revealElements = document.querySelectorAll('.feature-card, .product-card, .testimonial-card, .team-member, .menu-category');
    revealElements.forEach(el => {
        el.classList.add('reveal');
    });
    
    // Check if element is in viewport
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8
        );
    }
    
    // Handle scroll
    function handleScrollAnimation() {
        revealElements.forEach(el => {
            if (isElementInViewport(el)) {
                el.classList.add('active');
            }
        });
    }
    
    // Add scroll event listener
    window.addEventListener('scroll', handleScrollAnimation);
    
    // Initial check
    handleScrollAnimation();
    
    // Add CSS for reveal animation
    const revealStyle = document.createElement('style');
    revealStyle.textContent = `
        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(revealStyle);
}

// 8. Theme Toggle
function initThemeToggle() {
    // Create theme toggle button
    const themeToggleHTML = `
        <button class="theme-toggle" id="themeToggle">
            <i class="fas fa-moon"></i>
        </button>
    `;
    
    document.body.insertAdjacentHTML('beforeend', themeToggleHTML);
    
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme or prefer-color-scheme
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('sweetEthiopiaTheme');
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark-theme');
        themeIcon.className = 'fas fa-sun';
    }
    
    // Toggle theme
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        
        if (document.body.classList.contains('dark-theme')) {
            themeIcon.className = 'fas fa-sun';
            localStorage.setItem('sweetEthiopiaTheme', 'dark');
        } else {
            themeIcon.className = 'fas fa-moon';
            localStorage.setItem('sweetEthiopiaTheme', 'light');
        }
    });
    
    // Add CSS for theme toggle and dark theme
    const themeStyle = document.createElement('style');
    themeStyle.textContent = `
        .theme-toggle {
            position: fixed;
            bottom: 100px;
            right: 30px;
            background: #8a4baf;
            color: white;
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            font-size: 20px;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 100;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
        }
        
        .theme-toggle:hover {
            background: #5a2a7a;
            transform: rotate(30deg);
        }
        
        /* Dark theme styles */
        body.dark-theme {
            background-color: #121212;
            color: #e0e0e0;
        }
        
        body.dark-theme .header {
            background-color: #1e1e1e;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        }
        
        body.dark-theme .feature-card,
        body.dark-theme .product-card,
        body.dark-theme .testimonial-card,
        body.dark-theme .team-member,
        body.dark-theme .menu-category,
        body.dark-theme .contact-form {
            background-color: #1e1e1e;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        }
        
        body.dark-theme .footer {
            background-color: #0a0a0a;
        }
        
        body.dark-theme .products {
            background-color: #1a1a1a;
        }
        
        body.dark-theme .section-title,
        body.dark-theme h1,
        body.dark-theme h2,
        body.dark-theme h3,
        body.dark-theme .feature-card h3,
        body.dark-theme .product-info h3 {
            color: #f8b5d1;
        }
        
        body.dark-theme .desktop-nav a,
        body.dark-theme .mobile-nav a {
            color: #e0e0e0;
        }
        
        body.dark-theme .cart-sidebar,
        body.dark-theme .cart-header,
        body.dark-theme .cart-footer {
            background-color: #1e1e1e;
            color: #e0e0e0;
        }
        
        body.dark-theme .cart-header {
            border-bottom-color: #333;
        }
        
        body.dark-theme .cart-footer {
            border-top-color: #333;
        }
        
        body.dark-theme .filter-btn {
            background: #1e1e1e;
            color: #8a4baf;
            border-color: #8a4baf;
        }
        
        body.dark-theme .filter-btn.active {
            background: #8a4baf;
            color: white;
        }
    `;
    document.head.appendChild(themeStyle);
}

// 9. Newsletter Signup
function initNewsletterSignup() {
    // Create newsletter signup in footer
    const newsletterHTML = `
        <div class="newsletter-signup">
            <h3>Sweet Updates</h3>
            <p>Subscribe to get news about new products and special offers!</p>
            <form class="newsletter-form" id="newsletterForm">
                <input type="email" placeholder="Your email address" required>
                <button type="submit" class="btn">Subscribe</button>
            </form>
            <p class="newsletter-note">We respect your privacy. Unsubscribe at any time.</p>
        </div>
    `;
    
    const footerAbout = document.querySelector('.footer-about');
    if (footerAbout) {
        footerAbout.insertAdjacentHTML('beforeend', newsletterHTML);
        
        // Newsletter form submission
        const newsletterForm = document.getElementById('newsletterForm');
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (isValidEmail(email)) {
                // Simulate subscription
                showNotification('Thank you for subscribing to our newsletter!');
                this.reset();
                
                // In a real app, send to server
                console.log('Newsletter subscription:', email);
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    }
}

// Notification function
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style notification
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '8px';
    notification.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
    notification.style.zIndex = '2000';
    notification.style.fontWeight = '500';
    notification.style.maxWidth = '300px';
    notification.style.animation = 'slideIn 0.3s ease';
    
    if (type === 'success') {
        notification.style.backgroundColor = '#d4edda';
        notification.style.color = '#155724';
        notification.style.borderLeft = '4px solid #155724';
    } else {
        notification.style.backgroundColor = '#f8d7da';
        notification.style.color = '#721c24';
        notification.style.borderLeft = '4px solid #721c24';
    }
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
    
    // Add animation keyframes if not already present
    if (!document.querySelector('#notification-animations')) {
        const animationStyle = document.createElement('style');
        animationStyle.id = 'notification-animations';
        animationStyle.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(animationStyle);
    }
}