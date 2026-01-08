// Sample product data
const products = [
    {
        id: 1,
        name: "Samsung Galaxy S24 Ultra",
        brand: "Samsung",
        price: 15000000,
        condition: "Baru",
        specs: "RAM 12GB, Storage 256GB, Kamera 200MP",
        rating: 4.8,
        image: "samsung.jpeg"
    },
    {
        id: 2,
        name: "iPhone 13 ",
        brand: "Apple",
        price: 9000000,
        condition: "Baru",
        specs: "RAM 4GB, Storage 256GB, Kamera 48MP",
        rating: 4.9,
        image: "ip.jpeg"
    },
    {
        id: 3,
        name: "Xiaomi 15t",
        brand: "Xiaomi",
        price: 5000000,
        condition: "Baru",
        specs: "RAM 8GB, Storage 256GB, Kamera 50MP",
        rating: 4.6,
        image: "xiaomi.jpeg"
    },
    {
        id: 4,
        name: "Oppo Reno 4",
        brand: "Oppo",
        price: 2000000,
        condition: "seken",
        specs: "RAM 4GB, Storage 64GB, Kamera 50MP",
        rating: 4.5,
        image: "oppo.jpeg"
    },
    {
        id: 5,
        name: "Vivo y12",
        brand: "Vivo",
        price: 1000000,
        condition: "seken",
        specs: "RAM 2GB, Storage 32GB, Kamera 50MP",
        rating: 4.4,
        image: "vivo.jpeg"
    },
    {
        id: 6,
        name: "Huawei Mate XT Fold 3",
        brand: "Huawei",
        price: 25000000,
        condition: "seken",
        specs: "RAM 8GB, Storage 128GB, Kamera 50MP",
        rating: 4.2,
        image: "huawei.jpeg"
    }
];

// Utility functions
function formatCurrency(amount) {
    return 'Rp ' + amount.toLocaleString('id-ID');
}

function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

function filterProducts(brand = '', minPrice = 0, maxPrice = Infinity, condition = '') {
    return products.filter(product => {
        const matchesBrand = !brand || product.brand === brand;
        const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
        const matchesCondition = !condition || product.condition === condition;
        return matchesBrand && matchesPrice && matchesCondition;
    });
}

function searchProducts(query) {
    const lowerQuery = query.toLowerCase();
    return products.filter(product =>
        product.name.toLowerCase().includes(lowerQuery) ||
        product.brand.toLowerCase().includes(lowerQuery) ||
        product.specs.toLowerCase().includes(lowerQuery)
    );
}

// Cart functions
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productId) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        const product = getProductById(productId);
        if (product) {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
    }

    saveCart(cart);
    alert('Produk berhasil ditambahkan ke keranjang!');
}

function updateQuantity(productId, newQuantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === parseInt(productId));

    if (item) {
        item.quantity = parseInt(newQuantity);
        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        saveCart(cart);
    }
}

function removeFromCart(productId) {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== parseInt(productId));
    saveCart(updatedCart);
}

function getTotalPrice() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Authentication functions
function registerUser(name, email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        return false;
    }

    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    return true;
}

function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(user => user.email === email && user.password === password);

    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        return true;
    }
    return false;
}

function logoutUser() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

function checkAuth() {
    const user = getCurrentUser();
    if (!user && !window.location.pathname.includes('login.html') && !window.location.pathname.includes('register.html')) {
        window.location.href = 'login.html';
    }
    return user;
}

function addLogoutButton() {
    const user = getCurrentUser();
    if (user) {
        const nav = document.querySelector('nav');
        if (nav) {
            const logoutBtn = document.createElement('a');
            logoutBtn.href = '#';
            logoutBtn.textContent = 'Logout';
            logoutBtn.onclick = logoutUser;
            nav.appendChild(logoutBtn);
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    addLogoutButton();
});
