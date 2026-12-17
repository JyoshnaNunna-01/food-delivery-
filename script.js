// ============================================
// FRESH FOOD - JavaScript Application
// Complete functionality for food delivery app
// ============================================

// ============================================
// FOOD ITEMS DATABASE
// ============================================

const foodItems = [
    // Pizza Category
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 399,
        rating: 4.5,
        description: "Classic pizza with fresh mozzarella and basil",
        image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=300&h=300&fit=crop"
    },
    {
        id: 2,
        name: "Pepperoni Pizza",
        category: "Pizza",
        price: 449,
        rating: 4.7,
        description: "Delicious pizza loaded with pepperoni and cheese",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07f4ee?w=300&h=300&fit=crop"
    },
    {
        id: 3,
        name: "Veggie Supreme",
        category: "Pizza",
        price: 379,
        rating: 4.3,
        description: "Fresh vegetables with mozzarella and sauce",
        image: "https://images.unsplash.com/photo-1511689915169-34f6b90fd2af?w=300&h=300&fit=crop"
    },

    // Burgers Category
    {
        id: 4,
        name: "Classic Cheeseburger",
        category: "Burgers",
        price: 299,
        rating: 4.4,
        description: "Juicy beef patty with cheddar cheese and toppings",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=300&fit=crop"
    },
    {
        id: 5,
        name: "Bacon Burger",
        category: "Burgers",
        price: 349,
        rating: 4.6,
        description: "Crispy bacon with grilled beef and special sauce",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300&h=300&fit=crop"
    },
    {
        id: 6,
        name: "Mushroom Swiss Burger",
        category: "Burgers",
        price: 329,
        rating: 4.5,
        description: "Sautéed mushrooms with Swiss cheese and beef",
        image: "https://images.unsplash.com/photo-1561160119-bfdfd7d7c8f5?w=300&h=300&fit=crop"
    },

    // Biryani Category
    {
        id: 7,
        name: "Chicken Biryani",
        category: "Biryani",
        price: 399,
        rating: 4.6,
        description: "Aromatic basmati rice with tender chicken pieces",
        image: "https://images.unsplash.com/photo-1631292784640-7b06b5ff570e?w=300&h=300&fit=crop"
    },
    {
        id: 8,
        name: "Mutton Biryani",
        category: "Biryani",
        price: 499,
        rating: 4.7,
        description: "Slow-cooked mutton with fragrant biryani spices",
        image: "https://images.unsplash.com/photo-1645112411341-6c4ee32d05da?w=300&h=300&fit=crop"
    },
    {
        id: 9,
        name: "Veggie Biryani",
        category: "Biryani",
        price: 299,
        rating: 4.4,
        description: "Mixed vegetables with aromatic basmati rice",
        image: "https://images.unsplash.com/photo-1631292784641-91cd7e85e6ac?w=300&h=300&fit=crop"
    },

    // Pasta Category
    {
        id: 10,
        name: "Spaghetti Carbonara",
        category: "Pasta",
        price: 349,
        rating: 4.5,
        description: "Creamy pasta with bacon and parmesan cheese",
        image: "https://images.unsplash.com/photo-1612874742237-6526221fcf0f?w=300&h=300&fit=crop"
    },
    {
        id: 11,
        name: "Penne Arrabbiata",
        category: "Pasta",
        price: 329,
        rating: 4.4,
        description: "Spicy tomato sauce with penne pasta and garlic",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&h=300&fit=crop"
    },
    {
        id: 12,
        name: "Fettuccine Alfredo",
        category: "Pasta",
        price: 379,
        rating: 4.6,
        description: "Creamy Alfredo sauce with fettuccine and garlic",
        image: "https://images.unsplash.com/photo-1621996346597-e9a347e2b24f?w=300&h=300&fit=crop"
    },

    // Desserts Category
    {
        id: 13,
        name: "Chocolate Cake",
        category: "Desserts",
        price: 199,
        rating: 4.7,
        description: "Rich and moist chocolate cake with frosting",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop"
    },
    {
        id: 14,
        name: "Cheesecake",
        category: "Desserts",
        price: 249,
        rating: 4.8,
        description: "Creamy cheesecake with graham cracker crust",
        image: "https://images.unsplash.com/photo-1606312519331-379a858e3cb7?w=300&h=300&fit=crop"
    },
    {
        id: 15,
        name: "Brownie",
        category: "Desserts",
        price: 149,
        rating: 4.6,
        description: "Fudgy chocolate brownie served warm",
        image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=300&h=300&fit=crop"
    },

    // Drinks Category
    {
        id: 16,
        name: "Mango Shake",
        category: "Drinks",
        price: 99,
        rating: 4.5,
        description: "Freshly blended mango with ice cream",
        image: "https://images.unsplash.com/photo-1590080876878-5a63bc41d1eb?w=300&h=300&fit=crop"
    },
    {
        id: 17,
        name: "Iced Coffee",
        category: "Drinks",
        price: 129,
        rating: 4.6,
        description: "Chilled coffee with ice and cream",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300&h=300&fit=crop"
    },
    {
        id: 18,
        name: "Lemonade",
        category: "Drinks",
        price: 79,
        rating: 4.4,
        description: "Fresh lemon juice with ice and mint",
        image: "https://images.unsplash.com/photo-1605152864856-ba2b93c3app?w=300&h=300&fit=crop"
    }
];

// ============================================
// APPLICATION STATE
// ============================================

let cart = [];
let currentFilter = "All";
let currentSearch = "";

// ============================================
// INITIALIZE APPLICATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    renderFoodItems(foodItems);
    setupEventListeners();
    updateCartBadge();
});

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Scroll to section
            const sectionId = this.getAttribute('data-section');
            const section = document.getElementById(sectionId);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Cart icon button
    const cartIconBtn = document.querySelector('.cart-icon-btn');
    cartIconBtn.addEventListener('click', function() {
        const section = document.getElementById('cart');
        section.scrollIntoView({ behavior: 'smooth' });
    });
}

// ============================================
// RENDER FOOD ITEMS
// ============================================

function renderFoodItems(items) {
    const foodGrid = document.getElementById('foodGrid');
    const noResults = document.getElementById('noResults');

    if (items.length === 0) {
        foodGrid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';
    foodGrid.innerHTML = '';

    items.forEach(food => {
        const foodCard = document.createElement('div');
        foodCard.className = 'food-card';
        foodCard.innerHTML = `
            <img src="${food.image}" alt="${food.name}" class="food-image">
            <div class="food-info">
                <h3 class="food-name">${food.name}</h3>
                <p class="food-description">${food.description}</p>
                <div class="food-rating">
                    <span class="food-stars">${'⭐'.repeat(Math.floor(food.rating))}</span>
                    <span>${food.rating}</span>
                </div>
                <p class="food-price">₹${food.price}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${food.id})">Add to Cart</button>
            </div>
        `;
        foodGrid.appendChild(foodCard);
    });
}

// ============================================
// FILTER BY CATEGORY
// ============================================

function filterByCategory(category) {
    currentFilter = category;
    currentSearch = "";
    document.getElementById('searchInput').value = "";

    // Update filter button active state
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        if (btn.textContent.trim() === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Filter items
    const filtered = category === 'All' 
        ? foodItems 
        : foodItems.filter(item => item.category === category);

    renderFoodItems(filtered);
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================

function handleSearch() {
    const searchInput = document.getElementById('searchInput');
    currentSearch = searchInput.value.toLowerCase();
    currentFilter = "All";

    // Remove active class from filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => btn.classList.remove('active'));
    document.querySelector('.filter-btn').classList.add('active');

    // Filter items by search
    let filtered = foodItems.filter(item => 
        item.name.toLowerCase().includes(currentSearch) ||
        item.description.toLowerCase().includes(currentSearch) ||
        item.category.toLowerCase().includes(currentSearch)
    );

    renderFoodItems(filtered);
}

// ============================================
// ADD TO CART
// ============================================

function addToCart(foodId) {
    const food = foodItems.find(item => item.id === foodId);
    if (!food) return;

    // Check if item already in cart
    const existingItem = cart.find(item => item.id === foodId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCartBadge();
    showNotification(`${food.name} added to cart!`);
    renderCart();
}

// ============================================
// REMOVE FROM CART
// ============================================

function removeFromCart(foodId) {
    cart = cart.filter(item => item.id !== foodId);
    updateCartBadge();
    renderCart();
    showNotification('Item removed from cart');
}

// ============================================
// INCREASE QUANTITY
// ============================================

function increaseQuantity(foodId) {
    const item = cart.find(item => item.id === foodId);
    if (item) {
        item.quantity += 1;
        renderCart();
    }
}

// ============================================
// DECREASE QUANTITY
// ============================================

function decreaseQuantity(foodId) {
    const item = cart.find(item => item.id === foodId);
    if (item && item.quantity > 1) {
        item.quantity -= 1;
        renderCart();
    }
}

// ============================================
// RENDER CART
// ============================================

function renderCart() {
    const cartItemsDiv = document.getElementById('cartItems');
    const emptyCartMessage = document.getElementById('emptyCartMessage');
    const cartSummary = document.getElementById('cartSummary');

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '';
        emptyCartMessage.style.display = 'block';
        cartSummary.style.display = 'none';
        return;
    }

    emptyCartMessage.style.display = 'none';
    cartSummary.style.display = 'block';

    cartItemsDiv.innerHTML = '';
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price} each</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">−</button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                <span style="min-width: 80px; font-weight: bold; color: #dc2626;">₹${itemTotal}</span>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        cartItemsDiv.appendChild(cartItem);
    });

    updateCartSummary();
}

// ============================================
// UPDATE CART SUMMARY (TOTALS)
// ============================================

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = subtotal > 0 ? 50 : 0;
    const total = subtotal + deliveryFee;

    document.getElementById('subtotal').textContent = `₹${subtotal}`;
    document.getElementById('deliveryFee').textContent = `₹${deliveryFee}`;
    document.getElementById('totalPrice').textContent = `₹${total}`;
}

// ============================================
// UPDATE CART BADGE
// ============================================

function updateCartBadge() {
    const cartBadge = document.getElementById('cartBadge');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
}

// ============================================
// SCROLL TO MENU
// ============================================

function scrollToMenu() {
    const menuSection = document.getElementById('menu');
    menuSection.scrollIntoView({ behavior: 'smooth' });
}

// ============================================
// CHECKOUT FUNCTIONALITY
// ============================================

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }

    const checkoutModal = document.getElementById('checkoutModal');
    checkoutModal.style.display = 'flex';
}

function closeCheckout() {
    const checkoutModal = document.getElementById('checkoutModal');
    checkoutModal.style.display = 'none';
}

// ============================================
// SUBMIT ORDER
// ============================================

function submitOrder(e) {
    e.preventDefault();

    // Get form values
    const customerName = document.getElementById('customerName').value;
    const phoneNumber = document.getElementById('phoneNumber').value;
    const deliveryAddress = document.getElementById('deliveryAddress').value;
    const paymentMethod = document.getElementById('paymentMethod').value;

    // Validate form
    if (!customerName || !phoneNumber || !deliveryAddress || !paymentMethod) {
        showNotification('Please fill in all fields!');
        return;
    }

    // Validate phone number (10 digits)
    if (phoneNumber.length !== 10 || isNaN(phoneNumber)) {
        showNotification('Phone number must be 10 digits!');
        return;
    }

    // Create order summary
    const orderTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 50;
    
    // Show success message
    closeCheckout();
    showSuccessModal(customerName, orderTotal);

    // Reset form
    document.getElementById('checkoutForm').reset();

    // Clear cart
    cart = [];
    updateCartBadge();
    renderCart();
}

// ============================================
// SUCCESS MODAL
// ============================================

function showSuccessModal(customerName, orderTotal) {
    const successMessage = document.getElementById('successMessage');
    successMessage.innerHTML = `
        <strong>Thank you, ${customerName}!</strong><br>
        Your order has been placed successfully!<br>
        Order Total: <strong>₹${orderTotal}</strong>
    `;

    const successModal = document.getElementById('successModal');
    successModal.style.display = 'flex';
}

function closeSuccessModal() {
    const successModal = document.getElementById('successModal');
    successModal.style.display = 'none';

    // Navigate to home
    const homeSection = document.getElementById('home');
    homeSection.scrollIntoView({ behavior: 'smooth' });
}

// ============================================
// NOTIFICATION TOAST
// ============================================

function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// ============================================
// MODAL CLOSE ON OUTSIDE CLICK
// ============================================

window.addEventListener('click', function(event) {
    const checkoutModal = document.getElementById('checkoutModal');
    const successModal = document.getElementById('successModal');

    if (event.target === checkoutModal) {
        closeCheckout();
    }
    if (event.target === successModal) {
        closeSuccessModal();
    }
});

// ============================================
// END OF JAVASCRIPT
// ============================================
