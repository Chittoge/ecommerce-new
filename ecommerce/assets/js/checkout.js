/* =========================================================
   PASARIKA — halaman checkout
   ========================================================= */
(function () {
  'use strict';
  const { $, $$, esc, rupiah, icon, toast, Cart, Auth, storage } = window.Pasarika;
  const D = window.PASARIKA;

  const root = $('#checkout-root');
  if (!root) return;

  const ORDERS_KEY = 'pasarika.orders.v1';
  const SHIPPING = {
    reguler: { label: 'Reguler', note: 'Estimasi 2–4 hari kerja', cost: 12000 },
    kargo: { label: 'Kargo Hemat', note: 'Estimasi 4–7 hari kerja', cost: 7000 },
    instan: { label: 'Instan', note: 'Tiba dalam 1–2 jam (area tertentu)', cost: 24000 }
  };
  const PAYMENTS = {
    'va-bca': { label: 'Virtual Account BCA', note: 'Bayar via m-banking atau ATM' },
    'va-mandiri': { label: 'Virtual Account Mandiri', note: 'Bayar via Livin’ by Mandiri' },
    qris: { label: 'QRIS / GoPay', note: 'Scan QR dari aplikasi e-wallet' },
    cod: { label: 'Bayar di Tempat', note: 'Bayar tunai saat pesanan tiba' }
  };

  const user = Auth.get();
  const userEmail = user ? user.email : '';

  let shippingKey = 'reguler';
  let paymentKey = 'va-bca';
  let voucher = null;
  let voucherError = '';
  let currentItems = Cart.selected()
    .map(it => ({ item: it, product: D.products.find(p => p.id === it.id) }))
    .filter(x => x.product);
  const formState = {
    name: user ? user.name : '',
    phone: '',
    email: userEmail,
    address: '',
    city: '',
    postal: '',
    notes: ''
  };

  const subtotal = () => currentItems.reduce((sum, x) => sum + x.product.price * x.item.qty, 0);
  const oldSubtotal = () => currentItems.reduce((sum, x) => sum + (x.product.oldPrice || x.product.price) * x.item.qty, 0);
  const itemCount = () => currentItems.reduce((sum, x) => sum + x.item.qty, 0);

  function shippingCost() {
    if (voucher && voucher.type === 'shipping') return 0;
    const base = SHIPPING[shippingKey].cost;
    if (shippingKey === 'reguler' && subtotal() >= 300000) return 0;
    return base;
  }

  function voucherDiscount() {
    if (!voucher) return 0;
    if (voucher.type === 'percent') return Math.min(voucher.max || Infinity, Math.round(subtotal() * voucher.value / 100));
    if (voucher.type === 'fixed') return Math.min(voucher.value, subtotal());
    return 0;
  }

  function grandTotal() {
    return Math.max(0, subtotal() + shippingCost() - voucherDiscount());
  }

  function shippingLabel() {
    if (shippingCost() === 0 && shippingKey === 'reguler' && !(voucher && voucher.type === 'shipping')) {
      return SHIPPING[shippingKey].label + ' · Gratis';
    }
    return SHIPPING[shippingKey].label;
  }

  /* ---------- Empty state ---------- */
  function renderEmpty() {
    root.innerHTML =
      '<div class="empty">' +
        '<div class="empty-icon">🛒</div>' +
        '<h2>Belum ada produk untuk di-checkout</h2>' +
        '<p>Pilih produk di keranjang terlebih dahulu, lalu lanjutkan ke checkout. Produk yang tidak dicentang tidak akan diproses.</p>' +
        '<a class="btn btn-primary" href="keranjang.html">Buka keranjang</a>' +
      '</div>';
  }

  /* ---------- Main render ---------- */
  function render() {
    if (!currentItems.length) { renderEmpty(); return; }

    const chipHints = D.vouchers.map(v =>
      '<button type="button" class="voucher-hint" data-use-voucher="' + v.code + '">' + v.code + ' · ' + esc(v.label) + '</button>'
    ).join('');

    root.innerHTML =
      '<form class="checkout-layout" id="checkout-form" novalidate>' +
        '<div>' +
          '<section class="checkout-card">' +
            '<div class="step-head"><span class="step-num">1</span><h2>Informasi Pembeli</h2><span class="step-note">* wajib diisi</span></div>' +
            '<div class="form-grid">' +
              '<div class="field"><label for="co-name">Nama lengkap *</label><input id="co-name" name="name" type="text" autocomplete="name" placeholder="Nama penerima" value="' + esc(formState.name) + '"></div>' +
              '<div class="field"><label for="co-phone">Nomor HP *</label><input id="co-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xxxxxxxxxx" value="' + esc(formState.phone) + '"></div>' +
              '<div class="field full"><label for="co-email">Email *</label><input id="co-email" name="email" type="email" autocomplete="email" placeholder="nama@email.com" value="' + esc(formState.email) + '"><small style="font-size:10.5px;color:#837D97">Struk dan update pesanan dikirim ke email ini.</small></div>' +
            '</div>' +
          '</section>' +

          '<section class="checkout-card">' +
            '<div class="step-head"><span class="step-num">2</span><h2>Alamat Pengiriman</h2></div>' +
            '<div class="form-grid">' +
              '<div class="field full"><label for="co-address">Alamat lengkap *</label><textarea id="co-address" name="address" autocomplete="street-address" placeholder="Nama jalan, nomor rumah, kelurahan, kecamatan">' + esc(formState.address) + '</textarea></div>' +
              '<div class="field"><label for="co-city">Kota / Kabupaten *</label><input id="co-city" name="city" type="text" autocomplete="address-level2" placeholder="Contoh: Jakarta Selatan" value="' + esc(formState.city) + '"></div>' +
              '<div class="field"><label for="co-postal">Kode pos *</label><input id="co-postal" name="postal" type="text" inputmode="numeric" maxlength="5" autocomplete="postal-code" placeholder="12345" value="' + esc(formState.postal) + '"></div>' +
              '<div class="field full"><label for="co-notes">Catatan untuk kurir (opsional)</label><input id="co-notes" name="notes" type="text" placeholder="Contoh: titip ke resepsionis" value="' + esc(formState.notes) + '"></div>' +
            '</div>' +
          '</section>' +

          '<section class="checkout-card">' +
            '<div class="step-head"><span class="step-num">3</span><h2>Metode Pengiriman</h2></div>' +
            '<div class="option-grid">' +
              Object.keys(SHIPPING).map(key => {
                const opt = SHIPPING[key];
                const free = key === 'reguler' && subtotal() >= 300000;
                return '<label class="radio-card">' +
                  '<input type="radio" name="shipping" value="' + key + '"' + (key === shippingKey ? ' checked' : '') + '>' +
                  '<span class="radio-dot"></span>' +
                  '<span class="radio-body"><strong>' + esc(opt.label) + (key === 'reguler' ? ' · Diskon ongkir' : '') + '</strong><span>' + esc(opt.note) + '</span></span>' +
                  '<span class="radio-price">' + (free ? 'Gratis' : rupiah(opt.cost)) + '</span>' +
                '</label>';
              }).join('') +
            '</div>' +
          '</section>' +

          '<section class="checkout-card">' +
            '<div class="step-head"><span class="step-num">4</span><h2>Metode Pembayaran</h2></div>' +
            '<div class="option-grid">' +
              Object.keys(PAYMENTS).map(key => {
                const opt = PAYMENTS[key];
                const logo = key === 'cod' ? 'COD' : (key === 'qris' ? 'QRIS' : (key === 'va-bca' ? 'BCA' : 'MDR'));
                return '<label class="radio-card">' +
                  '<input type="radio" name="payment" value="' + key + '"' + (key === paymentKey ? ' checked' : '') + '>' +
                  '<span class="radio-dot"></span>' +
                  '<span class="radio-logo">' + logo + '</span>' +
                  '<span class="radio-body"><strong>' + esc(opt.label) + '</strong><span>' + esc(opt.note) + '</span></span>' +
                '</label>';
              }).join('') +
            '</div>' +
          '</section>' +

          '<section class="checkout-card">' +
            '<div class="step-head"><span class="step-num">5</span><h2>Kode Promo</h2></div>' +
            '<div class="voucher-box">' +
              '<input id="voucher-input" type="text" placeholder="Masukkan kode promo" autocomplete="off" aria-label="Kode promo" value="' + (voucher ? voucher.code : '') + '">' +
              '<button type="button" class="btn btn-outline" id="apply-voucher">Pakai</button>' +
            '</div>' +
            '<p class="voucher-msg' + (voucherError ? ' error' : '') + '" id="voucher-msg">' + esc(voucherError || (voucher ? voucher.label + ' berhasil dipasang.' : '')) + '</p>' +
            '<div class="voucher-hints">' + chipHints + '</div>' +
          '</section>' +
        '</div>' +

        '<aside class="summary co-summary" aria-label="Ringkasan pesanan">' +
          '<h2>Ringkasan Pesanan</h2>' +
          '<div class="co-items">' +
            currentItems.map(x => {
              const p = x.product;
              return '<div class="co-item">' +
                '<span class="co-thumb">' + window.Illustration.render(p.type, p.palette) + '</span>' +
                '<div class="co-item-info"><strong>' + esc(p.name) + '</strong><span>' + x.item.qty + ' × ' + rupiah(p.price) + (x.item.variant ? ' · ' + esc(x.item.variant) : '') + '</span></div>' +
                '<span class="co-item-price">' + rupiah(p.price * x.item.qty) + '</span>' +
              '</div>';
            }).join('') +
          '</div>' +
          '<a class="link-more" href="keranjang.html" style="font-size:11px;margin-bottom:10px;display:inline-flex">Ubah di keranjang' + icon('arrowRight') + '</a>' +
          '<div class="summary-row"><span>Subtotal (' + itemCount() + ' item)</span><span id="sum-subtotal">' + rupiah(subtotal()) + '</span></div>' +
          '<div class="summary-row" id="sum-discount-row"' + (voucherDiscount() ? '' : ' hidden') + '><span>Diskon promo</span><span style="color:#0EA372" id="sum-discount">-' + rupiah(voucherDiscount()) + '</span></div>' +
          '<div class="summary-row"><span>Ongkos kirim</span><span id="sum-shipping">' + (shippingCost() ? rupiah(shippingCost()) : 'Gratis') + '</span></div>' +
          '<div class="summary-total"><span>Total bayar</span><b id="sum-total">' + rupiah(grandTotal()) + '</b></div>' +
          '<button class="btn btn-accent btn-block btn-lg" type="submit" id="place-order">Buat Pesanan' + icon('arrowRight') + '</button>' +
          '<div class="summary-note">' + icon('shield') + '<span>Dengan menekan “Buat Pesanan”, kamu menyetujui Syarat &amp; Ketentuan Pasarika. Ini adalah transaksi demo.</span></div>' +
          '<div class="summary-trust">' +
            '<span>' + icon('lock') + 'Pembayaran terenkripsi</span>' +
            '<span>' + icon('truck') + 'Dikirim oleh kurir terpercaya</span>' +
            '<span>' + icon('refresh') + 'Garansi pengembalian 7 hari</span>' +
          '</div>' +
          '<div class="pay-secure">' + icon('shield') + 'Total sudah termasuk pajak &amp; biaya layanan</div>' +
        '</aside>' +
      '</form>';

    bindForm();
    updateSummary();
  }

  /* ---------- Summary ---------- */
  function updateSummary() {
    const set = (id, text) => { const el = $('#' + id); if (el) el.textContent = text; };
    set('sum-subtotal', rupiah(subtotal()));
    set('sum-shipping', shippingCost() ? rupiah(shippingCost()) : 'Gratis');
    set('sum-total', rupiah(grandTotal()));
    set('sum-discount', '-' + rupiah(voucherDiscount()));
    const discRow = $('#sum-discount-row');
    if (discRow) discRow.hidden = voucherDiscount() === 0;
    const msg = $('#voucher-msg');
    if (msg) {
      msg.textContent = voucherError || (voucher ? voucher.label + ' berhasil dipasang.' : '');
      msg.classList.toggle('error', !!voucherError);
    }
    const input = $('#voucher-input');
    if (input && voucher) input.value = voucher.code;
  }

  /* ---------- Form ---------- */
  function bindForm() {
    const form = $('#checkout-form');
    if (!form) return;

    form.addEventListener('input', function (e) {
      const target = e.target;
      if (!target.name || !(target.name in formState)) return;
      if (target.name === 'shipping' || target.name === 'payment') return;
      formState[target.name] = target.value;
      target.removeAttribute('aria-invalid');
      target.style.borderColor = '';
    });

    form.addEventListener('change', function (e) {
      const target = e.target;
      if (target.name === 'shipping') {
        shippingKey = target.value;
        updateSummary();
      }
      if (target.name === 'payment') {
        paymentKey = target.value;
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      submitOrder();
    });

    const applyBtn = $('#apply-voucher');
    if (applyBtn) {
      applyBtn.addEventListener('click', function () {
        applyVoucher(($('#voucher-input').value || '').trim());
      });
    }

    const voucherInput = $('#voucher-input');
    if (voucherInput) {
      voucherInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          applyVoucher(voucherInput.value.trim());
        }
      });
    }

    root.addEventListener('click', function (e) {
      const hint = e.target.closest('[data-use-voucher]');
      if (hint) {
        const code = hint.getAttribute('data-use-voucher');
        const input = $('#voucher-input');
        if (input) input.value = code;
        applyVoucher(code);
      }
    });
  }

  function applyVoucher(code) {
    const found = D.vouchers.find(v => v.code.toUpperCase() === String(code || '').toUpperCase());
    if (!found) {
      voucher = null;
      voucherError = 'Kode promo tidak ditemukan. Coba HEMAT10, ONGKIRGRATIS, atau PASARIKA25.';
      updateSummary();
      toast('Kode promo tidak valid.', 'error');
      return;
    }
    if (subtotal() < found.min) {
      voucher = null;
      voucherError = 'Minimal belanja ' + rupiah(found.min) + ' untuk memakai ' + found.code + '.';
      updateSummary();
      toast('Belum memenuhi minimal belanja.', 'warn');
      return;
    }
    voucher = found;
    voucherError = '';
    updateSummary();
    toast('Kode ' + found.code + ' berhasil dipasang.');
  }

  function invalid(el) {
    if (!el) return;
    el.setAttribute('aria-invalid', 'true');
    el.style.borderColor = '#EF4444';
    el.focus();
  }

  function submitOrder() {
    if (!currentItems.length) { toast('Keranjang tidak berisi produk.', 'error'); return; }

    const name = ($('#co-name').value || '').trim();
    const phone = ($('#co-phone').value || '').trim();
    const email = ($('#co-email').value || '').trim();
    const address = ($('#co-address').value || '').trim();
    const city = ($('#co-city').value || '').trim();
    const postal = ($('#co-postal').value || '').trim();

    if (name.length < 2) { toast('Masukkan nama lengkap penerima.', 'error'); invalid($('#co-name')); return; }
    if (!/^[0-9+\-\s]{9,16}$/.test(phone)) { toast('Nomor HP tidak valid.', 'error'); invalid($('#co-phone')); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast('Alamat email tidak valid.', 'error'); invalid($('#co-email')); return; }
    if (address.length < 10) { toast('Alamat terlalu singkat. Lengkapi nama jalan dan nomor rumah.', 'error'); invalid($('#co-address')); return; }
    if (city.length < 2) { toast('Masukkan kota atau kabupaten.', 'error'); invalid($('#co-city')); return; }
    if (!/^\d{5}$/.test(postal)) { toast('Kode pos harus 5 digit angka.', 'error'); invalid($('#co-postal')); return; }

    const order = {
      id: 'PSR-' + Date.now().toString().slice(-8) + '-' + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toISOString(),
      status: 'Menunggu pembayaran',
      name: name,
      email: email,
      phone: phone,
      address: address + ', ' + city + ' ' + postal,
      notes: ($('#co-notes').value || '').trim(),
      shipping: shippingLabel(),
      shippingCost: shippingCost(),
      payment: PAYMENTS[paymentKey].label,
      voucher: voucher ? voucher.code : '',
      subtotal: subtotal(),
      discount: voucherDiscount(),
      total: grandTotal(),
      items: currentItems.map(x => ({
        id: x.product.id,
        name: x.product.name,
        qty: x.item.qty,
        variant: x.item.variant,
        price: x.product.price
      }))
    };

    const orders = storage.get(ORDERS_KEY, []);
    storage.set(ORDERS_KEY, [order].concat(Array.isArray(orders) ? orders : []));
    Cart.removeSelected();
    currentItems = [];

    renderSuccess(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    launchConfetti();
  }

  /* ---------- Success ---------- */
  function renderSuccess(order) {
    const dateLabel = new Date(order.date).toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric'
    });

    root.innerHTML =
      '<div class="success-wrap">' +
        '<div class="success-check">' + icon('check') + '</div>' +
        '<h1>Pesanan berhasil dibuat!</h1>' +
        '<p>Terima kasih, ' + esc(order.name.split(' ')[0]) + '. Pesananmu sudah kami terima dan sedang menunggu pembayaran. Ini adalah transaksi demo, tidak ada tagihan sungguhan.</p>' +
        '<div class="order-box">' +
          '<div class="order-cell"><span>Nomor pesanan</span><strong class="accent">' + esc(order.id) + '</strong></div>' +
          '<div class="order-cell"><span>Total bayar</span><strong>' + rupiah(order.total) + '</strong></div>' +
          '<div class="order-cell"><span>Metode pembayaran</span><strong>' + esc(order.payment) + '</strong></div>' +
          '<div class="order-cell"><span>Pengiriman</span><strong>' + esc(order.shipping) + '</strong></div>' +
          '<div class="order-cell"><span>Dikirim ke</span><strong>' + esc(order.name) + '<br>' + esc(order.address) + '</strong></div>' +
          '<div class="order-cell"><span>Tanggal</span><strong>' + esc(dateLabel) + '</strong></div>' +
        '</div>' +
        '<div class="success-actions">' +
          '<a class="btn btn-primary" href="akun.html">Lihat pesanan saya</a>' +
          '<a class="btn btn-outline" href="jelajahi.html">Lanjut belanja</a>' +
        '</div>' +
        '<p class="success-note">Simpan nomor pesanan di atas. Status pesanan dapat dilihat kapan saja di halaman Akun Saya.</p>' +
      '</div>';
  }

  function launchConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const wrap = document.createElement('div');
    wrap.className = 'confetti';
    const colors = ['#7C3AED', '#FF6B35', '#FFB020', '#34D399', '#60A5FA', '#F472B6'];
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement('span');
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = (2.4 + Math.random() * 1.8) + 's';
      piece.style.animationDelay = (Math.random() * .5) + 's';
      piece.style.opacity = String(.55 + Math.random() * .45);
      wrap.appendChild(piece);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 5200);
  }

  render();
})();
