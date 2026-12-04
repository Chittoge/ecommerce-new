/* =========================================================
   PASARIKA — halaman favorit
   ========================================================= */
(function () {
  'use strict';
  const { $, esc, icon, toast, Cart, Wishlist, productCard } = window.Pasarika;
  const D = window.PASARIKA;

  const root = $('#fav-root');
  if (!root) return;

  function render() {
    const ids = Wishlist.items();
    const products = ids.map(id => D.products.find(p => p.id === id)).filter(Boolean);

    if (!products.length) {
      const picks = D.products.slice().sort((a, b) => b.sold - a.sold).slice(0, 4);
      root.innerHTML =
        '<div class="empty">' +
          '<div class="empty-icon">💜</div>' +
          '<h2>Belum ada produk favorit</h2>' +
          '<p>Ketuk ikon hati pada produk untuk menyimpannya di sini. Favorit memudahkanmu membandingkan dan kembali berbelanja nanti.</p>' +
          '<a class="btn btn-primary" href="jelajahi.html">Cari produk favorit</a>' +
        '</div>' +
        '<section class="section" aria-label="Rekomendasi produk">' +
          '<div class="section-head"><div><h2 class="section-title">Mulai dari sini</h2>' +
          '<p class="section-sub">Produk populer yang mungkin kamu suka.</p></div>' +
          '<a class="link-more" href="jelajahi.html">Lihat semua' + icon('arrowRight') + '</a></div>' +
          '<div class="product-grid">' + picks.map(p => productCard(p)).join('') + '</div>' +
        '</section>';
      return;
    }

    root.innerHTML =
      '<div class="fav-head">' +
        '<div><span class="count-pill">' + products.length + ' produk tersimpan</span></div>' +
        '<div class="fav-actions">' +
          '<button type="button" class="btn btn-outline btn-sm" data-fav-clear>' + icon('trash') + 'Hapus semua</button>' +
          '<button type="button" class="btn btn-primary btn-sm" data-fav-cart>' + icon('cart') + 'Masukkan semua ke keranjang</button>' +
        '</div>' +
      '</div>' +
      '<div class="product-grid">' + products.map(p => productCard(p)).join('') + '</div>';

    const clearBtn = $('[data-fav-clear]', root);
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        if (!products.length) return;
        Wishlist.clear();
        toast('Semua produk dihapus dari favorit.', 'warn');
      });
    }

    const cartBtn = $('[data-fav-cart]', root);
    if (cartBtn) {
      cartBtn.addEventListener('click', function () {
        products.forEach(p => Cart.add(p.id, 1));
        toast(products.length + ' produk favorit dimasukkan ke keranjang.');
      });
    }
  }

  document.addEventListener('pasarika:wishlist', render);

  render();
})();
