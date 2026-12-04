/* =========================================================
   PASARIKA — halaman detail produk
   ========================================================= */
(function () {
  'use strict';
  const { $, $$, esc, rupiah, soldLabel, discountPct, icon, toast, Cart, Wishlist } = window.Pasarika;
  const D = window.PASARIKA;

  const params = new URLSearchParams(location.search);
  const product = D.products.find(p => p.id === params.get('id'));
  const root = $('#product-root');
  const crumb = $('#breadcrumb');

  if (!product) {
    document.title = 'Produk tidak ditemukan — Pasarika';
    if (crumb) crumb.innerHTML = '<a href="index.html">Beranda</a><span class="sep">/</span><span>Produk tidak ditemukan</span>';
    root.innerHTML =
      '<div class="empty notfound">' +
        '<div class="empty-icon">🔎</div>' +
        '<h1>Produk tidak ditemukan</h1>' +
        '<p>Mungkin tautannya salah atau produk sudah tidak tersedia. Yuk cari produk lain.</p>' +
        '<a class="btn btn-primary" href="jelajahi.html">Jelajahi Produk</a>' +
      '</div>';
    return;
  }

  const store = D.stores.find(s => s.id === product.storeId) || { name: 'Pasarika', rating: 0, location: '-', official: false, palette: 0 };
  const category = D.categories.find(c => c.slug === product.category) || { name: 'Produk', slug: '' };
  const pal = window.Illustration.palette(product.palette);
  const disc = discountPct(product.price, product.oldPrice);
  const variants = product.variantOptions || [];
  const maxQty = Math.min(product.stock || 99, 99);
  let selectedVariant = variants.length ? variants[0] : '';
  let qty = 1;

  const storeInitials = store.name.split(' ').slice(0, 2).map(w => w.charAt(0)).join('').toUpperCase();

  document.title = product.name + ' — Pasarika';

  if (crumb) {
    crumb.innerHTML =
      '<a href="index.html">Beranda</a><span class="sep">/</span>' +
      '<a href="jelajahi.html?cat=' + category.slug + '">' + esc(category.name) + '</a><span class="sep">/</span>' +
      '<span>' + esc(product.name) + '</span>';
  }

  const starRow = (rating) => {
    let out = '';
    for (let i = 1; i <= 5; i++) {
      out += '<span style="color:' + (i <= Math.round(rating) ? '#FFB020' : '#E4DEED') + '">' + icon('star') + '</span>';
    }
    return out;
  };

  const start = (Number(product.id.slice(1)) * 3) % D.reviewPool.length;
  const reviews = Array.from({ length: 4 }, (_, i) => D.reviewPool[(start + i) % D.reviewPool.length]);
  const reviewBars = [78, 14, 5, 2, 1];

  const related = D.products
    .filter(x => x.category === product.category && x.id !== product.id)
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);

  root.innerHTML =
    '<div class="product-layout">' +
      '<div class="gallery">' +
        '<div class="gallery-main" id="gallery-main" aria-label="Gambar ' + esc(product.name) + '">' +
          window.Illustration.render(product.type, product.palette) +
        '</div>' +
        '<div class="gallery-thumbs" role="group" aria-label="Pilih gambar produk">' +
          [0, 1, 2, 3].map(i =>
            '<button type="button" class="gallery-thumb' + (i === 0 ? ' active' : '') + '" data-photo="' + i + '" aria-label="Gambar ' + (i + 1) + '" aria-pressed="' + (i === 0) + '">' +
              window.Illustration.render(product.type, product.palette + i) +
            '</button>'
          ).join('') +
        '</div>' +
      '</div>' +

      '<div class="buybox">' +
        '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">' +
          (product.official ? '<span class="pill-official">' + icon('shield') + 'Toko Resmi</span>' : '') +
          (product.flash ? '<span class="pill-hot">⚡ Flash Sale</span>' : '') +
        '</div>' +
        '<h1>' + esc(product.name) + '</h1>' +
        '<div class="rating-line">' +
          '<span class="score">' + icon('star') + product.rating + '</span>' +
          '<span>(' + product.reviews.toLocaleString('id-ID') + ' ulasan)</span>' +
          '<span class="dotsep">•</span>' +
          '<span>' + soldLabel(product.sold) + ' terjual</span>' +
          '<span class="dotsep">•</span>' +
          '<a class="link" href="#" data-goto-reviews>Lihat ulasan</a>' +
        '</div>' +

        '<div class="price-panel">' +
          '<div class="price-row">' +
            '<span class="price-now">' + rupiah(product.price) + '</span>' +
            (product.oldPrice ? '<span class="price-old">' + rupiah(product.oldPrice) + '</span>' : '') +
            (disc ? '<span class="price-disc">-' + disc + '%</span>' : '') +
          '</div>' +
          '<div class="price-note">Cicilan 0% mulai ' + rupiah(Math.ceil((product.price / 12) / 1000) * 1000) + '/bulan</div>' +
        '</div>' +

        (variants.length ?
          '<div class="variant-group">' +
            '<div class="variant-label">' + esc(product.variantLabel || 'Varian') + '<span id="variant-chosen">' + esc(selectedVariant) + '</span></div>' +
            '<div class="variant-chips" role="group" aria-label="Pilih ' + esc(product.variantLabel || 'varian') + '">' +
              variants.map((v, i) =>
                '<button type="button" class="vchip' + (i === 0 ? ' active' : '') + '" data-variant="' + esc(v) + '" aria-pressed="' + (i === 0) + '">' + esc(v) + '</button>'
              ).join('') +
            '</div>' +
          '</div>' : '') +

        '<div class="qty-line">' +
          '<div class="qty-label">Jumlah<small>Stok tersisa ' + product.stock + '</small></div>' +
          '<div class="qty">' +
            '<button type="button" data-qty-minus aria-label="Kurangi jumlah">' + icon('minus') + '</button>' +
            '<input id="qty-input" type="number" value="1" min="1" max="' + maxQty + '" inputmode="numeric" aria-label="Jumlah produk">' +
            '<button type="button" data-qty-plus aria-label="Tambah jumlah">' + icon('plus') + '</button>' +
          '</div>' +
        '</div>' +

        '<div class="buy-actions">' +
          '<button type="button" class="btn btn-outline btn-lg" data-add-cart>' + icon('cart') + 'Keranjang</button>' +
          '<button type="button" class="btn btn-accent btn-lg" data-buy-now>' + icon('bag') + 'Beli Sekarang</button>' +
        '</div>' +
        '<div class="aux-actions">' +
          '<button type="button" class="btn btn-outline btn-sm' + (Wishlist.has(product.id) ? ' active' : '') + '" data-wish="' + product.id + '" aria-pressed="' + Wishlist.has(product.id) + '">' + icon('heart') + 'Favorit</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-share>' + icon('share') + 'Bagikan</button>' +
        '</div>' +

        '<div class="seller-mini">' +
          '<span class="avatar" style="background:linear-gradient(140deg,' + pal.accent + ',' + pal.dark + ')">' + esc(storeInitials) + '</span>' +
          '<div class="seller-mini-body">' +
            '<strong>' + esc(store.name) + (store.official ? icon('shield') : '') + '</strong>' +
            '<span>★ ' + store.rating + ' · ' + esc(store.location) + ' · Respon ' + esc(store.response || '-') + '</span>' +
          '</div>' +
          '<a class="btn btn-soft btn-sm" href="jelajahi.html?store=' + store.id + '">Kunjungi</a>' +
        '</div>' +

        '<div class="perks">' +
          '<div class="perk">' + icon('truck') + 'Gratis ongkir untuk pesanan pertama</div>' +
          '<div class="perk">' + icon('shield') + 'Garansi resmi &amp; 100% original</div>' +
          '<div class="perk">' + icon('refresh') + 'Pengembalian gratis dalam 7 hari</div>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="tabs-card">' +
      '<div class="tabs-head" role="tablist" aria-label="Informasi produk">' +
        '<button type="button" class="tab-btn active" data-tab="desc" role="tab" aria-selected="true">Deskripsi</button>' +
        '<button type="button" class="tab-btn" data-tab="spec" role="tab" aria-selected="false">Spesifikasi</button>' +
        '<button type="button" class="tab-btn" data-tab="reviews" role="tab" aria-selected="false">Ulasan (' + product.reviews.toLocaleString('id-ID') + ')</button>' +
      '</div>' +

      '<div class="tab-panel active" data-panel="desc" role="tabpanel">' +
        '<p class="desc-text">' + esc(product.desc) + '</p>' +
        '<ul class="highlight-list">' +
          product.highlights.map(h => '<li>' + icon('check') + esc(h) + '</li>').join('') +
        '</ul>' +
      '</div>' +

      '<div class="tab-panel" data-panel="spec" role="tabpanel">' +
        '<dl class="spec-table">' +
          product.specs.map(s => '<div class="spec-row"><dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd></div>').join('') +
        '</dl>' +
      '</div>' +

      '<div class="tab-panel" data-panel="reviews" role="tabpanel">' +
        '<div class="reviews-wrap">' +
          '<div class="rating-summary">' +
            '<div class="rating-big">' + product.rating + '<small>/5</small></div>' +
            '<div class="rating-stars">' + starRow(product.rating) + '</div>' +
            '<p>' + product.reviews.toLocaleString('id-ID') + ' ulasan pembeli</p>' +
            '<div class="rating-bars">' +
              reviewBars.map((w, i) => '<div class="rating-bar"><span>' + (5 - i) + '</span><div class="track"><span style="width:' + w + '%"></span></div></div>').join('') +
            '</div>' +
          '</div>' +
          '<div class="review-list">' +
            reviews.map((r, i) => {
              const rp = window.Illustration.palette(product.palette + i + 2);
              const init = r.name.split(' ').map(x => x.charAt(0)).join('').slice(0, 2).toUpperCase();
              return '<article class="review">' +
                '<div class="review-head">' +
                  '<span class="review-avatar" style="background:linear-gradient(140deg,' + rp.accent + ',' + rp.dark + ');color:#fff">' + esc(init) + '</span>' +
                  '<div><div class="review-name">' + esc(r.name) + '</div><div class="review-date">' + esc(r.date) + '</div></div>' +
                  '<span class="review-stars">' + starRow(r.rating) + '</span>' +
                '</div>' +
                '<p>' + esc(r.text) + '</p>' +
                '<div class="review-helpful"><button type="button" data-helpful>' + icon('check') + 'Membantu (<span>' + r.helpful + '</span>)</button></div>' +
              '</article>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>' +

    (related.length ?
      '<section class="section related" aria-label="Produk serupa">' +
        '<div class="section-head">' +
          '<div><h2 class="section-title">Produk serupa</h2><p class="section-sub">Masih dari kategori ' + esc(category.name) + '.</p></div>' +
          '<a class="link-more" href="jelajahi.html?cat=' + category.slug + '">Lihat semua' + icon('arrowRight') + '</a>' +
        '</div>' +
        '<div class="product-grid">' + related.map(p => window.Pasarika.productCard(p)).join('') + '</div>' +
      '</section>' : '');

  /* ---------- Variant & qty ---------- */
  const qtyInput = $('#qty-input');

  function setQty(value) {
    qty = Math.max(1, Math.min(maxQty, parseInt(value, 10) || 1));
    if (qtyInput) qtyInput.value = qty;
  }

  root.addEventListener('click', function (e) {
    const photo = e.target.closest('[data-photo]');
    if (photo) {
      const idx = Number(photo.getAttribute('data-photo'));
      const main = $('#gallery-main');
      if (main) main.innerHTML = window.Illustration.render(product.type, product.palette + idx);
      $$('.gallery-thumb', root).forEach(t => {
        const active = t === photo;
        t.classList.toggle('active', active);
        t.setAttribute('aria-pressed', String(active));
      });
      return;
    }

    const variant = e.target.closest('[data-variant]');
    if (variant) {
      selectedVariant = variant.getAttribute('data-variant');
      $$('.vchip', root).forEach(v => {
        const active = v === variant;
        v.classList.toggle('active', active);
        v.setAttribute('aria-pressed', String(active));
      });
      const chosen = $('#variant-chosen');
      if (chosen) chosen.textContent = selectedVariant;
      return;
    }

    if (e.target.closest('[data-qty-minus]')) { setQty(qty - 1); return; }
    if (e.target.closest('[data-qty-plus]')) { setQty(qty + 1); return; }

    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      Cart.add(product.id, qty, selectedVariant);
      toast('Ditambahkan ke keranjang' + (selectedVariant ? ' (' + selectedVariant + ')' : '') + '.');
      return;
    }

    const buyBtn = e.target.closest('[data-buy-now]');
    if (buyBtn) {
      Cart.add(product.id, qty, selectedVariant);
      location.href = 'checkout.html';
      return;
    }

    const share = e.target.closest('[data-share]');
    if (share) {
      const url = location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          toast('Tautan produk disalin.');
        }).catch(function () {
          toast('Salin tautan ini: ' + url, 'warn');
        });
      } else {
        toast('Salin tautan ini: ' + url, 'warn');
      }
      return;
    }

    const tab = e.target.closest('[data-tab]');
    if (tab) {
      const key = tab.getAttribute('data-tab');
      $$('.tab-btn', root).forEach(b => {
        const active = b === tab;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      $$('.tab-panel', root).forEach(p => p.classList.toggle('active', p.getAttribute('data-panel') === key));
      return;
    }

    const gotoReviews = e.target.closest('[data-goto-reviews]');
    if (gotoReviews) {
      e.preventDefault();
      const target = $('[data-tab="reviews"]', root);
      if (target) {
        target.click();
        $('.tabs-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    const helpful = e.target.closest('[data-helpful]');
    if (helpful) {
      if (helpful.disabled) return;
      const span = helpful.querySelector('span');
      if (span) span.textContent = String(Number(span.textContent) + 1);
      helpful.disabled = true;
      helpful.style.opacity = '.65';
      toast('Terima kasih, masukanmu membantu pembeli lain.');
    }
  });

  if (qtyInput) {
    qtyInput.addEventListener('change', function () { setQty(qtyInput.value); });
    qtyInput.addEventListener('blur', function () { setQty(qtyInput.value); });
  }
})();
