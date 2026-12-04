/* =========================================================
   PASARIKA — halaman jelajah
   ========================================================= */
(function () {
  'use strict';
  const { $, $$, esc, rupiah, icon, productCard, toast } = window.Pasarika;
  const D = window.PASARIKA;

  const params = new URLSearchParams(location.search);
  const validCat = (slug) => D.categories.some(c => c.slug === slug);
  const validStore = (id) => D.stores.some(s => s.id === id);
  const initialCat = params.get('cat');
  const initialStore = params.get('store');

  const state = {
    q: (params.get('q') || '').trim(),
    cats: new Set(validCat(initialCat) ? [initialCat] : []),
    store: validStore(initialStore) ? initialStore : '',
    promo: params.get('promo') === 'flash' ? 'flash' : '',
    min: 0,
    max: 0,
    rating: 0,
    official: false,
    sort: 'populer',
    page: 1,
    perPage: 12
  };

  const filtersEl = $('#filters');
  const resultsEl = $('#product-results');
  const loadMoreEl = $('#load-more');
  const chipsEl = $('#active-chips');
  const titleEl = $('#results-title');
  const bannerEl = $('#store-banner');
  const sortEl = $('#sort-select');
  const crumbEl = $('#crumb-current');
  const toggleEl = $('#filters-toggle');

  const catName = (slug) => (D.categories.find(c => c.slug === slug) || {}).name || slug;
  const storeById = (id) => D.stores.find(s => s.id === id);

  const debounce = (fn, wait) => {
    let t;
    return function () {
      clearTimeout(t);
      const args = arguments;
      t = setTimeout(() => fn.apply(null, args), wait);
    };
  };

  const priceLabel = (n) => {
    if (n >= 1000000) return 'Rp' + (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1).replace('.', ',') + ' jt';
    return 'Rp' + Math.round(n / 1000) + ' rb';
  };

  /* ---------- Filtering ---------- */
  function getResults() {
    const term = state.q.toLowerCase();
    const list = D.products.filter(p => {
      const store = storeById(p.storeId) || { name: '' };
      if (state.cats.size && !state.cats.has(p.category)) return false;
      if (state.store && p.storeId !== state.store) return false;
      if (state.promo === 'flash' && !p.flash) return false;
      if (state.min && p.price < state.min) return false;
      if (state.max && p.price > state.max) return false;
      if (state.rating && p.rating < state.rating) return false;
      if (state.official && !p.official) return false;
      if (term) {
        const haystack = (p.name + ' ' + p.desc + ' ' + store.name + ' ' + catName(p.category)).toLowerCase();
        if (haystack.indexOf(term) === -1) return false;
      }
      return true;
    });

    const sorters = {
      populer: (a, b) => b.sold - a.sold,
      terbaru: (a, b) => Number(b.id.slice(1)) - Number(a.id.slice(1)),
      termurah: (a, b) => a.price - b.price,
      termahal: (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating || b.sold - a.sold
    };
    return list.sort(sorters[state.sort] || sorters.populer);
  }

  /* ---------- Filters UI ---------- */
  function renderFilters() {
    const catCounts = {};
    D.products.forEach(p => { catCounts[p.category] = (catCounts[p.category] || 0) + 1; });

    filtersEl.innerHTML =
      '<div class="filters-head"><h2>Filter</h2><button type="button" class="filter-clear" id="clear-filters">Reset</button></div>' +
      '<div class="filter-group">' +
        '<div class="filter-title">Kategori</div>' +
        D.categories.map(c =>
          '<label class="filter-opt"><input type="checkbox" data-cat="' + c.slug + '">' +
            '<span>' + esc(c.name) + '</span><span class="count">' + (catCounts[c.slug] || 0) + '</span>' +
          '</label>'
        ).join('') +
      '</div>' +
      '<div class="filter-group">' +
        '<div class="filter-title">Harga</div>' +
        '<div class="price-inputs">' +
          '<input type="number" id="price-min" inputmode="numeric" min="0" placeholder="Min" aria-label="Harga minimum">' +
          '<span>–</span>' +
          '<input type="number" id="price-max" inputmode="numeric" min="0" placeholder="Maks" aria-label="Harga maksimum">' +
        '</div>' +
        '<div class="range-chips">' +
          '<button type="button" class="range-chip" data-range="0-100000">Di bawah 100 rb</button>' +
          '<button type="button" class="range-chip" data-range="100000-300000">100–300 rb</button>' +
          '<button type="button" class="range-chip" data-range="300000-1000000">300 rb–1 jt</button>' +
          '<button type="button" class="range-chip" data-range="1000000-0">Di atas 1 jt</button>' +
        '</div>' +
      '</div>' +
      '<div class="filter-group">' +
        '<div class="filter-title">Rating</div>' +
        '<label class="filter-opt"><input type="radio" name="rating" value="0" checked> Semua rating</label>' +
        '<label class="filter-opt"><input type="radio" name="rating" value="4.8"> <span class="stars-mini">★</span> 4,8 ke atas</label>' +
        '<label class="filter-opt"><input type="radio" name="rating" value="4.5"> <span class="stars-mini">★</span> 4,5 ke atas</label>' +
        '<label class="filter-opt"><input type="radio" name="rating" value="4"> <span class="stars-mini">★</span> 4,0 ke atas</label>' +
      '</div>' +
      '<div class="filter-group">' +
        '<label class="filter-opt"><input type="checkbox" id="official-filter"> <span>Hanya toko resmi</span></label>' +
      '</div>';

    filtersEl.addEventListener('change', function (e) {
      const target = e.target;
      if (target.matches('[data-cat]')) {
        if (target.checked) state.cats.add(target.getAttribute('data-cat'));
        else state.cats.delete(target.getAttribute('data-cat'));
        state.page = 1;
        renderAll();
      } else if (target.matches('input[name="rating"]')) {
        state.rating = Number(target.value) || 0;
        state.page = 1;
        renderAll();
      } else if (target.id === 'official-filter') {
        state.official = target.checked;
        state.page = 1;
        renderAll();
      }
    });

    const applyPrices = debounce(function () {
      const minEl = $('#price-min');
      const maxEl = $('#price-max');
      if (!minEl || !maxEl) return;
      state.min = Math.max(0, Number(minEl.value) || 0);
      state.max = Math.max(0, Number(maxEl.value) || 0);
      state.page = 1;
      updateRangeChips();
      renderAll();
    }, 320);

    filtersEl.addEventListener('input', function (e) {
      if (e.target.id === 'price-min' || e.target.id === 'price-max') applyPrices();
    });

    filtersEl.addEventListener('click', function (e) {
      const range = e.target.closest('[data-range]');
      if (range) {
        const parts = range.getAttribute('data-range').split('-').map(Number);
        $('#price-min').value = parts[0] ? parts[0] : '';
        $('#price-max').value = parts[1] ? parts[1] : '';
        state.min = parts[0] || 0;
        state.max = parts[1] || 0;
        state.page = 1;
        updateRangeChips();
        renderAll();
      }
      if (e.target.closest('#clear-filters')) resetFilters();
    });
  }

  function updateRangeChips() {
    $$('.range-chip', filtersEl).forEach(chip => {
      const parts = chip.getAttribute('data-range').split('-').map(Number);
      const min = parts[0] || 0;
      const max = parts[1] || 0;
      chip.classList.toggle('active', state.min === min && state.max === max);
    });
  }

  function syncFilterUI() {
    $$('[data-cat]', filtersEl).forEach(cb => {
      cb.checked = state.cats.has(cb.getAttribute('data-cat'));
    });
    const ratingInput = $('input[name="rating"][value="' + state.rating + '"]', filtersEl);
    if (ratingInput) ratingInput.checked = true;
    const official = $('#official-filter', filtersEl);
    if (official) official.checked = state.official;
    const minEl = $('#price-min', filtersEl);
    const maxEl = $('#price-max', filtersEl);
    if (minEl) minEl.value = state.min || '';
    if (maxEl) maxEl.value = state.max || '';
    updateRangeChips();
  }

  /* ---------- Store banner ---------- */
  function renderStoreBanner() {
    if (!bannerEl) return;
    const store = state.store ? storeById(state.store) : null;
    if (!store) { bannerEl.innerHTML = ''; return; }
    const pal = window.Illustration.palette(store.palette);
    const initials = store.name.split(' ').slice(0, 2).map(w => w.charAt(0)).join('').toUpperCase();
    const count = D.products.filter(p => p.storeId === store.id).length;
    bannerEl.innerHTML =
      '<div class="store-banner">' +
        '<span class="store-avatar" style="background:linear-gradient(140deg,' + pal.accent + ',' + pal.dark + ')">' + esc(initials) + '</span>' +
        '<div class="store-banner-body">' +
          '<h2>' + esc(store.name) + (store.official ? icon('shield') : '') + '</h2>' +
          '<div class="store-banner-meta">' +
            '<span class="star">' + icon('star') + store.rating + '</span>' +
            '<span>' + icon('mapPin') + esc(store.location) + '</span>' +
            '<span>' + icon('bag') + count + ' produk</span>' +
            '<span>' + icon('chat') + 'Respon ' + esc(store.response) + '</span>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="btn btn-outline btn-sm" data-remove-chip="store">Tutup toko</button>' +
      '</div>';
  }

  /* ---------- Active chips ---------- */
  function activeChipData() {
    const list = [];
    if (state.q) list.push({ key: 'q', label: 'Cari: “' + state.q + '”' });
    state.cats.forEach(slug => list.push({ key: 'cat:' + slug, label: catName(slug) }));
    if (state.store) list.push({ key: 'store', label: 'Toko: ' + (storeById(state.store) || {}).name });
    if (state.promo === 'flash') list.push({ key: 'promo', label: 'Flash Sale' });
    if (state.min || state.max) {
      const label = state.min && state.max
        ? priceLabel(state.min) + ' – ' + priceLabel(state.max)
        : state.min ? 'Min. ' + priceLabel(state.min) : 'Maks. ' + priceLabel(state.max);
      list.push({ key: 'price', label: label });
    }
    if (state.rating) list.push({ key: 'rating', label: '★ ' + String(state.rating).replace('.', ',') + ' ke atas' });
    if (state.official) list.push({ key: 'official', label: 'Toko resmi' });
    return list;
  }

  function renderChips() {
    if (!chipsEl) return;
    const list = activeChipData();
    chipsEl.innerHTML = list.map(chip =>
      '<span class="chip">' + esc(chip.label) +
        '<button type="button" data-remove-chip="' + chip.key + '" aria-label="Hapus filter ' + esc(chip.label) + '">' + icon('close') + '</button>' +
      '</span>'
    ).join('');
  }

  /* ---------- Results ---------- */
  function currentLabel() {
    if (state.q) return 'Hasil untuk “' + state.q + '”';
    if (state.store) return (storeById(state.store) || {}).name || 'Toko';
    if (state.cats.size === 1) return catName(Array.from(state.cats)[0]);
    if (state.cats.size > 1) return state.cats.size + ' kategori';
    if (state.promo === 'flash') return 'Flash Sale';
    return 'Semua Produk';
  }

  function renderResults() {
    const list = getResults();
    const shown = list.slice(0, state.page * state.perPage);

    if (titleEl) {
      titleEl.innerHTML = esc(currentLabel()) + ' <span>· ' + list.length + ' produk</span>';
    }
    if (crumbEl) crumbEl.textContent = currentLabel();

    if (!list.length) {
      resultsEl.innerHTML =
        '<div class="empty">' +
          '<div class="empty-icon">🛍️</div>' +
          '<h2>Produk tidak ditemukan</h2>' +
          '<p>Coba kata kunci lain, kurangi filter, atau lihat rekomendasi di beranda.</p>' +
          '<button type="button" class="btn btn-primary" data-reset-all>Reset semua filter</button>' +
        '</div>';
    } else {
      resultsEl.innerHTML = '<div class="product-grid">' + shown.map(p => productCard(p)).join('') + '</div>';
    }

    const remaining = list.length - shown.length;
    loadMoreEl.innerHTML = remaining > 0
      ? '<button type="button" class="btn btn-outline" data-load-more>Muat ' + Math.min(state.perPage, remaining) + ' produk lagi</button>'
      : '';
  }

  function renderAll() {
    renderStoreBanner();
    renderChips();
    renderResults();
  }

  function resetFilters() {
    state.q = '';
    state.cats.clear();
    state.store = '';
    state.promo = '';
    state.min = 0;
    state.max = 0;
    state.rating = 0;
    state.official = false;
    state.sort = 'populer';
    state.page = 1;
    if (sortEl) sortEl.value = 'populer';
    const searchInput = document.querySelector('.search input');
    if (searchInput) searchInput.value = '';
    syncFilterUI();
    renderAll();
  }

  /* ---------- Events ---------- */
  if (sortEl) {
    sortEl.addEventListener('change', function () {
      state.sort = sortEl.value;
      state.page = 1;
      renderResults();
    });
  }

  if (toggleEl) {
    toggleEl.addEventListener('click', function () {
      const open = filtersEl.classList.toggle('open');
      toggleEl.setAttribute('aria-expanded', String(open));
      toggleEl.textContent = open ? 'Tutup filter' : 'Filter';
    });
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-load-more]')) {
      state.page += 1;
      renderResults();
      return;
    }

    const reset = e.target.closest('[data-reset-all]');
    if (reset) { resetFilters(); return; }

    const remove = e.target.closest('[data-remove-chip]');
    if (remove) {
      const key = remove.getAttribute('data-remove-chip');
      if (key === 'q') {
        state.q = '';
        const searchInput = document.querySelector('.search input');
        if (searchInput) searchInput.value = '';
      } else if (key === 'store') {
        state.store = '';
      } else if (key === 'promo') {
        state.promo = '';
      } else if (key === 'price') {
        state.min = 0;
        state.max = 0;
      } else if (key === 'rating') {
        state.rating = 0;
      } else if (key === 'official') {
        state.official = false;
      } else if (key.indexOf('cat:') === 0) {
        state.cats.delete(key.slice(4));
      }
      state.page = 1;
      syncFilterUI();
      renderAll();
    }
  });

  renderFilters();
  renderAll();
})();
