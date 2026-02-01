const menuData = [
    { id: 1, name: "Kopi Kenangan Mantan", price: 18000, cat: "Kopi Mantan", img: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=300" },
    { id: 2, name: "Dua Shot Iced Shaken", price: 24000, cat: "Kopi Mantan", img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=300" },
    { id: 3, name: "Roti Cokelat Klasik", price: 12000, cat: "Roti", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300" }
];

let cart = [];
let discount = 1.0; 
let userName = "User Name";

// 1. Inisialisasi
function init() {
    renderMenu("Terlaris");
    document.getElementById('display-name').innerText = userName;
}

// 2. Render Menu
function renderMenu(filter) {
    const list = document.getElementById('menu-list');
    const filtered = filter === "Terlaris" ? menuData : menuData.filter(m => m.cat === filter);
    list.innerHTML = filtered.map(m => `
        <div class="menu-card">
            <img src="${m.img}">
            <div class="menu-info">
                <h4>${m.name}</h4>
                <span class="menu-price">Rp ${m.price.toLocaleString()}</span>
                <button class="add-btn" onclick="addToCart(${m.id})">Tambah</button>
            </div>
        </div>
    `).join('');
}

// 3. Logika Keranjang & Pesanan
window.addToCart = (id) => {
    const item = menuData.find(m => m.id === id);
    cart.push(item);
    updateCartUI();
};

function updateCartUI() {
    const btn = document.getElementById('cart-btn');
    const totalEl = document.getElementById('cart-total-price');
    const countEl = document.getElementById('cart-count');
    
    if(cart.length > 0) {
        btn.style.display = 'flex';
        let total = cart.reduce((sum, item) => sum + item.price, 0) * discount;
        totalEl.innerText = `Rp ${total.toLocaleString()}`;
        countEl.innerText = cart.length;
    }
}

window.checkout = () => {
    // Pindahkan item keranjang ke Halaman Pesanan
    const activeOrderList = document.getElementById('active-orders-list');
    const now = new Date().toLocaleTimeString();
    
    const orderHTML = cart.map(item => `
        <div class="order-item">
            <div>
                <strong>${item.name}</strong><br>
                <small>${now} | Diproses</small>
            </div>
            <span style="color:#7B0000; font-weight:bold">Rp ${item.price.toLocaleString()}</span>
        </div>
    `).join('');
    
    activeOrderList.innerHTML += orderHTML;
    alert("Pesanan berhasil dikirim ke dapur!");
    cart = [];
    document.getElementById('cart-btn').style.display = 'none';
};

// 4. Fitur Promo
window.applyPromo = (pct, code) => {
    discount = pct;
    document.getElementById('applied-promo-tag').style.display = 'inline';
    alert(`Promo ${code} berhasil dipasang! Harga sekarang diskon 50%.`);
    updateCartUI();
};

// 5. Fitur Edit Profil
window.editProfile = () => {
    const newName = prompt("Masukkan nama baru kamu:", userName);
    if(newName) {
        userName = newName;
        document.getElementById('display-name').innerText = userName;
        document.getElementById('avatar-initial').innerText = userName.charAt(0).toUpperCase();
        alert("Profil diperbarui!");
    }
};

// 6. Navigasi Tab
document.querySelectorAll('.nav-btn').forEach((btn, idx) => {
    btn.onclick = () => {
        document.querySelector('.nav-btn.active').classList.remove('active');
        btn.classList.add('active');
        
        document.querySelectorAll('.tab-content').forEach(t => t.style.display = 'none');
        const pages = ['menu-page', 'promo-page', 'history-page', 'profile-page'];
        document.getElementById(pages[idx]).style.display = 'block';
    };
});

init();
