/* =========================================================
   PASARIKA — common: ikon, state, header/footer, komponen
   ========================================================= */
(function () {
  'use strict';

  const D = window.PASARIKA;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const esc = (value) => String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

  const rupiah = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

  const soldLabel = (n) => {
    if (n >= 1000) {
      const val = (n / 1000).toFixed(1).replace('.', ',').replace(',0', '');
      return val + ' rb';
    }
    return String(n);
  };

  const discountPct = (price, oldPrice) => {
    if (!oldPrice || oldPrice <= price) return 0;
    return Math.round((1 - price / oldPrice) * 100);
  };

  const icons = {
    search: '<circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-3.6-3.6"/>',
    heart: '<path d="M20.8 4.7a5.6 5.6 0 0 0-7.9 0L12 5.7l-.9-1a5.6 5.6 0 0 0-7.9 7.9l.9.9L12 21.2l7.9-7.7.9-.9a5.6 5.6 0 0 0 0-7.9Z"/>',
    cart: '<path d="M4 5h2.2l2.2 10.2h9.9L21 7.5H6.3"/><circle cx="9.6" cy="19.4" r="1.4"/><circle cx="17.6" cy="19.4" r="1.4"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    star: '<path d="m12 3 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.3l6-.8L12 3Z"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z"/><path d="m9 11.5 2 2 4-4"/>',
    truck: '<path d="M3 6h11v9H3z"/><path d="M14 9h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/>',
    refresh: '<path d="M20 11.5A8 8 0 0 0 6.3 6.3L4 8.5"/><path d="M4 4v4.5h4.5"/><path d="M4 12.5a8 8 0 0 0 13.7 5.2L20 15.5"/><path d="M20 20v-4.5h-4.5"/>',
    headset: '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="4" height="6" rx="2"/><rect x="17" y="13" width="4" height="6" rx="2"/><path d="M20 19a3 3 0 0 1-3 3h-2"/>',
    tag: '<path d="M20 13.5 13.5 20a2 2 0 0 1-2.8 0L3 12.2V3h9.2L20 10.7a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.4"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/><path d="M10 11v5M14 11v5"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    sort: '<path d="M8 5v14M8 19l-3-3M8 5l3 3M16 19V5M16 5l-3 3M16 19l3-3"/>',
    mapPin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    chat: '<path d="M4 5h16v11H9l-5 4V5Z"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
    arrowRight: '<path d="M5 12h14M14 6l6 6-6 6"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    chevronLeft: '<path d="m15 6-6 6 6 6"/>',
    lock: '<rect x="4.5" y="10" width="15" height="10" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
    phone: '<path d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L17 13l4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.2 2 2 0 0 1 6.5 3Z"/>',
    alert: '<path d="M12 4 2.8 20h18.4L12 4Z"/><path d="M12 10v4M12 17.2v.1"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.1"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    bag: '<path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    home: '<path d="m3.5 11 8.5-7 8.5 7"/><path d="M6 10v10h12V10"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
    instagram: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/>',
    youtube: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none"/>',
    facebook: '<path d="M14 21v-8h3l.5-3.5H14V7.4c0-1 .3-1.7 1.8-1.7H18V2.7c-.4 0-1.6-.2-3-.2-3 0-5 1.8-5 5.1v2.9H7V14h3v7"/>'
  };

  function icon(name, cls) {
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (icons[name] || '') + '</svg>';
  }

  const logoMark = '' +
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<path d="M9.6 9V7.3a2.4 2.4 0 0 1 4.8 0V9" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>' +
    '<path d="M7.1 9h9.8l-1 10.1a1.9 1.9 0 0 1-1.9 1.7H10a1.9 1.9 0 0 1-1.9-1.7L7.1 9Z" fill="#fff"/>' +
    '<circle cx="12" cy="14.2" r="1.35" fill="#6D28D9"/>' +
    '</svg>';

  const logo = '<a class="logo" href="index.html" aria-label="Pasarika — beranda">' +
    '<span class="logo-mark">' + logoMark + '</span>' +
    '<span class="logo-word">pasarika<span>.</span></span>' +
    '</a>';

  /* ---------- Storage helpers ---------- */
  const storage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    },
    remove(key) {
      try { localStorage.removeItem(key); } catch (e) { /* ignore */ }
    }
  };

  const CART_KEY = 'pasarika.cart.v1';
  const WISH_KEY = 'pasarika.wish.v1';
  const USER_KEY = 'pasarika.user.v1';

  /* ---------- Cart ---------- */
  const Cart = {
    items() {
      const list = storage.get(CART_KEY, []);
      return Array.isArray(list) ? list.filter(it => it && D.products.some(p => p.id === it.id)) : [];
    },
    save(items) {
      storage.set(CART_KEY, items);
      updateHeaderCounts();
      document.dispatchEvent(new CustomEvent('pasarika:cart'));
    },
    add(id, qty, variant) {
      const product = D.products.find(p => p.id === id);
      if (!product) return null;
      const chosen = variant || (product.variantOptions && product.variantOptions.length ? product.variantOptions[0] : '');
      const amount = Math.max(1, parseInt(qty, 10) || 1);
      const items = this.items();
      const found = items.find(it => it.id === id && it.variant === chosen);
      if (found) {
        found.qty = Math.min(99, found.qty + amount);
        found.checked = true;
      } else {
        items.push({ id: id, qty: Math.min(99, amount), variant: chosen, checked: true });
      }
      this.save(items);
      return chosen;
    },
    remove(id, variant) {
      this.save(this.items().filter(it => !(it.id === id && it.variant === variant)));
    },
    setQty(id, variant, qty) {
      const items = this.items();
      const item = items.find(it => it.id === id && it.variant === variant);
      if (!item) return;
      item.qty = Math.min(99, Math.max(1, parseInt(qty, 10) || 1));
      this.save(items);
    },
    setChecked(id, variant, checked) {
      const items = this.items();
      const item = items.find(it => it.id === id && it.variant === variant);
      if (!item) return;
      item.checked = !!checked;
      this.save(items);
    },
    setGroupChecked(storeId, checked) {
      const items = this.items();
      items.forEach(it => {
        const p = D.products.find(pr => pr.id === it.id);
        if (p && p.storeId === storeId) it.checked = !!checked;
      });
      this.save(items);
    },
    setAllChecked(checked) {
      const items = this.items();
      items.forEach(it => { it.checked = !!checked; });
      this.save(items);
    },
    count() {
      return this.items().reduce((sum, it) => sum + it.qty, 0);
    },
    selected() {
      return this.items().filter(it => it.checked);
    },
    removeSelected() {
      this.save(this.items().filter(it => !it.checked));
    }
  };

  /* ---------- Wishlist ---------- */
  const Wishlist = {
    items() {
      const ids = storage.get(WISH_KEY, []);
      return Array.isArray(ids) ? ids.filter(id => D.products.some(p => p.id === id)) : [];
    },
    has(id) { return this.items().indexOf(id) !== -1; },
    toggle(id) {
      const ids = this.items();
      const idx = ids.indexOf(id);
      let added = false;
      if (idx === -1) { ids.push(id); added = true; } else { ids.splice(idx, 1); }
      storage.set(WISH_KEY, ids);
      updateHeaderCounts();
      document.dispatchEvent(new CustomEvent('pasarika:wishlist'));
      return added;
    },
    remove(id) {
      storage.set(WISH_KEY, this.items().filter(x => x !== id));
      updateHeaderCounts();
      document.dispatchEvent(new CustomEvent('pasarika:wishlist'));
    },
    clear() {
      storage.set(WISH_KEY, []);
      updateHeaderCounts();
      document.dispatchEvent(new CustomEvent('pasarika:wishlist'));
    }
  };

  /* ---------- Auth (demo) ---------- */
  const Auth = {
    get() {
      const user = storage.get(USER_KEY, null);
      return user && user.email ? user : null;
    },
    save(name, email) {
      const user = { name: name, email: email, joined: new Date().toISOString() };
      storage.set(USER_KEY, user);
      document.dispatchEvent(new CustomEvent('pasarika:auth'));
      return user;
    },
    logout() {
      storage.remove(USER_KEY);
      document.dispatchEvent(new CustomEvent('pasarika:auth'));
    }
  };

  /* ---------- Toasts ---------- */
  function toast(message, type) {
    let root = $('#toast-root');
    if (!root) {
      root = document.createElement('div');
      root.id = 'toast-root';
      root.className = 'toast-root';
      root.setAttribute('aria-live', 'polite');
      document.body.appendChild(root);
    }
    const kind = type || 'success';
    const iconName = kind === 'success' ? 'check' : (kind === 'error' ? 'alert' : 'info');
    const el = document.createElement('div');
    el.className = 'toast ' + kind;
    el.setAttribute('role', 'status');
    el.innerHTML = '<span class="toast-icon">' + icon(iconName) + '</span>' +
      '<span class="toast-msg">' + esc(message) + '</span>' +
      '<button type="button" class="toast-close" aria-label="Tutup notifikasi">' + icon('close') + '</button>';
    root.appendChild(el);
    const close = () => {
      if (el.classList.contains('out')) return;
      el.classList.add('out');
      setTimeout(() => el.remove(), 230);
    };
    el.querySelector('.toast-close').addEventListener('click', close);
    setTimeout(close, 3400);
  }

  /* ---------- Header ---------- */
  function updateHeaderCounts() {
    const cartCount = Cart.count();
    const wishCount = Wishlist.items().length;
    $$('[data-cart-count]').forEach(el => {
      el.textContent = cartCount > 99 ? '99+' : String(cartCount);
      el.hidden = cartCount === 0;
      const link = el.closest('a, button');
      if (link) link.setAttribute('aria-label', 'Keranjang' + (cartCount ? ', ' + cartCount + ' item' : ''));
    });
    $$('[data-wish-count]').forEach(el => {
      el.textContent = wishCount > 99 ? '99+' : String(wishCount);
      el.hidden = wishCount === 0;
      const link = el.closest('a, button');
      if (link) link.setAttribute('aria-label', 'Favorit' + (wishCount ? ', ' + wishCount + ' item' : ''));
    });
  }

  function renderHeader() {
    const host = $('#site-header');
    if (!host) return;
    const bodyPage = document.body.getAttribute('data-page') || '';
    const params = new URLSearchParams(location.search);
    const activeCat = params.get('cat') || '';
    const q = params.get('q') || '';
    const user = Auth.get();
    const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

    const userArea = user
      ? '<div class="user-wrap">' +
          '<button type="button" class="user-chip" data-user-toggle aria-haspopup="menu" aria-expanded="false">' +
            '<span class="avatar">' + esc((user.name || 'P').trim().charAt(0).toUpperCase()) + '</span>' +
            '<span class="user-chip-name">' + esc(user.name) + '</span>' +
            icon('chevronDown', 'icon-sm') +
          '</button>' +
          '<div class="user-menu" data-user-menu hidden role="menu">' +
            '<div class="user-menu-head"><strong>Halo, ' + esc(user.name) + '</strong><span>' + esc(user.email) + '</span></div>' +
            '<a href="akun.html" role="menuitem">' + icon('user') + 'Akun Saya</a>' +
            '<a href="favorit.html" role="menuitem">' + icon('heart') + 'Favorit Saya</a>' +
            '<a href="keranjang.html" role="menuitem">' + icon('cart') + 'Keranjang</a>' +
            '<button type="button" class="danger" data-logout role="menuitem">' + icon('close') + 'Keluar</button>' +
          '</div>' +
        '</div>'
      : '<button type="button" class="btn btn-primary login-btn" data-open-auth>Masuk</button>';

    const catChips = D.categories.map(c =>
      '<a class="cat-chip' + (activeCat === c.slug ? ' is-active' : '') + '" href="jelajahi.html?cat=' + c.slug + '">' +
        '<span class="emoji">' + c.icon + '</span>' + esc(c.name) +
      '</a>'
    ).join('');

    host.innerHTML =
      '<div class="topbar"><div class="container topbar-inner">' +
        '<div class="topbar-msg"><span class="spark">✦</span> Gratis ongkir pesanan pertama — pakai kode <b>ONGKIRGRATIS</b></div>' +
        '<div class="topbar-links">' +
          '<a href="#" data-demo="Pusat bantuan belum tersedia di demo.">' + icon('chat') + 'Bantuan</a>' +
          '<a href="akun.html">' + icon('truck') + 'Pesanan Saya</a>' +
          '<a href="#" data-demo="Halaman jualan belum tersedia di demo.">' + icon('tag') + 'Jual di Pasarika</a>' +
        '</div>' +
      '</div></div>' +
      '<div class="header-wrap">' +
        '<div class="container header-inner">' +
          logo +
          '<form class="search" role="search" data-header-search>' +
            icon('search') +
            '<input type="search" name="q" value="' + esc(q) + '" placeholder="Cari produk, toko, atau kategori..." aria-label="Cari produk" autocomplete="off">' +
            '<button class="search-btn" type="submit" aria-label="Cari">' + icon('search') + '</button>' +
          '</form>' +
          '<div class="header-actions">' +
            '<a class="icon-btn header-fav" href="favorit.html" aria-label="Favorit">' + icon('heart') + '<span class="count-badge" data-wish-count aria-hidden="true" hidden>0</span></a>' +
            '<a class="icon-btn" href="keranjang.html" aria-label="Keranjang">' + icon('cart') + '<span class="count-badge" data-cart-count aria-hidden="true" hidden>0</span></a>' +
            userArea +
          '</div>' +
        '</div>' +
        '<nav class="catnav" aria-label="Kategori produk"><div class="container catnav-inner">' +
          '<a class="cat-chip' + (bodyPage === 'home' && !activeCat ? ' is-active' : '') + '" href="jelajahi.html">' + icon('grid', 'icon-sm') + 'Semua Kategori</a>' +
          '<span class="catnav-sep"></span>' +
          catChips +
          '<span class="catnav-sep"></span>' +
          '<a class="cat-chip hot" href="jelajahi.html?promo=flash">⚡ Serba Hemat</a>' +
        '</div></nav>' +
      '</div>' +
      '<nav class="bottom-nav" aria-label="Navigasi utama">' +
        '<div class="bottom-nav-inner">' +
          '<a class="bnav-item' + (bodyPage === 'home' ? ' is-active' : '') + '" href="index.html">' + icon('home') + '<span>Beranda</span></a>' +
          '<a class="bnav-item' + (bodyPage === 'explore' ? ' is-active' : '') + '" href="jelajahi.html">' + icon('grid') + '<span>Jelajahi</span></a>' +
          '<a class="bnav-item' + (bodyPage === 'favorites' ? ' is-active' : '') + '" href="favorit.html">' + icon('heart') + '<span>Favorit</span><span class="count-badge" data-wish-count aria-hidden="true" hidden>0</span></a>' +
          '<a class="bnav-item' + (bodyPage === 'cart' ? ' is-active' : '') + '" href="keranjang.html">' + icon('cart') + '<span>Keranjang</span><span class="count-badge" data-cart-count aria-hidden="true" hidden>0</span></a>' +
          '<a class="bnav-item' + (bodyPage === 'account' ? ' is-active' : '') + '" href="akun.html">' + icon('user') + '<span>Akun</span></a>' +
        '</div>' +
      '</nav>';

    const form = $('[data-header-search]', host);
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const value = ($('input[name="q"]', form).value || '').trim();
        location.href = 'jelajahi.html' + (value ? '?q=' + encodeURIComponent(value) : '');
      });
    }

    updateHeaderCounts();

    // Keep menu state sane on re-render
    const toggle = $('[data-user-toggle]', host);
    if (toggle) {
      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        const menu = $('[data-user-menu]', host);
        if (!menu) return;
        const isHidden = menu.hasAttribute('hidden');
        if (isHidden) menu.removeAttribute('hidden'); else menu.setAttribute('hidden', '');
        toggle.setAttribute('aria-expanded', String(isHidden));
      });
    }
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    const host = $('#site-footer');
    if (!host) return;
    const catLinks = D.categories.slice(0, 4).map(c =>
      '<a href="jelajahi.html?cat=' + c.slug + '">' + esc(c.name) + '</a>'
    ).join('');

    host.innerHTML =
      '<footer class="footer"><div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<a class="logo" href="index.html">' +
              '<span class="logo-mark">' + logoMark + '</span>' +
              '<span class="logo-word">pasarika<span>.</span></span>' +
            '</a>' +
            '<p class="footer-tagline">Pasar cerdas untuk kebutuhan harian. Temukan produk pilihan dari penjual terverifikasi di seluruh Indonesia.</p>' +
            '<div class="footer-socials">' +
              '<a href="#" aria-label="Instagram" data-demo="Media sosial hanya contoh.">' + icon('instagram') + '</a>' +
              '<a href="#" aria-label="YouTube" data-demo="Media sosial hanya contoh.">' + icon('youtube') + '</a>' +
              '<a href="#" aria-label="Facebook" data-demo="Media sosial hanya contoh.">' + icon('facebook') + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="footer-col"><h3>Belanja</h3>' + catLinks + '<a href="jelajahi.html">Semua Produk</a></div>' +
          '<div class="footer-col"><h3>Bantuan</h3>' +
            '<a href="#" data-demo="Pusat bantuan belum tersedia di demo.">Pusat Bantuan</a>' +
            '<a href="#" data-demo="Panduan belanja belum tersedia di demo.">Cara Belanja</a>' +
            '<a href="#" data-demo="Info pengiriman belum tersedia di demo.">Pengiriman</a>' +
            '<a href="#" data-demo="Info pengembalian belum tersedia di demo.">Pengembalian</a>' +
          '</div>' +
          '<div class="footer-col"><h3>Pasarika</h3>' +
            '<a href="#" data-demo="Tentang Pasarika hanya demo.">Tentang Kami</a>' +
            '<a href="#" data-demo="Halaman karier hanya demo.">Karier</a>' +
            '<a href="#" data-demo="Kebijakan privasi hanya demo.">Kebijakan Privasi</a>' +
            '<a href="#" data-demo="Syarat dan ketentuan hanya demo.">Syarat &amp; Ketentuan</a>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>© 2026 Pasarika. Situs demo — seluruh produk dan transaksi bersifat fiktif.</span>' +
          '<div class="pay-badges"><span>BCA</span><span>MANDIRI</span><span>BNI</span><span>GOPAY</span><span>OVO</span><span>DANA</span><span>COD</span></div>' +
        '</div>' +
      '</div></footer>';
  }

  /* ---------- Auth modal ---------- */
  let authModalReady = false;

  function ensureAuthModal() {
    if (authModalReady) return;
    authModalReady = true;
    const wrap = document.createElement('div');
    wrap.className = 'modal';
    wrap.id = 'auth-modal';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML =
      '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="auth-title">' +
        '<button type="button" class="modal-close" data-close-modal aria-label="Tutup">' + icon('close') + '</button>' +
        '<div class="auth-head">' +
          '<div class="auth-logo">' + logoMark + '</div>' +
          '<h2 id="auth-title">Selamat datang di Pasarika</h2>' +
          '<p>Masuk untuk menyimpan favorit, keranjang, dan riwayat pesananmu.</p>' +
        '</div>' +
        '<div class="auth-tabs" role="tablist">' +
          '<button type="button" class="auth-tab active" data-auth-tab="login" role="tab" aria-selected="true">Masuk</button>' +
          '<button type="button" class="auth-tab" data-auth-tab="register" role="tab" aria-selected="false">Daftar</button>' +
        '</div>' +
        '<form class="auth-form" data-auth-form="login">' +
          '<div class="field"><label for="login-email">Email</label><input id="login-email" name="email" type="email" placeholder="nama@email.com" autocomplete="email" required></div>' +
          '<div class="field"><label for="login-password">Password</label><input id="login-password" name="password" type="password" placeholder="Minimal 6 karakter" autocomplete="current-password" required></div>' +
          '<button class="btn btn-primary btn-block" type="submit">Masuk ke Akun</button>' +
        '</form>' +
        '<form class="auth-form" data-auth-form="register" hidden>' +
          '<div class="field"><label for="reg-name">Nama lengkap</label><input id="reg-name" name="name" type="text" placeholder="Nama kamu" autocomplete="name" required></div>' +
          '<div class="field"><label for="reg-email">Email</label><input id="reg-email" name="email" type="email" placeholder="nama@email.com" autocomplete="email" required></div>' +
          '<div class="field"><label for="reg-password">Password</label><input id="reg-password" name="password" type="password" placeholder="Minimal 6 karakter" autocomplete="new-password" required></div>' +
          '<button class="btn btn-primary btn-block" type="submit">Buat Akun</button>' +
        '</form>' +
        '<div class="auth-note">Demo: data akun hanya disimpan di perangkat ini dan tidak dikirim ke server mana pun.</div>' +
        '<div class="auth-alt">Dengan masuk, kamu menyetujui Syarat &amp; Ketentuan Pasarika.</div>' +
      '</div>';

    document.body.appendChild(wrap);

    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) closeAuth();
    });

    wrap.addEventListener('click', function (e) {
      const tab = e.target.closest('[data-auth-tab]');
      if (tab) switchAuthTab(tab.getAttribute('data-auth-tab'));
      if (e.target.closest('[data-close-modal]')) closeAuth();
    });

    const loginForm = $('[data-auth-form="login"]', wrap);
    const regForm = $('[data-auth-form="register"]', wrap);

    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = (loginForm.email.value || '').trim().toLowerCase();
      const password = loginForm.password.value || '';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast('Masukkan alamat email yang valid.', 'error'); loginForm.email.focus(); return; }
      if (password.length < 6) { toast('Password minimal 6 karakter.', 'error'); loginForm.password.focus(); return; }
      const derived = email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
      Auth.save(derived, email);
      closeAuth();
      renderHeader();
      toast('Selamat datang kembali, ' + derived + '!');
    });

    regForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (regForm.name.value || '').trim();
      const email = (regForm.email.value || '').trim().toLowerCase();
      const password = regForm.password.value || '';
      if (name.length < 2) { toast('Nama minimal 2 karakter.', 'error'); regForm.name.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast('Masukkan alamat email yang valid.', 'error'); regForm.email.focus(); return; }
      if (password.length < 6) { toast('Password minimal 6 karakter.', 'error'); regForm.password.focus(); return; }
      Auth.save(name, email);
      closeAuth();
      renderHeader();
      toast('Akun berhasil dibuat. Selamat belanja, ' + name + '!');
    });
  }

  function switchAuthTab(mode) {
    const wrap = $('#auth-modal');
    if (!wrap) return;
    $$('[data-auth-tab]', wrap).forEach(btn => {
      const active = btn.getAttribute('data-auth-tab') === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    $$('[data-auth-form]', wrap).forEach(form => {
      form.hidden = form.getAttribute('data-auth-form') !== mode;
    });
    const first = $('[data-auth-form="' + mode + '"] input', wrap);
    if (first) setTimeout(() => first.focus(), 60);
  }

  function openAuth(mode) {
    ensureAuthModal();
    const wrap = $('#auth-modal');
    switchAuthTab(mode === 'register' ? 'register' : 'login');
    wrap.classList.add('open');
    wrap.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeAuth() {
    const wrap = $('#auth-modal');
    if (!wrap) return;
    wrap.classList.remove('open');
    wrap.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  /* ---------- Product card ---------- */
  function productCard(p, opts) {
    const options = opts || {};
    const store = D.stores.find(s => s.id === p.storeId) || { name: 'Pasarika', official: false };
    const disc = discountPct(p.price, p.oldPrice);
    const wished = Wishlist.has(p.id);
    const flash = options.flash && p.flash;
    return '<article class="product-card">' +
      '<div class="p-thumb">' +
        window.Illustration.render(p.type, p.palette) +
        (disc ? '<span class="p-badge">-' + disc + '%</span>' : '') +
        (p.official ? '<span class="p-official">' + icon('shield') + 'Official</span>' : '') +
        '<button type="button" class="p-wish' + (wished ? ' active' : '') + '" data-wish="' + p.id + '" aria-label="Simpan ' + esc(p.name) + ' ke favorit" aria-pressed="' + wished + '">' + icon('heart') + '</button>' +
        '<button type="button" class="p-quick" data-add="' + p.id + '">' + icon('plus') + 'Tambah</button>' +
      '</div>' +
      '<div class="p-body">' +
        '<a class="p-name" href="produk.html?id=' + p.id + '">' + esc(p.name) + '</a>' +
        '<div class="p-price"><b>' + rupiah(p.price) + '</b>' + (p.oldPrice ? '<s>' + rupiah(p.oldPrice) + '</s>' : '') + '</div>' +
        '<div class="p-meta">' +
          '<span class="star">' + icon('star') + p.rating + '</span>' +
          '<span class="dotsep">•</span>' +
          '<span>' + soldLabel(p.sold) + ' terjual</span>' +
        '</div>' +
        '<div class="p-store">' + (store.official ? icon('shield') : '') + esc(store.name) + '</div>' +
        (flash ? '<div class="p-progress"><div class="p-progress-bar"><span style="width:' + Math.min(100, p.flashSold) + '%"></span></div><small>Terjual ' + p.flashSold + ' dari 100</small></div>' : '') +
      '</div>' +
    '</article>';
  }

  /* ---------- Global interactions ---------- */
  document.addEventListener('click', function (e) {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      e.preventDefault();
      const product = D.products.find(p => p.id === addBtn.getAttribute('data-add'));
      if (!product) return;
      Cart.add(product.id, 1);
      toast('“' + product.name + '” masuk ke keranjang.');
      return;
    }

    const wishBtn = e.target.closest('[data-wish]');
    if (wishBtn) {
      e.preventDefault();
      const id = wishBtn.getAttribute('data-wish');
      const product = D.products.find(p => p.id === id);
      if (!product) return;
      const added = Wishlist.toggle(id);
      wishBtn.classList.toggle('active', added);
      wishBtn.setAttribute('aria-pressed', String(added));
      toast(added ? 'Disimpan ke favorit.' : 'Dihapus dari favorit.', added ? 'success' : 'warn');
      return;
    }

    const openAuthBtn = e.target.closest('[data-open-auth]');
    if (openAuthBtn) {
      e.preventDefault();
      openAuth(openAuthBtn.getAttribute('data-open-auth') === 'register' ? 'register' : 'login');
      return;
    }

    const logoutBtn = e.target.closest('[data-logout]');
    if (logoutBtn) {
      e.preventDefault();
      Auth.logout();
      renderHeader();
      toast('Kamu sudah keluar.', 'warn');
      return;
    }

    const demo = e.target.closest('[data-demo]');
    if (demo) {
      e.preventDefault();
      toast(demo.getAttribute('data-demo') || 'Fitur ini hanya tersedia di demo.', 'warn');
      return;
    }

    // Close the user menu when clicking outside it
    if (!e.target.closest('.user-wrap')) {
      const menu = $('[data-user-menu]');
      const toggle = $('[data-user-toggle]');
      if (menu && !menu.hasAttribute('hidden')) {
        menu.setAttribute('hidden', '');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAuth();
      const menu = $('[data-user-menu]');
      const toggle = $('[data-user-toggle]');
      if (menu && !menu.hasAttribute('hidden')) {
        menu.setAttribute('hidden', '');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
    }
  });

  /* ---------- Boot ---------- */
  renderHeader();
  renderFooter();

  window.Pasarika = {
    $: $, $$: $$, esc: esc, rupiah: rupiah, soldLabel: soldLabel, discountPct: discountPct,
    icon: icon, icons: icons, logo: logo, logoMark: logoMark,
    Cart: Cart, Wishlist: Wishlist, Auth: Auth, storage: storage,
    toast: toast, openAuth: openAuth, closeAuth: closeAuth,
    productCard: productCard, renderHeader: renderHeader, renderFooter: renderFooter,
    updateHeaderCounts: updateHeaderCounts
  };
})();
