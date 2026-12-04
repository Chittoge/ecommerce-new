/* =========================================================
   PASARIKA — halaman akun & pesanan
   ========================================================= */
(function () {
  'use strict';
  const { $, esc, rupiah, icon, toast, Cart, Wishlist, Auth, storage } = window.Pasarika;
  const D = window.PASARIKA;

  const root = $('#account-root');
  if (!root) return;

  const ORDERS_KEY = 'pasarika.orders.v1';

  function dateLabel(iso) {
    return new Date(iso).toLocaleDateString('id-ID', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  }

  function renderSignedOut() {
    root.innerHTML =
      '<div class="empty">' +
        '<div class="empty-icon">👋</div>' +
        '<h2>Masuk untuk melihat akunmu</h2>' +
        '<p>Dengan akun Pasarika, pesanan, favorit, dan keranjang tersimpan rapi di satu tempat. Demo ini tidak mengirim data ke mana pun.</p>' +
        '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">' +
          '<button type="button" class="btn btn-primary" data-open-auth>Masuk</button>' +
          '<button type="button" class="btn btn-outline" data-open-auth="register">Daftar akun</button>' +
        '</div>' +
      '</div>';
  }

  function render() {
    const user = Auth.get();
    if (!user) { renderSignedOut(); return; }

    const orders = storage.get(ORDERS_KEY, []);
    const safeOrders = Array.isArray(orders) ? orders : [];
    const initials = (user.name || 'P').trim().split(/\s+/).slice(0, 2).map(w => w.charAt(0)).join('').toUpperCase();
    const joined = user.joined ? new Date(user.joined).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }) : 'baru saja';
    const wishCount = Wishlist.items().length;
    const cartCount = Cart.count();
    const totalSpent = safeOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);

    const orderCards = safeOrders.length
      ? safeOrders.map(o => {
          const items = Array.isArray(o.items) ? o.items : [];
          const first = items.slice(0, 5);
          const more = items.length - first.length;
          return '<article class="order-card">' +
            '<div class="order-head">' +
              '<div><strong>Pesanan ' + esc(o.id) + '</strong><span>' + esc(dateLabel(o.date)) + ' · ' + esc(o.payment) + '</span></div>' +
              '<span class="order-status">' + esc(o.status || 'Menunggu pembayaran') + '</span>' +
            '</div>' +
            '<div class="order-items">' +
              first.map(it => {
                const p = D.products.find(x => x.id === it.id);
                return '<span class="order-thumb" title="' + esc(it.name) + '">' +
                  (p ? window.Illustration.render(p.type, p.palette) : '') +
                '</span>';
              }).join('') +
              (more > 0 ? '<span class="order-more">+' + more + ' lainnya</span>' : '') +
              '<span class="order-item-names">' + esc(items.map(it => it.name + ' ×' + it.qty).join(', ')) + '</span>' +
            '</div>' +
            '<div class="order-foot">' +
              '<span>' + icon('truck') + esc(o.shipping) + '</span>' +
              '<span>Total <b>' + rupiah(o.total) + '</b></span>' +
            '</div>' +
          '</article>';
        }).join('')
      : '<div class="empty" style="padding:38px 22px">' +
          '<div class="empty-icon">📦</div>' +
          '<h2>Belum ada pesanan</h2>' +
          '<p>Setelah kamu menyelesaikan checkout, pesanan akan muncul di sini beserta status dan totalnya.</p>' +
          '<a class="btn btn-primary" href="jelajahi.html">Mulai belanja</a>' +
        '</div>';

    root.innerHTML =
      '<div class="account-layout">' +
        '<aside class="account-side">' +
          '<div class="account-profile">' +
            '<span class="account-avatar">' + esc(initials) + '</span>' +
            '<h2>' + esc(user.name) + '</h2>' +
            '<p>' + esc(user.email) + '</p>' +
            '<span class="account-since">Bergabung ' + esc(joined) + '</span>' +
          '</div>' +
          '<div class="account-stats">' +
            '<div class="account-stat"><b>' + safeOrders.length + '</b><span>Pesanan</span></div>' +
            '<div class="account-stat"><b>' + wishCount + '</b><span>Favorit</span></div>' +
            '<div class="account-stat"><b>' + cartCount + '</b><span>Keranjang</span></div>' +
          '</div>' +
          '<nav class="account-nav" aria-label="Menu akun">' +
            '<a class="is-active" href="akun.html">' + icon('bag') + 'Pesanan Saya</a>' +
            '<a href="favorit.html">' + icon('heart') + 'Favorit Saya</a>' +
            '<a href="keranjang.html">' + icon('cart') + 'Keranjang</a>' +
            '<a href="jelajahi.html">' + icon('grid') + 'Jelajahi Produk</a>' +
            '<button type="button" class="danger" data-logout>' + icon('close') + 'Keluar</button>' +
          '</nav>' +
        '</aside>' +

        '<div class="account-main">' +
          '<div class="stats-grid">' +
            '<div class="stat-card"><span class="stat-icon">' + icon('bag') + '</span><div><b>' + safeOrders.length + '</b><span>Total pesanan</span></div></div>' +
            '<div class="stat-card"><span class="stat-icon">' + icon('truck') + '</span><div><b>' + rupiah(totalSpent) + '</b><span>Total belanja</span></div></div>' +
            '<div class="stat-card"><span class="stat-icon">' + icon('heart') + '</span><div><b>' + wishCount + '</b><span>Produk favorit</span></div></div>' +
          '</div>' +

          '<div class="section-head" style="margin-bottom:14px">' +
            '<div><h2 class="section-title" style="font-size:19px">Pesanan Saya</h2>' +
            '<p class="section-sub">Semua transaksi demo yang tersimpan di perangkat ini.</p></div>' +
            '<a class="link-more" href="keranjang.html">' + icon('cart') + 'Keranjang</a>' +
          '</div>' +
          orderCards +
        '</div>' +
      '</div>';

  }

  document.addEventListener('pasarika:auth', render);
  document.addEventListener('pasarika:cart', function () {
    if (!$('.account-layout', root)) return;
    render();
  });

  render();
})();
