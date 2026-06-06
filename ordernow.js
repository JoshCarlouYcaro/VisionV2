// Data ng 13 Products
const products = [
    { id: 1, name: "FVHS Abundance Magnet Ring", price: 969, cover: "prod1.png", images: ['prod11.png', 'prod12.png', 'prod13.png'], desc:"", info: "Gold Color, Elegant Design, Perfect for Everyday Wear, Ideal for Gift" },
    { id: 2, name: "FVHS Healing Painting", price: 15525, cover: "prod20.png", images: ['prod21.png', 'prod23.png', 'prod22.png'], desc: "Positive energy.", info: "Big Size For Intentional Space" },
    { id: 3, name: "FVHS Luminara Essence", price: 2192, cover: "prod3.png", images: ['prod31.png', 'prod32.png', 'prod33.png'], desc: "", info: "Nunu Collection Luminara Essence Personalized Cosmic Perfume Spray Based on Akashic Strenghts Passion Sun Sign & Jupiter Blueprints." },
    { id: 4, name: "FVHS Published Books", price: 5555, cover: "prod4.png", images: ['prod40.png','prod41.png'], desc: "", info: "The Power of E." },
    { id: 5, name: "FVHS Triple Protection Bracelet", price: 3333, cover: "prod5.png", images: ['prod51.png'], desc: "", info: "Your real & raw crystal bracelet shield from harm, evil eye, energy-vampires" },
    { id: 6, name: "FVHS Real & Raw Carnelian Bracelet", price: 3303, cover: "prod60.png", images: ['prod61.png'], desc: "", info: "Natural Stone Jewelry for Women, Handcrafted with Smooth, Polished Beads" },
    { id: 7, name: "FVHS Real & Raw Amber Bracelet", price: 3303, cover: "prod70.png", images: ['prod71.png'], desc: "", info: "Vibrant Red Color Handcrafted Design Perfect for Jewelry Enthusiasts High-Quality Craftsmanship" },
    { id: 8, name: "FVHS Real & Raw Citrine Bracelet", price: 3303, cover: "prod80.png", images: ['prod81.png'], desc: "", info: "For Money Blessing-Natural Stone Jewelry" },
    { id: 9, name: "FVHS Triple Intention Manifestation Candle", price: 1969, cover: "prod90.png", images: ['prod91.png'], desc: "", info: "With Green Tassel and Gold Accents for Rituals and Ceremonies" },
    { id: 10, name: "FVHS Healing Painting", price: 8858, cover: "prod101.png", images: ['prod103.png', 'prod100.png', 'prod104.png'], desc: "", info: "Small Size For Intentional Space" },
    { id: 11, name: "FVHS Luminara Charka Perfume", price: 1969, cover: "prod110.png", images: ['prod111.png'], desc: "", info: "Handcrafted by Miss Rhee - Based on Moon Sign & Chakra-Positive Luck & Blessing" },
    { id: 12, name: "FVHS Premium Mist", price: 969, cover: "prod120.png", images: ['prod121.png', 'prod122.png','prod123.png'], desc: "", info: "For Cleansing Manifestation" },
    { id: 13, name: "FVHS Published Books", price: 5555, cover: "prod130.png", images: ['prod41.png'], desc: "", info: "Spiritual Osmosis" }
];

let cart = [];
let currentSlide = 0;
let currentProductImages = [];

// 1. Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    let existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartDisplay();
}

function changeQty(productId, delta) {
    let item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
        updateCartDisplay();
    }
}

function updateCartDisplay() {
    let list = document.getElementById('cart-items-list');
    let totalEl = document.getElementById('cart-total');
    
    list.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span style="font-weight:bold;">${item.name}</span>
            <div style="display:flex; align-items:center;">
                <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                <span class="qty-display">${item.quantity}</span>
                <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join('');
    
    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalEl.innerText = total.toLocaleString();
    
    // Update count icon
    document.getElementById('cart-count').innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

// Hanapin ang lumang function na ito sa ordernow.js at palitan:
function checkout() {
    if(cart.length === 0) return alert("Cart is empty!");
    
    // I-save ang cart para mabasa ng checkout page
    localStorage.setItem('myCart', JSON.stringify(cart));
    
    // Redirect sa checkout page
    window.location.href = 'checkout.html';
}
// 2. Overlay & Slider Functions
function openOverlay(productId) {
    const product = products.find(p => p.id === productId);
    currentProductImages = product.images;
    currentSlide = 0;
    
    document.getElementById('main-slider-img').src = currentProductImages[0];
    document.getElementById('modal-title').innerText = product.name;
    document.getElementById('modal-desc').innerText = product.desc;
    document.getElementById('product-overlay').classList.add('active');
}

function closeOverlay() {
    document.getElementById('product-overlay').classList.remove('active');
}

function moveSlide(step) {
    currentSlide = (currentSlide + step + currentProductImages.length) % currentProductImages.length;
    document.getElementById('main-slider-img').src = currentProductImages[currentSlide];
}

// 3. Rendering Products
function renderProducts() {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = ''; 

    products.forEach(p => {
       grid.innerHTML += `
            <div class="product-card">
                <div class="product-content">
                    <div class="image-container">
                        <img src="${p.cover}" alt="${p.name}">
                        <div class="image-text-overlay">
                            <h3>${p.name}</h3>
                            <p>${p.info}</p>
                        </div>
                    </div>
                </div>

                <div class="product-footer">
                    <p class="price">₱${p.price.toLocaleString()}.00</p>
                    <div class="product-actions">
                        <button class="cart-btn" onclick="addToCart(${p.id})">
                            <i class="ph ph-shopping-cart-simple"></i>
                        </button>
                        <div class="divider"></div>
                        <button class="details-btn" onclick="openOverlay(${p.id})">
                            <i class="ph ph-question-mark"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

renderProducts();