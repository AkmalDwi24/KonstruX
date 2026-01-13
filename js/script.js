// Products Data
const products = [
    { id: 1, name: 'Semen monokwar 50kg', price: 65000, category: 'semen', unit: 'sak', image: 'assets/monokwar.jpeg' },
    { id: 2, name: 'Semen Tonasa 40kg', price: 52000, category: 'semen', unit: 'sak', image: 'assets/Tonasa.jpeg' },
    { id: 3, name: 'Wastafel', price: 350000, category: 'besi', unit: '/item', image: 'assets/wastafel.jpeg' },
    { id: 4, name: 'Pasir Pasang', price: 300000, category: 'batu', unit: 'kubik', image: 'assets/Ppasang.jpg' },
    { id: 5, name: 'Batu Split', price: 400000, category: 'batu', unit: 'kubik', icon: '🪨' },
    { id: 6, name: 'Bata Merah', price: 800, category: 'batu', unit: 'buah', icon: '🧱' },
    { id: 7, name: 'Besi Beton 10mm', price: 85000, category: 'besi', unit: 'batang', icon: '⚙️' },
    { id: 8, name: 'Besi Beton 12mm', price: 120000, category: 'besi', unit: 'batang', icon: '⚙️' },
    { id: 9, name: 'Kawat Beton', price: 95000, category: 'besi', unit: 'kg', image: 'assets/Kbeton.jpg' },
    { id: 10, name: 'Cat avitex', price: 450000, category: 'cat', unit: 'pail', image: 'assets/avitex.jpg' },
    { id: 11, name: 'Cat Kayu Propan 1kg', price: 85000, category: 'cat', unit: 'kaleng', image: 'assets/propan.jpeg' },
    { id: 12, name: 'Kayu Meranti 4x6', price: 45000, category: 'kayu', unit: 'batang', icon: '🪵' },
    { id: 13, name: 'Triplek 9mm', price: 120000, category: 'kayu', unit: 'lembar', image: 'assets/Triplek.jpg' },
    { id: 14, name: 'Genteng Beton', price: 8500, category: 'batu', unit: 'buah', icon: '🏠' },
    { id: 15, name: 'Pipa PVC 3 inch', price: 85000, category: 'besi', unit: 'batang', icon: '🔧' }
];

let cart = [];
let currentCategory = 'all';

// Initialize
function init() {
    displayProducts(products);
    updateCartCount();
}

// Display Products
function displayProducts(productsToShow) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = productsToShow.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">${formatPrice(product.price)}</div>
                <div class="product-unit">Per ${product.unit}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Tambah ke Keranjang
                </button>
            </div>
        </div>
    `).join('');
}

// Format Price
function formatPrice(price) {
    return 'Rp ' + price.toLocaleString('id-ID');
}

// Filter Category
function filterCategory(category) {
    currentCategory = category;
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => card.classList.remove('active'));
    event.target.closest('.category-card').classList.add('active');

    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

// Search Products
function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm) || 
        p.category.toLowerCase().includes(searchTerm)
    );
    displayProducts(filtered);
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    
    // Animation feedback
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => cartIcon.style.transform = 'scale(1)', 300);
}

// Update Cart Count
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Toggle Cart Modal
function toggleCart() {
    const modal = document.getElementById('cartModal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
    if (modal.style.display === 'block') {
        displayCart();
    }
}

// Display Cart
function displayCart() {
    const cartView = document.getElementById('cartView');
    const checkoutForm = document.getElementById('checkoutForm');
    const successMessage = document.getElementById('successMessage');
    
    cartView.style.display = 'block';
    checkoutForm.style.display = 'none';
    successMessage.style.display = 'none';

    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Keranjang Kosong</h3>
                <p>Belum ada produk di keranjang Anda</p>
            </div>
        `;
        document.getElementById('cartSummary').innerHTML = '';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">${formatPrice(item.price)} / ${item.unit}</div>
        </div>
            <div class="quantity-control">
            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
            <span style="min-width: 30px; text-align: center; font-weight: bold;">${item.quantity}</span>
            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
</div>
`).join('');
displayCartSummary();
}
// Display Cart Summary
function displayCartSummary() {
const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
const shipping = subtotal > 0 ? 50000 : 0;
const total = subtotal + shipping;
document.getElementById('cartSummary').innerHTML = `
    <div class="cart-summary">
        <div class="summary-row">
            <span>Subtotal:</span>
            <span>${formatPrice(subtotal)}</span>
        </div>
        <div class="summary-row">
            <span>Ongkos Kirim:</span>
            <span>${formatPrice(shipping)}</span>
        </div>
        <div class="summary-row total">
            <span>Total:</span>
            <span>${formatPrice(total)}</span>
        </div>
        <button class="checkout-btn" onclick="proceedToCheckout()">
            <i class="fas fa-credit-card"></i> Lanjut ke Pembayaran
        </button>
    </div>
`;
}
// Update Quantity
function updateQuantity(productId, change) {
const item = cart.find(i => i.id === productId);
if (item) {
item.quantity += change;
if (item.quantity <= 0) {
removeFromCart(productId);
} else {
updateCartCount();
displayCart();
}
}
}
// Remove from Cart
function removeFromCart(productId) {
cart = cart.filter(item => item.id !== productId);
updateCartCount();
displayCart();
}
// Proceed to Checkout
function proceedToCheckout() {
if (cart.length === 0) return;
document.getElementById('cartView').style.display = 'none';
document.getElementById('checkoutForm').style.display = 'block';

const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
const shipping = 50000;
const total = subtotal + shipping;

document.getElementById('checkoutSubtotal').textContent = formatPrice(subtotal);
document.getElementById('checkoutShipping').textContent = formatPrice(shipping);
document.getElementById('checkoutTotal').textContent = formatPrice(total);
}
// Back to Cart
function backToCart() {
document.getElementById('cartView').style.display = 'block';
document.getElementById('checkoutForm').style.display = 'none';
}
// Select Payment Method
function selectPayment(method) {
document.querySelectorAll('.payment-option').forEach(opt => {
opt.classList.remove('selected');
});
event.target.closest('.payment-option').classList.add('selected');
document.getElementById('paymentMethod').value = method;
}
// Close Success Message
function closeSuccessMessage() {
toggleCart();
document.getElementById('successMessage').style.display = 'none';
document.getElementById('cartView').style.display = 'block';
}
// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
init();
// Handle Order Form Submit
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const paymentMethod = document.getElementById('paymentMethod').value;
    if (!paymentMethod) {
        alert('Silakan pilih metode pembayaran');
        return;
    }

    // Generate order number
    const orderNumber = 'BJ' + Date.now().toString().slice(-8);
    document.getElementById('orderNumber').textContent = orderNumber;

    // Show success message
    document.getElementById('checkoutForm').style.display = 'none';
    document.getElementById('successMessage').style.display = 'block';

    // Clear cart
    cart = [];
    updateCartCount();

    // Reset form
    document.getElementById('orderForm').reset();
    document.querySelectorAll('.payment-option').forEach(opt => {
        opt.classList.remove('selected');
    });
});

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('cartModal');
    if (event.target === modal) {
        toggleCart();
    }
}
});