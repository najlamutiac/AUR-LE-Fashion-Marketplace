// ===================== MASTER DATA PRODUK =====================
const products = [
  { id: 1, name: 'Silk Wrap Dress', image: 'silk.jpg', category: 'wanita', brand: 'AURÈLE Studio', price: 1299000, orig: 1899000, color1: '#D4C4A8', color2: '#C4A882', rating: 4.8 },
  { id: 2, name: 'Linen Blazer', image: 'blazer.jpg', category: 'pria', brand: 'Loro Piana Edit', price: 1650000, orig: null, color1: '#C0B090', color2: '#A89070', rating: 4.9 },
  { id: 3, name: 'Wide Leg Trousers', image: 'wide.jpg', category: 'pria', brand: 'Studio Local', price: 899000, orig: 1100000, color1: '#1A1A1A', color2: '#333', rating: 4.6 },
  { id: 4, name: 'Cashmere Turtleneck', image: 'turtleneck.jpg', category: 'pria', brand: 'AURÈLE Studio', price: 2100000, orig: null, color1: '#E8C5B0', color2: '#D4A88A', rating: 5.0 },
  { id: 5, name: 'Pleated Midi Skirt', image: 'skirt2.jpg', category: 'wanita', brand: 'Local Label', price: 750000, orig: 950000, color1: '#8FA882', color2: '#708868', rating: 4.7 },
  { id: 6, name: 'Oversized Trench', image: 'trench.jpg', category: 'pria', brand: 'Classic Edit', price: 3200000, orig: null, color1: '#C9A96E', color2: '#B8924A', rating: 4.9 },
  { id: 7, name: 'Cotton Maxi Dress', image: 'cotton-dress.jpg', category: 'wanita', brand: 'Summer Studio', price: 980000, orig: 1250000, color1: '#E8D5C0', color2: '#D4B898', rating: 4.5 },
  { id: 8, name: 'Structured Tote Bag', image: 'tote-bag.jpg', category: 'wanita', brand: 'Accessories', price: 1450000, orig: null, color1: '#8B6050', color2: '#6B4830', rating: 4.8 }
];

// ===================== LOCALSTORAGE HANDLERS =====================
function getCart() {
  return JSON.parse(localStorage.getItem('aurele_cart')) || [];
}
function getWishlist() {
  return JSON.parse(localStorage.getItem('aurele_wishlist')) || [];
}
function getHistory() {
  return JSON.parse(localStorage.getItem('aurele_history')) || [];
}
function saveCart(cart) {
  localStorage.setItem('aurele_cart', JSON.stringify(cart));
  updateCartBadge();
}
function saveWishlist(wishlist) {
  localStorage.setItem('aurele_wishlist', JSON.stringify(wishlist));
}
function saveHistory(history) {
  localStorage.setItem('aurele_history', JSON.stringify(history));
}

// ===================== NAVIGATION SYSTEM =====================
function showPage(page) {
  if (page === 'landing') {
    window.location.href = 'index.html';
  } else {
    window.location.href = page + '.html';
  }
}
function showProductDetail(id) {
  window.location.href = 'detail.html?id=' + id;
}

// ===================== UPDATE INTERACTIVE BADGE =====================
function updateCartBadge() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(badge => {
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'flex' : 'none';
  });
}

// ===================== DYNAMIC RENDERING TEMPLATES =====================
function productCardHTML(p, idx) {
  const wishlist = getWishlist();
  const isWishlisted = wishlist.some(item => item.id === p.id);

  return `
    <div class="product-card" style="animation-delay:${idx * 0.07}s" onclick="showProductDetail(${p.id})">
      
      <div class="product-img">
        <img src="${p.image}" alt="${p.name}" class="product-image">

        ${p.badge ? `<span class="product-badge${p.badge === 'New' ? ' new' : ''}">${p.badge}</span>` : ''}

        <button class="product-wishlist-btn" onclick="event.stopPropagation(); toggleWishlist(this, ${p.id})">
          ${isWishlisted ? '❤️' : '🤍'}
        </button>

        <div class="product-actions">
          <button class="product-action-btn" onclick="event.stopPropagation(); addToCartFromGrid(${p.id})">
            + Keranjang
          </button>
        </div>
      </div>

      <div class="product-info">
        <div class="product-meta"> 
          <span class="product-brand">${p.brand}</span> 
          <span class="product-rating">★ ${p.rating}</span> 
        </div>

        <h3 class="product-name">${p.name}</h3>

        <div class="product-price-row">
          <span class="product-price">Rp ${p.price.toLocaleString('id-ID')}</span>
          ${p.orig ? `<span class="product-orig">Rp ${p.orig.toLocaleString('id-ID')}</span>` : ''}
        </div>
      </div>

    </div>
  `;
}

function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (grid) grid.innerHTML = products.slice(0, 4).map((p, idx) => productCardHTML(p, idx)).join('');
}

function isSale(p) {
  return p.orig !== null;
}

function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const category = params.get('cat');

  let filteredProducts = products;

  // 🔥 FILTER
  if (category === 'pria') {
    filteredProducts = products.filter(p => p.category === 'pria');
  }
  else if (category === 'wanita') {
    filteredProducts = products.filter(p => p.category === 'wanita');
  }
  else if (category === 'sale') {
    filteredProducts = products.filter(isSale); // 👈 DI SINI
  }

  grid.innerHTML = filteredProducts
    .map((p, idx) => productCardHTML(p, idx))
    .join('');
}

function goToCatalog(category) {
  window.location.href = 'catalog.html?cat=' + category;
}

function updateCatalogTitle() {
  const title = document.getElementById('catalogTitle');
  if (!title) return;

  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');

  if (cat === 'pria') title.innerText = 'Koleksi Pria';
  else if (cat === 'wanita') title.innerText = 'Koleksi Wanita';
  else if (cat === 'sale') title.innerText = 'Sale';
  else title.innerText = 'Semua Koleksi';
}

updateCatalogTitle();

function renderDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id')) || 1;
  const p = products.find(prod => prod.id === id) || products[0];
  const mainImg = document.getElementById('detailMainImg');
  if (!mainImg) return;
  mainImg.style.backgroundImage = `url(${p.image})`;
  mainImg.style.backgroundSize = "cover";
  mainImg.style.backgroundPosition = "center";
  document.getElementById('detailName').textContent = p.name;
  document.getElementById('detailBrand').textContent = p.brand;
  document.getElementById('detailPrice').textContent = 'Rp ' + p.price.toLocaleString('id-ID');
}

function renderCart() {
  const list = document.getElementById('cartItemsList');
  if (!list) return;
  const cart = getCart();
  if (cart.length === 0) {
    list.innerHTML = `<p style="padding:40px 0; color:var(--muted); font-style: italic;">Keranjang belanja Anda kosong.</p>`;
    updateCartTotal();
    return;
  }
  list.innerHTML = cart.map((item, idx) => `
  <div class="cart-item">
    
    <img src="${item.image}" class="cart-item-img">

    <div class="cart-item-info">
      <h3 class="cart-item-name">${item.name}</h3>
      <p class="cart-item-meta">Ukuran: ${item.size || 'M'} | Qty: ${item.qty}</p>
      <p class="cart-item-price">Rp ${(item.price * item.qty).toLocaleString('id-ID')}</p>
      <button class="back-btn" onclick="removeCartItem(${idx})" style="color:#c0392b; font-size:11px; margin-top:8px; cursor:pointer;">Hapus Item</button>
    </div>

  </div>
`).join('');
  updateCartTotal();
}

function renderWishlist() {
  const grid = document.getElementById('wishlistGrid');
  if (!grid) return;
  const wishlist = getWishlist();
  if (wishlist.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1; padding:40px 0; color:var(--muted); font-style:italic; text-align:center;">Belum ada produk favorit yang disimpan.</p>`;
    return;
  }
  grid.innerHTML = wishlist.map((p, idx) => productCardHTML(p, idx)).join('');
}

// ===================== RENDERING HISTORY (BARU) =====================
function renderHistory() {
  const container = document.getElementById('historyListContainer');
  if (!container) return;

  const history = getHistory();
  if (history.length === 0) {
    container.innerHTML = `<p style="padding:40px 0; color:var(--muted); font-style: italic; text-align:center;">Belum ada riwayat transaksi belanja.</p>`;
    return;
  }

  // Render list grup per transaksi order
  container.innerHTML = history.map((order, idx) => `
      <div style="background: var(--cream); padding: 24px; margin-bottom: 24px; border-radius: var(--radius); border: 1px solid var(--border);">
        <div style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border); padding-bottom:12px; margin-bottom:16px;">
          <div>
            <span style="font-size:11px; text-transform:uppercase; color:var(--gold); font-weight:500; letter-spacing:0.1em;">ID Transaksi: ${order.orderId}</span>
            <div style="font-size:12px; color:var(--muted); margin-top:4px;">Tanggal: ${order.date}</div>
          </div>
          <span style="font-size:12px; padding:4px 12px; background:var(--sage); color:white; border-radius:12px; height:max-content; font-weight:500;">Selesai</span>
        </div>
        
        ${order.items.map(item => `
  <div style="display:flex; gap:16px; margin-bottom:12px; align-items:center;">


    <img
      src="${item.image}"
      alt="${item.name}"
      style="width:50px;height:65px;object-fit:cover;border-radius:var(--radius);"
    />

    <div style="flex:1;">
                <h4 style="font-family:var(--font-display); font-size:18px; font-weight:400;">${item.name}</h4>
                <p style="font-size:11px; color:var(--muted);">Ukuran: ${item.size || 'M'} | Qty: ${item.qty}</p>
              </div>
              <span style="font-size:14px; font-weight:500;">Rp ${(item.price * item.qty).toLocaleString('id-ID')}</span>
            </div>
          `).join('')}
        </div>
  
        <div style="display:flex; justify-content:space-between; border-top:1px solid var(--border); padding-top:14px; margin-top:14px; font-weight:500;">
          <span style="font-size:14px; color:var(--muted);">Total Pembayaran:</span>
          <span style="font-size:16px; color:var(--charcoal);">Rp ${order.total.toLocaleString('id-ID')}</span>
        </div>
      </div>
    `).join('');
}

// ===================== INTERAKTIVITAS PRODUK & AMBIL DATA =====================
function addToCartFromGrid(id) {
  const p = products.find(prod => prod.id === id);
  if (!p) return;
  let cart = getCart();
  let existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...p, size: 'M', qty: 1 });
  }
  saveCart(cart);
  showToast(`"${p.name}" dimasukkan ke keranjang!`);
}

function addSelectedToCart() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id')) || 1;
  const p = products.find(prod => prod.id === id);
  if (!p) return;

  const activeSize = document.querySelector('.size-btn.active');
  const size = activeSize ? activeSize.textContent : 'M';
  const qty = parseInt(document.getElementById('qtyVal').textContent) || 1;

  let cart = getCart();
  let existing = cart.find(item => item.id === id && item.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...p, size: size, qty: qty });
  }
  saveCart(cart);
  showToast(`${qty}x "${p.name}" (Size ${size}) masuk keranjang!`);
}

function removeCartItem(idx) {
  let cart = getCart();
  cart.splice(idx, 1);
  saveCart(cart);
  renderCart();
  showToast("Item berhasil dihapus");
}

function updateCartTotal() {
  const cart = getCart();
  const sub = cart.reduce((s, i) => s + (i.price * i.qty), 0);
  if (document.getElementById('cartTotal')) document.getElementById('cartTotal').textContent = 'Rp ' + sub.toLocaleString('id-ID');
  if (document.getElementById('cartSubtotal')) document.getElementById('cartSubtotal').textContent = 'Rp ' + sub.toLocaleString('id-ID');
}

function toggleWishlist(btn, id) {
  const p = products.find(prod => prod.id === id);
  if (!p) return;
  let wishlist = getWishlist();
  const index = wishlist.findIndex(item => item.id === id);
  if (index > -1) {
    wishlist.splice(index, 1);
    btn.textContent = '🤍';
    showToast("Dihapus dari wishlist.");
  } else {
    wishlist.push(p);
    btn.textContent = '❤️';
    showToast(`"${p.name}" disimpan ke wishlist!`);
  }
  saveWishlist(wishlist);
  if (document.getElementById('wishlistGrid')) renderWishlist();
}

function changeQty(amt) {
  const valEl = document.getElementById('qtyVal');
  if (!valEl) return;
  let currentQty = parseInt(valEl.textContent) || 1;
  currentQty = Math.max(1, currentQty + amt);
  valEl.textContent = currentQty;
}

// ===================== SISTEM VALIDASI LOGIN & REGISTER =====================
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

function doLogin() {
  const emailInput = document.getElementById('login-email').value.trim();
  const passwordInput = document.getElementById('login-password').value.trim();

  if (!emailInput) { showToast("⚠️ Email tidak boleh kosong!"); return; }
  if (!validateEmail(emailInput)) { showToast("⚠️ Format penulisan email salah!"); return; }
  if (!passwordInput) { showToast("⚠️ Password wajib diisi!"); return; }
  if (passwordInput.length < 8) { showToast("⚠️ Password minimal harus 8 karakter!"); return; }

  showToast("🔒 Otentikasi sukses! Selamat datang kembali.");
  setTimeout(() => showPage('landing'), 1200);
}

function doSignup() {
  const nameInput = document.getElementById('signup-name').value.trim();
  const emailInput = document.getElementById('signup-email').value.trim();
  const passwordInput = document.getElementById('signup-password').value.trim();

  if (!nameInput) { showToast("⚠️ Nama lengkap wajib diisi!"); return; }
  if (!emailInput) { showToast("⚠️ Email tidak boleh kosong!"); return; }
  if (!validateEmail(emailInput)) { showToast("⚠️ Format email tidak valid!"); return; }
  if (!passwordInput) { showToast("⚠️ Silakan buat password Anda!"); return; }
  if (passwordInput.length < 8) { showToast("⚠️ Keamanan lemah! Buat password minimal 8 karakter!"); return; }

  showToast("✨ Pendaftaran akun berhasil! Silakan masuk.");
  switchAuthTab('login');
}

function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
  if (tab === 'login') {
    document.getElementById('tab-login').classList.add('active');
    document.getElementById('form-login').classList.add('active');
  } else {
    document.getElementById('tab-signup').classList.add('active');
    document.getElementById('form-signup').classList.add('active');
  }
}

// ===================== PROSES CHECKOUT & MASUK HISTORY =====================
function placeOrder() {
  const cart = getCart();
  if (cart.length === 0) {
    showToast("⚠️ Keranjang Anda kosong, tidak ada item untuk dibayar!");
    return;
  }

  const total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
  const now = new Date();
  const formattedDate = now.toLocaleDateString('id-ID') + ' ' + now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  // Ambil history lama, buat object order baru, lalu gabungkan
  let history = getHistory();
  const newOrder = {
    orderId: 'ARL-' + Math.floor(100000 + Math.random() * 900000), // Random ID Transaksi
    date: formattedDate,
    items: cart,
    total: total
  };

  history.unshift(newOrder); // Transaksi terbaru ditaruh paling atas
  saveHistory(history);

  showToast("📦 Pesanan diproses! Mengosongkan keranjang...");
  localStorage.removeItem('aurele_cart'); // Kosongkan keranjang setelah checkout sukses

  setTimeout(() => showPage('history'), 1500); // Alihkan langsung ke halaman History
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3200);
}

// About Tabs
function switchAboutTab(btn, content) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  ['about-content', 'contact-content', 'faq-content'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = id === content ? 'block' : 'none';
  });
}


// Profile
function switchProfileTab(el, tab) {
  document.querySelectorAll('.profile-nav-item').forEach(n => n.classList.remove('active'));
  el.classList.add('active');
  document.querySelectorAll('[id^="tab-"]').forEach(t => t.style.display = 'none');
  const target = document.getElementById('tab-' + tab);
  if (target) { target.style.display = 'block'; target.style.animation = 'fadeInUp 0.4s ease'; }
}

// FAQ
function toggleFaq(el) {
  const item = el.parentElement;
  item.classList.toggle('open');
}

function filterFaq(el, cat) {
  document.querySelectorAll('.faq-cat').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

// ===================== APP INITIALIZER ON LOAD =====================
// ===================== APP INITIALIZER ON LOAD =====================
window.addEventListener('DOMContentLoaded', () => {

  const loader = document.getElementById('loader');
  if (loader) setTimeout(() => loader.classList.add('hide'), 800);

  // Pastikan badge update di semua halaman
  updateCartBadge();

  // 🔥 HANYA JALANKAN JIKA ELEMENNYA ADA DI HALAMAN TERSEBUT
  if (document.getElementById('featuredGrid')) {
    renderFeatured();
  }

  if (document.getElementById('catalogGrid')) {
    renderCatalog();
  }

  if (document.getElementById('detailMainImg')) {
    renderDetail();
  }

  if (document.getElementById('cartItemsList')) {
    renderCart();
  }

  if (document.getElementById('wishlistGrid')) {
    renderWishlist();
  }

  if (document.getElementById('historyListContainer')) {
    renderHistory();
  }

  // Pengaturan tombol ukuran baju
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });
});