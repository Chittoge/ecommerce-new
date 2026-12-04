/* =========================================================
   PASARIKA — beranda
   ========================================================= */
(function () {
  'use strict';
  const { $, $$, esc, rupiah, soldLabel, icon, toast, productCard } = window.Pasarika;
  const D = window.PASARIKA;

  const slides = D.heroSlides;

  /* ---------- Hero ---------- */
  function renderHero() {
    const slider = $('#hero-slider');
    if (!slider) return;

    slider.innerHTML = slides.map((s, i) =>
      '<div class="slide slide-' + s.theme + (i === 0 ? ' active' : '') + '" data-slide="' + i + '" aria-hidden="' + (i !== 0) + '">' +
        '<div class="slide-copy">' +
          '<span class="slide-eyebrow"><span class="dot"></span>' + esc(s.eyebrow) + '</span>' +
          '<h1>' + s.title + '</h1>' +
          '<p>' + esc(s.desc) + '</p>' +
          '<div class="slide-actions">' +
            '<a class="btn btn-light btn-lg" href="' + s.href + '">' + esc(s.cta) + icon('arrowRight') + '</a>' +
            '<span class="note">' + icon('shield') + 'Pembayaran aman</span>' +
          '</div>' +
        '</div>' +
        '<div class="slide-art">' +
          '<div class="art-card">' + window.Illustration.render(s.art.type, s.art.palette) + '</div>' +
          '<span class="float-tag t1">' + icon('sparkle') + esc(s.tag) + '</span>' +
          '<span class="float-tag t2"><span class="star">★</span> 4.9 rating pembeli</span>' +
        '</div>' +
      '</div>'
    ).join('') +
    '<div class="slide-dots" role="tablist" aria-label="Pilih promo">' +
      slides.map((s, i) =>
        '<button type="button" class="' + (i === 0 ? 'active' : '') + '" data-goto="' + i + '" role="tab" aria-label="Promo ' + (i + 1) + '" aria-selected="' + (i === 0) + '"></button>'
      ).join('') +
    '</div>' +
    '<div class="slide-nav">' +
      '<button type="button" data-hero-prev aria-label="Promo sebelumnya">' + icon('chevronLeft') + '</button>' +
      '<button type="button" data-hero-next aria-label="Promo berikutnya">' + icon('chevronRight') + '</button>' +
    '</div>';

    let current = 0;
    let timer = null;

    function show(index) {
      const total = slides.length;
      current = (index + total) % total;
      $$('.slide', slider).forEach(el => {
        const active = Number(el.getAttribute('data-slide')) === current;
        el.classList.toggle('active', active);
        el.setAttribute('aria-hidden', String(!active));
      });
      $$('.slide-dots button', slider).forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
        dot.setAttribute('aria-selected', String(i === current));
      });
    }

    function startAuto() {
      stopAuto();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      timer = setInterval(function () { show(current + 1); }, 6500);
    }
    function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }

    slider.addEventListener('click', function (e) {
      const dot = e.target.closest('[data-goto]');
      if (dot) { show(Number(dot.getAttribute('data-goto'))); startAuto(); return; }
      if (e.target.closest('[data-hero-next]')) { show(current + 1); startAuto(); return; }
      if (e.target.closest('[data-hero-prev]')) { show(current - 1); startAuto(); return; }
    });

    slider.addEventListener('mouseenter', stopAuto);
    slider.addEventListener('mouseleave', startAuto);
    startAuto();
  }

  function renderPromoMini() {
    const host = $('#hero-side');
    if (!host) return;
    const promos = [
      { theme: 'mini-violet', eyebrow: 'Spesial hari ini', title: 'Cashback hingga 50%', link: 'Belanja sekarang', href: 'jelajahi.html?promo=flash', art: { type: 'earbuds', palette: 3 } },
      { theme: 'mini-peach', eyebrow: 'Gratis ongkir', title: 'Tanpa minimum belanja', link: 'Pakai kode ONGKIRGRATIS', href: 'jelajahi.html', art: { type: 'tumbler', palette: 7 } }
    ];
    host.innerHTML = promos.map(p =>
      '<a class="mini-promo ' + p.theme + '" href="' + p.href + '">' +
        '<div class="mini-copy">' +
          '<span class="mini-eyebrow">' + esc(p.eyebrow) + '</span>' +
          '<h3>' + esc(p.title) + '</h3>' +
          '<span class="mini-link">' + esc(p.link) + icon('arrowRight') + '</span>' +
        '</div>' +
        '<div class="mini-art">' + window.Illustration.render(p.art.type, p.art.palette) + '</div>' +
      '</a>'
    ).join('');
  }

  /* ---------- Trust ---------- */
  function renderTrust() {
    const host = $('#trust');
    if (!host) return;
    const items = [
      { icon: 'shield', title: 'Pembayaran Aman', text: 'Transaksi terenkripsi' },
      { icon: 'truck', title: 'Gratis Ongkir', text: 'Untuk pesanan pertama' },
      { icon: 'refresh', title: 'Garansi 7 Hari', text: 'Pengembalian mudah' },
      { icon: 'headset', title: 'Bantuan 24/7', text: 'Tim siap membantu' }
    ];
    host.innerHTML = items.map(it =>
      '<div class="trust-item">' +
        '<span class="trust-icon">' + icon(it.icon) + '</span>' +
        '<div><strong>' + it.title + '</strong><span>' + it.text + '</span></div>' +
      '</div>'
    ).join('');
  }

  /* ---------- Categories ---------- */
  function renderCategories() {
    const host = $('#categories');
    if (!host) return;
    host.innerHTML =
      '<div class="section-head">' +
        '<div><h2 class="section-title">Jelajahi kategori</h2><p class="section-sub">Mulai dari kebutuhan harian sampai hobi yang bikin semangat.</p></div>' +
        '<a class="link-more" href="jelajahi.html">Semua kategori' + icon('arrowRight') + '</a>' +
      '</div>' +
      '<div class="cat-grid">' + D.categories.map(c => {
        const count = D.products.filter(p => p.category === c.slug).length;
        return '<a class="cat-card" href="jelajahi.html?cat=' + c.slug + '">' +
          '<span class="cat-icon" style="--tint:' + c.tint + '">' + c.icon + '</span>' +
          '<span class="cat-name">' + esc(c.name) + '</span>' +
          '<span class="cat-count">' + count + ' produk</span>' +
        '</a>';
      }).join('') + '</div>';
  }

  /* ---------- Flash sale ---------- */
  function renderFlash() {
    const host = $('#flash');
    if (!host) return;
    const items = D.products.filter(p => p.flash);
    host.innerHTML =
      '<div class="flash-head">' +
        '<div class="flash-title-wrap">' +
          '<span class="flash-bolt">⚡</span>' +
          '<div><h2>Flash Sale Hari Ini</h2><p>Harga spesial, jumlah terbatas.</p></div>' +
        '</div>' +
        '<div class="flash-right">' +
          '<div class="countdown" aria-label="Sisa waktu flash sale">' +
            '<span class="countdown-label">Berakhir dalam</span>' +
            '<span class="countdown-cell" data-cd="h">00</span><span class="countdown-sep">:</span>' +
            '<span class="countdown-cell" data-cd="m">00</span><span class="countdown-sep">:</span>' +
            '<span class="countdown-cell" data-cd="s">00</span>' +
          '</div>' +
          '<a class="link-more" href="jelajahi.html?promo=flash">Lihat semua' + icon('arrowRight') + '</a>' +
        '</div>' +
      '</div>' +
      '<div class="rail">' + items.map(p => productCard(p, { flash: true })).join('') + '</div>';

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  function updateCountdown() {
    const now = new Date();
    const end = new Date(now);
    end.setHours(24, 0, 0, 0);
    let diff = Math.max(0, Math.floor((end - now) / 1000));
    const h = Math.floor(diff / 3600);
    diff -= h * 3600;
    const m = Math.floor(diff / 60);
    const s = diff - m * 60;
    const pad = (n) => String(n).padStart(2, '0');
    $$('[data-cd="h"]').forEach(el => { el.textContent = pad(h); });
    $$('[data-cd="m"]').forEach(el => { el.textContent = pad(m); });
    $$('[data-cd="s"]').forEach(el => { el.textContent = pad(s); });
  }

  /* ---------- Promo tiles ---------- */
  function renderPromotions() {
    const host = $('#promotions');
    if (!host) return;
    const tiles = [
      { cls: 'promo-lavender', eyebrow: 'Gadget Fest', title: 'Diskon s.d. 40%', text: 'Audio, kamera, dan aksesori pilihan untuk produktivitas harian.', href: 'jelajahi.html?cat=elektronik', art: { type: 'camera', palette: 6 } },
      { cls: 'promo-sand', eyebrow: 'Rumah Impian', title: 'Cashback 30%', text: 'Perabot dan dekorasi hangat untuk sudut favorit di rumah.', href: 'jelajahi.html?cat=rumah', art: { type: 'chair', palette: 2 } },
      { cls: 'promo-blush', eyebrow: 'Beauty Week', title: 'Beli 2 Gratis 1', text: 'Perawatan kulit pilihan dari brand lokal favorit.', href: 'jelajahi.html?cat=kecantikan', art: { type: 'serum', palette: 5 } }
    ];
    host.innerHTML =
      '<div class="section-head">' +
        '<div><h2 class="section-title">Promo pilihan</h2><p class="section-sub">Kurasi minggu ini, biar belanja lebih hemat.</p></div>' +
      '</div>' +
      '<div class="promo-grid">' + tiles.map(t =>
        '<a class="promo-tile ' + t.cls + '" href="' + t.href + '">' +
          '<div class="promo-copy">' +
            '<span class="promo-eyebrow">' + esc(t.eyebrow) + '</span>' +
            '<h3>' + esc(t.title) + '</h3>' +
            '<p>' + esc(t.text) + '</p>' +
            '<span class="promo-link">Lihat promo' + icon('arrowRight') + '</span>' +
          '</div>' +
          '<div class="promo-art">' + window.Illustration.render(t.art.type, t.art.palette) + '</div>' +
        '</a>'
      ).join('') + '</div>';
  }

  /* ---------- Recommendations ---------- */
  function renderRecommendations() {
    const host = $('#recommendations');
    if (!host) return;
    const items = D.products.slice().sort((a, b) => b.sold - a.sold).slice(0, 10);
    host.innerHTML =
      '<div class="section-head">' +
        '<div><h2 class="section-title">Rekomendasi untukmu</h2><p class="section-sub">Produk paling banyak dicari dan ratingnya tinggi.</p></div>' +
        '<a class="link-more" href="jelajahi.html">Lihat semua' + icon('arrowRight') + '</a>' +
      '</div>' +
      '<div class="product-grid">' + items.map(p => productCard(p)).join('') + '</div>';
  }

  /* ---------- Stores ---------- */
  function renderStores() {
    const host = $('#stores');
    if (!host) return;
    const featured = ['s1', 's2', 's9', 's10'].map(id => D.stores.find(s => s.id === id)).filter(Boolean);
    host.innerHTML =
      '<div class="section-head">' +
        '<div><h2 class="section-title">Toko pilihan</h2><p class="section-sub">Penjual terverifikasi dengan layanan responsif.</p></div>' +
        '<a class="link-more" href="jelajahi.html">Jelajahi toko' + icon('arrowRight') + '</a>' +
      '</div>' +
      '<div class="store-grid">' + featured.map(s => {
        const pal = window.Illustration.palette(s.palette);
        const initials = s.name.split(' ').slice(0, 2).map(w => w.charAt(0)).join('').toUpperCase();
        const count = D.products.filter(p => p.storeId === s.id).length;
        return '<a class="store-card" href="jelajahi.html?store=' + s.id + '">' +
          '<span class="store-avatar" style="background:linear-gradient(140deg,' + pal.accent + ',' + pal.dark + ')">' + esc(initials) + '</span>' +
          '<span class="store-info">' +
            '<span class="store-name">' + esc(s.name) + (s.official ? icon('shield') : '') + '</span>' +
            '<span class="store-meta"><span class="star">' + icon('star') + s.rating + '</span> • ' + (s.followers >= 1000 ? Math.round(s.followers / 1000) + ' rb' : s.followers) + ' pengikut</span>' +
            '<span class="store-loc">' + icon('mapPin') + esc(s.location) + ' • ' + count + ' produk</span>' +
          '</span>' +
        '</a>';
      }).join('') + '</div>';
  }

  /* ---------- Newsletter ---------- */
  function renderNewsletter() {
    const host = $('#newsletter');
    if (!host) return;
    host.innerHTML =
      '<div class="cta-copy">' +
        '<span class="cta-eyebrow">✦ Newsletter Pasarika</span>' +
        '<h2>Promo terbaik, lebih dulu di inbox-mu.</h2>' +
        '<p>Dapatkan kode eksklusif, kurasi produk, dan pengingat flash sale. Tanpa spam, bisa berhenti kapan saja.</p>' +
      '</div>' +
      '<form class="newsletter" id="newsletter-form" novalidate>' +
        '<input type="email" name="email" placeholder="Masukkan email kamu" aria-label="Email untuk newsletter" required>' +
        '<button class="btn btn-light" type="submit">Berlangganan</button>' +
      '</form>';

    const form = $('#newsletter-form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = (form.email.value || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        toast('Masukkan alamat email yang valid.', 'error');
        form.email.focus();
        return;
      }
      form.reset();
      toast('Berhasil berlangganan! Voucher HEMAT10 sudah menantimu di checkout.');
    });
  }

  renderHero();
  renderPromoMini();
  renderTrust();
  renderCategories();
  renderFlash();
  renderPromotions();
  renderRecommendations();
  renderStores();
  renderNewsletter();
})();
