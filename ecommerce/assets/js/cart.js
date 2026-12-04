/* =========================================================
   PASARIKA — halaman keranjang
   ========================================================= */
(function () {
  'use strict';
  const { $, esc, rupiah, icon, toast, Cart, Wishlist, productCard } = window.Pasarika;
  const D = window.PASARIKA;

  const root = $('#cart-root');
  const subtitle = $('#cart-subtitle');
  if (!root) return;

  const storeById = (id) => D.stores.find(s => s.id === id) || { name: 'Pasarika', official: false };

  function lineTotal(p, item) {
    return p.price * item.qty;
  }

  function oldTotal(p, item) {
    return (p.oldPrice || p.price) * item.qty;
  }

  function render() {
    const items = Cart.items();

    if (!items.length) {
      const picks = D.products.slice().sort((a, b) => b.sold - a.sold).slice(0, 4);
      subtitle.textContent = 'Keranjang kamu masih kosong.';
      root.innerHTML =
        '<div class="empty">' +
          '<div class="empty-icon">🧺</div>' +
          '<h2>Keranjang kamu masih kosong</h2>' +
          '<p>Yuk isi dengan produk pilihan. Semua yang kamu simpan di sini akan menanti saat kamu kembali.</p>' +
          '<a class="btn btn-primary" href="jelajahi.html">Mulai belanja</a>' +
        '</div>' +
        '<section class="section" aria-label="Rekomendasi produk">' +
          '<div class="section-head"><div><h2 class="section-title">Mungkin kamu suka</h2>' +
          '<p class="section-sub">Beberapa produk favorit pembeli lain.</p></div>' +
          '<a class="link-more" href="jelajahi.html">Lihat semua' + icon('arrowRight') + '</a></div>' +
          '<div class="product-grid">' + picks.map(p => productCard(p)).join('') + '</div>' +
        '</section>';
      return;
    }

    subtitle.textContent = items.length + ' item dari ' +
      new Set(items.map(it => (D.products.find(p => p.id === it.id) || {}).storeId)).size + ' toko.';

    const groups = [];
    items.forEach(it => {
      const product = D.products.find(p => p.id === it.id);
      if (!product) return;
      let group = groups.find(g => g.storeId === product.storeId);
      if (!group) {
        group = { storeId: product.storeId, items: [] };
        groups.push(group);
      }
      group.items.push({ product: product, item: it });
    });

    const selected = Cart.selected();
    let subtotal = 0;
    let oldSum = 0;
    selected.forEach(it => {
      const p = D.products.find(pr => pr.id === it.id);
      if (p) { subtotal += lineTotal(p, it); oldSum += oldTotal(p, it); }
    });
    const saving = oldSum - subtotal;
    const selectedCount = selected.reduce((sum, it) => sum + it.qty, 0);
    const selectedLines = selected.length;

    const html =
      '<div class="cart-layout">' +
        '<div>' +
          '<div class="cart-card" style="margin-bottom:12px">' +
            '<div class="store-row">' +
              '<label class="check"><input type="checkbox" data-check-all' + (selectedLines === items.length && items.length ? ' checked' : '') + ' aria-label="Pilih semua produk"></label>' +
              '<span>Pilih semua (' + items.length + ' item)</span>' +
              '<button type="button" class="link-more" data-remove-selected style="margin-left:auto">Hapus yang dipilih</button>' +
            '</div>' +
          '</div>' +
          groups.map(g => {
            const store = storeById(g.storeId);
            const allChecked = g.items.every(x => x.item.checked);
            return '<section class="cart-store">' +
              '<div class="store-row">' +
                '<label class="check"><input type="checkbox" data-group-check="' + g.storeId + '"' + (allChecked ? ' checked' : '') + ' aria-label="Pilih semua produk dari ' + esc(store.name) + '"></label>' +
                icon('grid', 'icon-store') +
                '<span>' + esc(store.name) + '</span>' +
                (store.official ? '<span class="store-tag">Resmi</span>' : '') +
                '<a class="link-more" href="jelajahi.html?store=' + g.storeId + '">Kunjungi toko' + icon('chevronRight') + '</a>' +
              '</div>' +
              g.items.map(x => {
                const p = x.product;
                const it = x.item;
                const discount = p.oldPrice && p.oldPrice > p.price
                  ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
                return '<div class="cart-item">' +
                  '<label class="check"><input type="checkbox" data-item-check="' + p.id + '" data-variant="' + esc(it.variant) + '"' + (it.checked ? ' checked' : '') + ' aria-label="Pilih ' + esc(p.name) + '"></label>' +
                  '<a class="cart-thumb" href="produk.html?id=' + p.id + '">' + window.Illustration.render(p.type, p.palette) + '</a>' +
                  '<div class="cart-info">' +
                    '<a class="cart-name" href="produk.html?id=' + p.id + '">' + esc(p.name) + '</a>' +
                    (it.variant ? '<div class="cart-variant">Varian: ' + esc(it.variant) + '</div>' : '') +
                    '<div class="cart-under">' +
                      '<div class="qty">' +
                        '<button type="button" data-cart-minus="' + p.id + '" data-variant="' + esc(it.variant) + '" aria-label="Kurangi jumlah">' + icon('minus') + '</button>' +
                        '<input type="number" value="' + it.qty + '" min="1" max="99" inputmode="numeric" data-cart-qty="' + p.id + '" data-variant="' + esc(it.variant) + '" aria-label="Jumlah ' + esc(p.name) + '">' +
                        '<button type="button" data-cart-plus="' + p.id + '" data-variant="' + esc(it.variant) + '" aria-label="Tambah jumlah">' + icon('plus') + '</button>' +
                      '</div>' +
                      '<button type="button" class="cart-remove" data-cart-remove="' + p.id + '" data-variant="' + esc(it.variant) + '">' + icon('trash') + 'Hapus</button>' +
                      '<button type="button" class="cart-remove" data-cart-fav="' + p.id + '">' + icon('heart') + 'Favorit</button>' +
                    '</div>' +
                  '</div>' +
                  '<div class="cart-side">' +
                    '<span class="cart-price">' + rupiah(lineTotal(p, it)) + '</span>' +
                    (discount ? '<span class="cart-old">' + rupiah(p.oldPrice * it.qty) + ' · -' + discount + '%</span>' : '') +
                  '</div>' +
                '</div>';
              }).join('') +
            '</section>';
          }).join('') +
        '</div>' +
        '<aside class="summary" aria-label="Ringkasan belanja">' +
          '<h2>Ringkasan Belanja</h2>' +
          '<div class="summary-row"><span>Total harga (' + selectedCount + ' item)</span><span>' + rupiah(oldSum) + '</span></div>' +
          (saving ? '<div class="summary-row discount"><span>Hemat dari diskon</span><span>-' + rupiah(saving) + '</span></div>' : '') +
          '<div class="summary-row"><span>Subtotal</span><span>' + rupiah(subtotal) + '</span></div>' +
          '<div class="summary-row muted"><span>Estimasi ongkir</span><span>Dihitung di checkout</span></div>' +
          '<div class="summary-total"><span>Total belanja</span><b>' + rupiah(subtotal) + '</b></div>' +
          '<button type="button" class="btn btn-primary btn-block" data-go-checkout' + (selectedCount ? '' : ' disabled') + '>' +
            'Beli (' + selectedCount + ')' + icon('arrowRight') +
          '</button>' +
          '<div class="voucher-teaser">' + icon('tag') + '<span>Punya kode promo? Gunakan di halaman checkout — tersedia HEMAT10, ONGKIRGRATIS, dan PASARIKA25.</span></div>' +
          '<div class="summary-trust">' +
            '<span>' + icon('shield') + 'Pembayaran aman &amp; terenkripsi</span>' +
            '<span>' + icon('truck') + 'Gratis ongkir untuk pesanan pertama</span>' +
            '<span>' + icon('refresh') + 'Garansi pengembalian 7 hari</span>' +
          '</div>' +
          '<div class="summary-note">' + icon('info') + '<span>Centang produk yang ingin dibeli. Produk yang tidak dicentang tidak akan masuk checkout.</span></div>' +
        '</aside>' +
      '</div>';

    root.innerHTML = html;
  }

  /* ---------- Events ---------- */
  root.addEventListener('change', function (e) {
    const target = e.target;

    if (target.matches('[data-check-all]')) {
      Cart.setAllChecked(target.checked);
      return;
    }

    if (target.matches('[data-group-check]')) {
      Cart.setGroupChecked(target.getAttribute('data-group-check'), target.checked);
      return;
    }

    if (target.matches('[data-item-check]')) {
      Cart.setChecked(target.getAttribute('data-item-check'), target.getAttribute('data-variant'), target.checked);
      return;
    }

    if (target.matches('[data-cart-qty]')) {
      Cart.setQty(target.getAttribute('data-cart-qty'), target.getAttribute('data-variant'), target.value);
    }
  });

  root.addEventListener('click', function (e) {
    const minus = e.target.closest('[data-cart-minus]');
    if (minus) {
      const id = minus.getAttribute('data-cart-minus');
      const variant = minus.getAttribute('data-variant');
      const item = Cart.items().find(it => it.id === id && it.variant === variant);
      if (item) Cart.setQty(id, variant, item.qty - 1);
      return;
    }

    const plus = e.target.closest('[data-cart-plus]');
    if (plus) {
      const id = plus.getAttribute('data-cart-plus');
      const variant = plus.getAttribute('data-variant');
      const item = Cart.items().find(it => it.id === id && it.variant === variant);
      if (item) Cart.setQty(id, variant, item.qty + 1);
      return;
    }

    const remove = e.target.closest('[data-cart-remove]');
    if (remove) {
      const id = remove.getAttribute('data-cart-remove');
      const variant = remove.getAttribute('data-variant');
      const product = D.products.find(p => p.id === id);
      Cart.remove(id, variant);
      toast('“' + (product ? product.name : 'Produk') + '” dihapus dari keranjang.', 'warn');
      return;
    }

    const fav = e.target.closest('[data-cart-fav]');
    if (fav) {
      const id = fav.getAttribute('data-cart-fav');
      const added = Wishlist.toggle(id);
      toast(added ? 'Produk disimpan ke favorit.' : 'Produk sudah tidak ada di favorit.', added ? 'success' : 'warn');
      return;
    }

    if (e.target.closest('[data-remove-selected]')) {
      const count = Cart.selected().length;
      if (!count) { toast('Belum ada produk yang dicentang.', 'warn'); return; }
      Cart.removeSelected();
      toast(count + ' produk dihapus dari keranjang.', 'warn');
      return;
    }

    if (e.target.closest('[data-go-checkout]')) {
      if (!Cart.selected().length) { toast('Pilih minimal satu produk untuk checkout.', 'warn'); return; }
      location.href = 'checkout.html';
    }
  });

  document.addEventListener('pasarika:cart', render);
  document.addEventListener('pasarika:wishlist', function () {
    if (Cart.items().length) render();
  });

  render();
})();
