/* =========================================================
   PASARIKA — data demo
   Semua konten adalah fiktif untuk keperluan demo.
   ========================================================= */
window.PASARIKA = (function () {
  const categories = [
    { slug: 'elektronik', name: 'Elektronik', icon: '🎧', tint: '#EFE8FF', color: '#6D28D9' },
    { slug: 'fashion', name: 'Fashion', icon: '👕', tint: '#FFEDF4', color: '#DB2777' },
    { slug: 'kecantikan', name: 'Kecantikan', icon: '💄', tint: '#FFF0F6', color: '#E11D74' },
    { slug: 'rumah', name: 'Rumah Tangga', icon: '🛋️', tint: '#E9FBF3', color: '#047857' },
    { slug: 'olahraga', name: 'Olahraga', icon: '🏀', tint: '#FFF4E5', color: '#C2410C' },
    { slug: 'hobi', name: 'Hobi & Mainan', icon: '🎮', tint: '#EAF4FF', color: '#1D4ED8' },
    { slug: 'makanan', name: 'Makanan', icon: '🍪', tint: '#FFF8E6', color: '#B45309' },
    { slug: 'otomotif', name: 'Otomotif', icon: '🛵', tint: '#EEF2F7', color: '#334155' }
  ];

  const stores = [
    { id: 's1', name: 'Aurora Audio', rating: 4.9, followers: 128000, location: 'Jakarta Selatan', official: true, since: 2018, response: '± 5 menit', palette: 0 },
    { id: 's2', name: 'SonicLab', rating: 4.8, followers: 96500, location: 'Bandung', official: true, since: 2019, response: '± 8 menit', palette: 3 },
    { id: 's3', name: 'Lensa Kita Store', rating: 4.9, followers: 24300, location: 'Jakarta Pusat', official: true, since: 2016, response: '± 12 menit', palette: 6 },
    { id: 's4', name: 'Nimbus Sport', rating: 4.7, followers: 54200, location: 'Tangerang', official: false, since: 2020, response: '± 10 menit', palette: 1 },
    { id: 's5', name: 'Klasik Watch Co.', rating: 4.8, followers: 18200, location: 'Yogyakarta', official: false, since: 2017, response: '± 15 menit', palette: 4 },
    { id: 's6', name: 'Lumio Home', rating: 4.8, followers: 31600, location: 'Surabaya', official: false, since: 2019, response: '± 9 menit', palette: 5 },
    { id: 's7', name: 'Sagara Living', rating: 4.9, followers: 8700, location: 'Jepara', official: false, since: 2015, response: '± 20 menit', palette: 2 },
    { id: 's8', name: 'Trekker Gear', rating: 4.7, followers: 42100, location: 'Bandung', official: false, since: 2018, response: '± 11 menit', palette: 6 },
    { id: 's9', name: 'Glowberry Official', rating: 4.9, followers: 210000, location: 'Jakarta Barat', official: true, since: 2017, response: '± 4 menit', palette: 5 },
    { id: 's10', name: 'Nova Store', rating: 4.8, followers: 342000, location: 'Jakarta Selatan', official: true, since: 2015, response: '± 3 menit', palette: 3 },
    { id: 's11', name: 'Airbook Official', rating: 4.9, followers: 78000, location: 'Jakarta Pusat', official: true, since: 2016, response: '± 6 menit', palette: 6 },
    { id: 's12', name: 'Rimbun Nursery', rating: 4.8, followers: 12400, location: 'Bogor', official: false, since: 2020, response: '± 25 menit', palette: 2 },
    { id: 's13', name: 'Visor Eyewear', rating: 4.6, followers: 9800, location: 'Bandung', official: false, since: 2021, response: '± 18 menit', palette: 4 },
    { id: 's14', name: 'Kopi Nusantara', rating: 4.9, followers: 45600, location: 'Bandung', official: false, since: 2018, response: '± 7 menit', palette: 4 },
    { id: 's15', name: 'Mecha Works', rating: 4.8, followers: 15600, location: 'Surabaya', official: false, since: 2020, response: '± 13 menit', palette: 1 },
    { id: 's16', name: 'RetroRide', rating: 4.7, followers: 7300, location: 'Semarang', official: false, since: 2019, response: '± 22 menit', palette: 1 },
    { id: 's17', name: 'Camper Goods', rating: 4.9, followers: 28900, location: 'Bandung', official: false, since: 2017, response: '± 9 menit', palette: 7 },
    { id: 's18', name: 'Pasarika Hobi', rating: 4.8, followers: 19300, location: 'Jakarta Timur', official: false, since: 2021, response: '± 14 menit', palette: 7 },
    { id: 's19', name: 'Snack Nusantara', rating: 4.9, followers: 63200, location: 'Malang', official: false, since: 2016, response: '± 6 menit', palette: 1 }
  ];

  const products = [
    {
      id: 'p1', name: 'Aurora Headphone Wireless ANC', category: 'elektronik', type: 'headphone', palette: 0,
      price: 749000, oldPrice: 1299000, rating: 4.9, reviews: 1284, sold: 3210, stock: 48,
      storeId: 's1', location: 'Jakarta Selatan', official: true, flash: true, flashSold: 82,
      variantLabel: 'Warna', variantOptions: ['Midnight', 'Cloud', 'Sage'],
      desc: 'Headphone over-ear dengan hybrid active noise cancelling yang meredam suara perjalanan hingga 42 dB. Driver 40 mm menghadirkan bass dalam tanpa mengorbankan vokal, cocok untuk kerja, commuting, maupun sesi mendengarkan yang panjang.',
      highlights: ['ANC hybrid hingga 42 dB', 'Baterai tahan 45 jam', 'Driver 40 mm dengan bass dalam', 'Bluetooth 5.3 dengan multipoint'],
      specs: [['Tipe', 'Over-ear'], ['Konektivitas', 'Bluetooth 5.3 / USB-C'], ['Baterai', '45 jam (ANC off)'], ['Berat', '265 gram'], ['Isi paket', 'Headphone, pouch, kabel USB-C, kabel audio 3.5 mm']]
    },
    {
      id: 'p2', name: 'SonicPods Pro TWS Bluetooth 5.3', category: 'elektronik', type: 'earbuds', palette: 3,
      price: 429000, oldPrice: 699000, rating: 4.8, reviews: 962, sold: 5140, stock: 74,
      storeId: 's2', location: 'Bandung', official: true, flash: true, flashSold: 61,
      variantLabel: 'Warna', variantOptions: ['Putih', 'Hitam', 'Lavender'],
      desc: 'TWS dengan driver dinamis 13 mm dan mode transparansi alami. Casing pengisi daya ringkas menemani aktivitas harian, dengan total pemakaian hingga 32 jam.',
      highlights: ['Total 32 jam dengan casing', 'Latensi rendah 60 ms', 'Tahan air IPX4', 'Sentuh untuk kontrol musik'],
      specs: [['Tipe', 'In-ear TWS'], ['Konektivitas', 'Bluetooth 5.3'], ['Baterai', '6 jam + 26 jam casing'], ['Ketahanan', 'IPX4'], ['Isi paket', 'Earbuds, casing, kabel USB-C, 3 ukuran ear tip']]
    },
    {
      id: 'p3', name: 'Lensa Kita X100 Mirrorless Camera', category: 'elektronik', type: 'camera', palette: 6,
      price: 8499000, oldPrice: 9999000, rating: 4.9, reviews: 210, sold: 342, stock: 12,
      storeId: 's3', location: 'Jakarta Pusat', official: true, flash: false, flashSold: 0,
      variantLabel: 'Warna', variantOptions: ['Silver', 'Hitam'],
      desc: 'Kamera mirrorless ringkas dengan sensor APS-C 26 MP dan autofokus deteksi mata. Desain retro yang nyaman dibawa jalan, dengan video 4K 30 fps untuk kreator konten.',
      highlights: ['Sensor APS-C 26 MP', 'Video 4K 30 fps', 'Autofokus deteksi mata', 'Layar lipat 180 derajat'],
      specs: [['Sensor', 'APS-C 26 MP'], ['Mount', 'X-Mount'], ['Video', '4K 30 fps'], ['Layar', '3 inci, lipat'], ['Isi paket', 'Body, baterai, charger, tali kamera']]
    },
    {
      id: 'p4', name: 'Nimbus Runner Sepatu Lari Pria', category: 'olahraga', type: 'sneaker', palette: 1,
      price: 389000, oldPrice: 599000, rating: 4.7, reviews: 845, sold: 2140, stock: 120,
      storeId: 's4', location: 'Tangerang', official: false, flash: true, flashSold: 88,
      variantLabel: 'Ukuran', variantOptions: ['39', '40', '41', '42', '43'],
      desc: 'Sepatu lari dengan midsole busa responsif dan upper mesh breathable. Ringan di kaki, cocok untuk lari harian 5–10 km maupun jalan santai.',
      highlights: ['Midsole busa responsif', 'Upper mesh breathable', 'Berat hanya 235 gram', 'Outsole karet anti-slip'],
      specs: [['Jenis', 'Road running'], ['Upper', 'Engineered mesh'], ['Berat', '235 gram (size 42)'], ['Drop', '8 mm'], ['Isi paket', 'Sepatu, box original']]
    },
    {
      id: 'p5', name: 'Klasik Chrono Jam Tangan Kulit', category: 'fashion', type: 'watch', palette: 4,
      price: 559000, oldPrice: 899000, rating: 4.8, reviews: 431, sold: 980, stock: 36,
      storeId: 's5', location: 'Yogyakarta', official: false, flash: false, flashSold: 0,
      variantLabel: 'Warna', variantOptions: ['Tan', 'Hitam', 'Cokelat'],
      desc: 'Jam tangan chronograph dengan tali kulit asli dan case stainless steel 40 mm. Tampilan klasik yang mudah dipadukan untuk kerja maupun acara santai.',
      highlights: ['Case stainless steel 40 mm', 'Tali kulit asli', 'Tahan air 3 ATM', 'Mesin quartz Jepang'],
      specs: [['Diameter', '40 mm'], ['Material', 'Stainless steel'], ['Tali', 'Kulit asli'], ['Ketahanan air', '3 ATM'], ['Garansi', '1 tahun mesin']]
    },
    {
      id: 'p6', name: 'Lumio Lampu Meja Minimalis', category: 'rumah', type: 'lamp', palette: 5,
      price: 249000, oldPrice: 399000, rating: 4.8, reviews: 320, sold: 1520, stock: 55,
      storeId: 's6', location: 'Surabaya', official: false, flash: false, flashSold: 0,
      variantLabel: 'Warna', variantOptions: ['Krem', 'Hijau', 'Terracotta'],
      desc: 'Lampu meja dengan cahaya hangat 3 tingkat dan sudut yang bisa diatur. Desain minimalis membuatnya pas untuk meja kerja, sudut baca, atau kamar tidur.',
      highlights: ['3 tingkat kecerahan', 'Cahaya hangat 3000K', 'Sudut lampu dapat diatur', 'Hemat energi LED 8W'],
      specs: [['Material', 'Metal powder coated'], ['Daya', '8 watt LED'], ['Tegangan', '220V'], ['Tinggi', '42 cm'], ['Isi paket', 'Lampu, adaptor, manual']]
    },
    {
      id: 'p7', name: 'Sagara Lounge Chair Rotan', category: 'rumah', type: 'chair', palette: 2,
      price: 1450000, oldPrice: 1899000, rating: 4.9, reviews: 78, sold: 212, stock: 8,
      storeId: 's7', location: 'Jepara', official: false, flash: false, flashSold: 0,
      variantLabel: 'Warna', variantOptions: ['Natural', 'Espresso'],
      desc: 'Kursi santai anyaman rotan sintetis dengan rangka kayu mahoni solid, dibuat oleh pengrajin Jepara. Nyaman untuk sudut baca atau ruang tamu bergaya tropis.',
      highlights: ['Anyaman rotan sintetis premium', 'Rangka kayu mahoni solid', 'Bantalan busa kepadatan tinggi', 'Buatan pengrajin Jepara'],
      specs: [['Material', 'Rotan sintetis + mahoni'], ['Dimensi', '72 × 78 × 80 cm'], ['Beban maksimal', '120 kg'], ['Perakitan', 'Minimal, kaki terpisah'], ['Garansi', '1 tahun rangka']]
    },
    {
      id: 'p8', name: 'Trekker Daypack 22L Waterproof', category: 'fashion', type: 'backpack', palette: 6,
      price: 329000, oldPrice: 499000, rating: 4.7, reviews: 512, sold: 1830, stock: 64,
      storeId: 's8', location: 'Bandung', official: false, flash: true, flashSold: 47,
      variantLabel: 'Warna', variantOptions: ['Charcoal', 'Olive', 'Navy'],
      desc: 'Tas punggung 22 liter dengan bahan water repellent dan kompartemen laptop 15 inci. Ringan, banyak kantong, siap menemani kerja maupun perjalanan singkat.',
      highlights: ['Kapasitas 22 liter', 'Kompartemen laptop 15 inci', 'Bahan water repellent', 'Back panel breathable'],
      specs: [['Kapasitas', '22 liter'], ['Material', 'Polyester 600D'], ['Laptop', 'Hingga 15 inci'], ['Berat', '680 gram'], ['Isi paket', 'Tas, rain cover']]
    },
    {
      id: 'p9', name: 'Glowberry Serum Vitamin C 30ml', category: 'kecantikan', type: 'serum', palette: 5,
      price: 89000, oldPrice: 129000, rating: 4.9, reviews: 3421, sold: 12400, stock: 210,
      storeId: 's9', location: 'Jakarta Barat', official: true, flash: true, flashSold: 93,
      variantLabel: 'Isi', variantOptions: ['15 ml', '30 ml'],
      desc: 'Serum ringan dengan vitamin C 10% dan niacinamide untuk membantu menyamarkan noda gelap serta menjaga kelembapan. Teksturnya cepat meresap dan tidak lengket.',
      highlights: ['Vitamin C 10% + niacinamide', 'Tekstur ringan, cepat meresap', 'BPOM & cruelty free', 'Cocok untuk kulit normal–berminyak'],
      specs: [['Isi', '30 ml'], ['Kandungan utama', 'Vitamin C 10%, niacinamide 2%'], ['Jenis kulit', 'Normal, kombinasi, berminyak'], ['Cara pakai', 'Pagi & malam setelah toner'], ['BPOM', 'NA18241300123']]
    },
    {
      id: 'p10', name: 'Nova X5 Smartphone 5G 256GB', category: 'elektronik', type: 'phone', palette: 3,
      price: 5299000, oldPrice: 6499000, rating: 4.8, reviews: 1203, sold: 2410, stock: 32,
      storeId: 's10', location: 'Jakarta Selatan', official: true, flash: false, flashSold: 0,
      variantLabel: 'Penyimpanan', variantOptions: ['128 GB', '256 GB', '512 GB'],
      desc: 'Ponsel 5G dengan layar AMOLED 120 Hz dan kamera utama 50 MP OIS. Baterai 5000 mAh dengan pengisian cepat 67W menemani hari-hari padat.',
      highlights: ['Layar AMOLED 120 Hz', 'Kamera 50 MP OIS', 'Baterai 5000 mAh, 67W', 'Garansi resmi 1 tahun'],
      specs: [['Layar', '6.67 inci AMOLED 120 Hz'], ['Chipset', 'Octa-core 5G'], ['Kamera', '50 MP + 8 MP + 2 MP'], ['Baterai', '5000 mAh'], ['Isi paket', 'Ponsel, charger 67W, case, SIM ejector']]
    },
    {
      id: 'p11', name: 'Airbook 14 Laptop Ultra Ringan', category: 'elektronik', type: 'laptop', palette: 6,
      price: 12499000, oldPrice: 13999000, rating: 4.9, reviews: 342, sold: 620, stock: 15,
      storeId: 's11', location: 'Jakarta Pusat', official: true, flash: false, flashSold: 0,
      variantLabel: 'RAM', variantOptions: ['8 GB', '16 GB'],
      desc: 'Laptop 14 inci seberat 1,1 kg dengan layar 2.8K dan baterai tahan hingga 14 jam. Dirancang untuk mobilitas tinggi tanpa mengorbankan performa kerja.',
      highlights: ['Berat hanya 1,1 kg', 'Layar 2.8K 90 Hz', 'Baterai hingga 14 jam', 'SSD NVMe 512 GB'],
      specs: [['Layar', '14 inci 2.8K 90 Hz'], ['Prosesor', 'Octa-core 4 nm'], ['RAM', '8/16 GB LPDDR5'], ['Penyimpanan', '512 GB SSD'], ['Berat', '1,1 kg']]
    },
    {
      id: 'p12', name: 'BoomBox Mini Speaker Bluetooth', category: 'elektronik', type: 'speaker', palette: 0,
      price: 349000, oldPrice: 499000, rating: 4.7, reviews: 689, sold: 3320, stock: 88,
      storeId: 's2', location: 'Bandung', official: true, flash: false, flashSold: 0,
      variantLabel: 'Warna', variantOptions: ['Violet', 'Hitam', 'Oranye'],
      desc: 'Speaker portabel dengan driver 10W dan passive radiator untuk bass yang lebih terasa. Tahan air IPX7, bisa dibawa ke pantai atau kolam tanpa khawatir.',
      highlights: ['Output 10W stereo', 'Tahan air IPX7', 'Baterai 16 jam', 'Bisa dipasangkan dua speaker'],
      specs: [['Output', '10 watt'], ['Konektivitas', 'Bluetooth 5.2, AUX'], ['Baterai', '16 jam'], ['Ketahanan', 'IPX7'], ['Isi paket', 'Speaker, kabel USB-C, tali']]
    },
    {
      id: 'p13', name: 'Monstera Deliciosa Pot Keramik', category: 'rumah', type: 'plant', palette: 2,
      price: 159000, oldPrice: 229000, rating: 4.8, reviews: 231, sold: 762, stock: 40,
      storeId: 's12', location: 'Bogor', official: false, flash: false, flashSold: 0,
      variantLabel: 'Ukuran Pot', variantOptions: ['14 cm', '18 cm'],
      desc: 'Monstera deliciosa sehat dengan daun lebar khasnya, ditanam di pot keramik minimalis. Membawa nuansa hijau dan segar ke ruang kerja atau ruang tamu.',
      highlights: ['Tanaman hidup siap kirim', 'Pot keramik minimalis', 'Tinggi 35–45 cm', 'Panduan perawatan disertakan'],
      specs: [['Jenis', 'Monstera deliciosa'], ['Tinggi', '35–45 cm'], ['Pot', 'Keramik 14/18 cm'], ['Perawatan', 'Cahaya tidak langsung'], ['Isi paket', 'Tanaman, pot, panduan']]
    },
    {
      id: 'p14', name: 'Visor Sunglasses UV400 Polarized', category: 'fashion', type: 'sunglasses', palette: 4,
      price: 219000, oldPrice: 349000, rating: 4.6, reviews: 410, sold: 1210, stock: 73,
      storeId: 's13', location: 'Bandung', official: false, flash: false, flashSold: 0,
      variantLabel: 'Warna Lensa', variantOptions: ['Cokelat', 'Hitam', 'Hijau'],
      desc: 'Kacamata hitam dengan lensa polarized UV400 yang nyaman untuk berkendara di bawah matahari. Frame ringan dan stylish untuk pemakaian harian.',
      highlights: ['Lensa polarized UV400', 'Frame acetate ringan', 'Nyaman untuk berkendara', 'Termasuk hard case & kain'],
      specs: [['Lensa', 'Polarized UV400'], ['Frame', 'Acetate'], ['Lebar lensa', '52 mm'], ['Berat', '24 gram'], ['Isi paket', 'Kacamata, hard case, kain, pouch']]
    },
    {
      id: 'p15', name: 'Kopi Nusantara Cold Brew 1L', category: 'makanan', type: 'coffee', palette: 4,
      price: 68000, oldPrice: 89000, rating: 4.9, reviews: 1580, sold: 8230, stock: 150,
      storeId: 's14', location: 'Bandung', official: false, flash: true, flashSold: 76,
      variantLabel: 'Varian', variantOptions: ['Original', 'Hazelnut', 'Caramel'],
      desc: 'Cold brew dari biji arabika Gayo yang diseduh dingin selama 18 jam. Rasanya halus, rendah asam, dan siap dinikmati langsung atau dicampur susu.',
      highlights: ['100% arabika Gayo', 'Diseduh dingin 18 jam', 'Tanpa gula tambahan', 'Praktis, tinggal simpan di kulkas'],
      specs: [['Isi', '1 liter'], ['Biji kopi', 'Arabika Gayo'], ['Roast', 'Medium'], ['Penyimpanan', 'Kulkas, 7 hari setelah dibuka'], ['Sertifikasi', 'Halal']]
    },
    {
      id: 'p16', name: 'Mecha Keyboard 65% Hotswap', category: 'elektronik', type: 'keyboard', palette: 1,
      price: 749000, oldPrice: 999000, rating: 4.8, reviews: 356, sold: 890, stock: 27,
      storeId: 's15', location: 'Surabaya', official: false, flash: false, flashSold: 0,
      variantLabel: 'Switch', variantOptions: ['Linear', 'Tactile', 'Clicky'],
      desc: 'Keyboard mekanikal 65% dengan hotswap socket, keycap PBT, dan tiga mode koneksi. Ringkas di meja, tetap lengkap untuk kerja dan bermain.',
      highlights: ['Hotswap, mudah ganti switch', 'Keycap PBT double-shot', 'Mode wired, 2.4G, Bluetooth', 'Baterai 4000 mAh'],
      specs: [['Layout', '65% (68 tombol)'], ['Konektivitas', 'USB-C, 2.4G, Bluetooth'], ['Keycap', 'PBT'], ['Baterai', '4000 mAh'], ['Isi paket', 'Keyboard, kabel, keycap puller, dongle']]
    },
    {
      id: 'p17', name: 'RetroRide Helm Open Face Classic', category: 'otomotif', type: 'helmet', palette: 1,
      price: 459000, oldPrice: 650000, rating: 4.7, reviews: 289, sold: 672, stock: 45,
      storeId: 's16', location: 'Semarang', official: false, flash: false, flashSold: 0,
      variantLabel: 'Ukuran', variantOptions: ['M', 'L', 'XL'],
      desc: 'Helm open face bergaya retro dengan lapisan dalam yang bisa dilepas dan dicuci. Ringan, nyaman, dan sudah memenuhi standar SNI untuk pemakaian harian.',
      highlights: ['Standar SNI', 'Lapisan dalam removable', 'Visor anti gores', 'Berat 1,1 kg'],
      specs: [['Jenis', 'Open face'], ['Ukuran', 'M / L / XL'], ['Standar', 'SNI'], ['Berat', '1,1 kg'], ['Isi paket', 'Helm, visor bening, pouch']]
    },
    {
      id: 'p18', name: 'Camper Tumbler 750ml', category: 'rumah', type: 'tumbler', palette: 7,
      price: 129000, oldPrice: 189000, rating: 4.9, reviews: 764, sold: 4110, stock: 180,
      storeId: 's17', location: 'Bandung', official: false, flash: true, flashSold: 68,
      variantLabel: 'Warna', variantOptions: ['Teal', 'Krem', 'Hitam'],
      desc: 'Tumbler stainless steel 750 ml dengan teknologi double wall yang menjaga suhu minuman hingga 12 jam. Tutup anti bocor, pas di cup holder mobil.',
      highlights: ['Tahan panas/dingin 12 jam', 'Stainless steel 304', 'Tutup anti bocor', 'Bebas BPA'],
      specs: [['Kapasitas', '750 ml'], ['Material', 'Stainless steel 304'], ['Suhu', '12 jam'], ['Berat', '340 gram'], ['Isi paket', 'Tumbler, sedotan, sikat']]
    },
    {
      id: 'p19', name: 'Pasarika Mini Console Retro', category: 'hobi', type: 'console', palette: 7,
      price: 599000, oldPrice: 799000, rating: 4.8, reviews: 198, sold: 540, stock: 23,
      storeId: 's18', location: 'Jakarta Timur', official: false, flash: false, flashSold: 0,
      variantLabel: 'Warna', variantOptions: ['Mint', 'Lilac', 'Hitam'],
      desc: 'Konsol genggam retro dengan 300 game klasik bawaan dan layar IPS 3,5 inci. Ringkas, ringan, dan siap menemani waktu luang di mana saja.',
      highlights: ['300 game klasik bawaan', 'Layar IPS 3,5 inci', 'Baterai 6 jam', 'Output ke TV via kabel'],
      specs: [['Layar', '3,5 inci IPS'], ['Penyimpanan', '64 GB microSD'], ['Baterai', '6 jam'], ['Output', 'TV / headphone'], ['Isi paket', 'Konsol, kabel USB-C, kabel TV, manual']]
    },
    {
      id: 'p20', name: 'Keripik Singkong PEDAS Nusantara', category: 'makanan', type: 'snack', palette: 1,
      price: 32000, oldPrice: 45000, rating: 4.9, reviews: 2103, sold: 15400, stock: 300,
      storeId: 's19', location: 'Malang', official: false, flash: false, flashSold: 0,
      variantLabel: 'Level Pedas', variantOptions: ['Original', 'Pedas', 'Ekstra Pedas'],
      desc: 'Keripik singkong renyah dengan bumbu cabai khas Nusantara yang bikin nagih. Digoreng dua kali agar tetap renyah, dikemas dalam pouch kedap udara.',
      highlights: ['Renyah tahan lama', 'Cabai asli tanpa pewarna', 'Pouch kedap udara', 'Cocok untuk camilan kerja'],
      specs: [['Berat', '200 gram'], ['Bahan', 'Singkong, cabai, bawang, garam'], ['Kemasan', 'Pouch ziplock'], ['Kedaluwarsa', '6 bulan'], ['Sertifikasi', 'Halal & BPOM']]
    },
    {
      id: 'p21', name: 'Nimbus Court Sepatu Basket', category: 'olahraga', type: 'sneaker', palette: 3,
      price: 459000, oldPrice: 699000, rating: 4.7, reviews: 312, sold: 890, stock: 67,
      storeId: 's4', location: 'Tangerang', official: false, flash: false, flashSold: 0,
      variantLabel: 'Ukuran', variantOptions: ['40', '41', '42', '43', '44'],
      desc: 'Sepatu basket dengan dukungan ankle dan grip outsole yang kuat untuk lapangan indoor. Bantalan ekstra membuatnya tetap nyaman dipakai seharian.',
      highlights: ['Dukungan ankle tinggi', 'Outsole herringbone', 'Bantalan ekstra empuk', 'Upper breathable'],
      specs: [['Jenis', 'Basket'], ['Upper', 'Mesh + synthetic'], ['Berat', '330 gram'], ['Outsole', 'Karet herringbone'], ['Isi paket', 'Sepatu, box original']]
    },
    {
      id: 'p22', name: 'Glowberry Night Cream Repair', category: 'kecantikan', type: 'serum', palette: 0,
      price: 119000, oldPrice: 169000, rating: 4.8, reviews: 920, sold: 4600, stock: 95,
      storeId: 's9', location: 'Jakarta Barat', official: true, flash: false, flashSold: 0,
      variantLabel: 'Isi', variantOptions: ['30 g', '50 g'],
      desc: 'Krim malam dengan ceramide dan peptide untuk membantu memperbaiki skin barrier selama tidur. Teksturnya lembut, tidak berat, dan cepat menyerap.',
      highlights: ['Ceramide + peptide', 'Memperkuat skin barrier', 'Non-comedogenic', 'BPOM & cruelty free'],
      specs: [['Isi', '50 g'], ['Kandungan utama', 'Ceramide, peptide, squalane'], ['Jenis kulit', 'Semua jenis kulit'], ['Cara pakai', 'Malam hari, tahap terakhir'], ['BPOM', 'NA18241300456']]
    },
    {
      id: 'p23', name: 'Sagara Side Table Kayu Jati', category: 'rumah', type: 'chair', palette: 4,
      price: 429000, oldPrice: 599000, rating: 4.8, reviews: 96, sold: 280, stock: 19,
      storeId: 's7', location: 'Jepara', official: false, flash: false, flashSold: 0,
      variantLabel: 'Warna', variantOptions: ['Natural', 'Hitam'],
      desc: 'Meja samping dari kayu jati solid dengan finishing natural yang halus. Pas diletakkan di samping sofa atau kursi favorit untuk meletakkan kopi dan buku.',
      highlights: ['Kayu jati solid', 'Finishing natural', 'Diameter 40 cm', 'Mudah dirakit'],
      specs: [['Material', 'Kayu jati solid'], ['Dimensi', '40 × 40 × 50 cm'], ['Beban maksimal', '25 kg'], ['Perakitan', 'Kaki dipasang sendiri'], ['Garansi', '6 bulan']]
    },
    {
      id: 'p24', name: 'Sonic Buds Lite TWS', category: 'elektronik', type: 'earbuds', palette: 1,
      price: 249000, oldPrice: 399000, rating: 4.7, reviews: 1024, sold: 6100, stock: 140,
      storeId: 's2', location: 'Bandung', official: true, flash: false, flashSold: 0,
      variantLabel: 'Warna', variantOptions: ['Putih', 'Hitam'],
      desc: 'TWS ringan dengan suara seimbang dan baterai tahan lama untuk pemakaian harian. Cocok untuk panggilan kerja, podcast, dan musik sehari-hari.',
      highlights: ['Total 24 jam dengan casing', 'Mikrofon ENC untuk panggilan', 'Latensi rendah', 'Tahan air IPX4'],
      specs: [['Tipe', 'In-ear TWS'], ['Konektivitas', 'Bluetooth 5.3'], ['Baterai', '5 jam + 19 jam casing'], ['Ketahanan', 'IPX4'], ['Isi paket', 'Earbuds, casing, kabel USB-C']]
    }
  ];

  const vouchers = [
    { code: 'HEMAT10', type: 'percent', value: 10, max: 50000, min: 150000, label: 'Diskon 10% (maks. Rp50.000)' },
    { code: 'ONGKIRGRATIS', type: 'shipping', value: 0, max: 0, min: 100000, label: 'Gratis ongkir' },
    { code: 'PASARIKA25', type: 'fixed', value: 25000, max: 0, min: 200000, label: 'Potongan Rp25.000' }
  ];

  const reviewPool = [
    { name: 'Rani A.', rating: 5, text: 'Packing rapi banget, barang original dan sesuai foto. Pengiriman juga cepat, besoknya sudah sampai.', date: '2 hari lalu', helpful: 14 },
    { name: 'Bagas P.', rating: 5, text: 'Kualitas di atas harga. Sudah dipakai seminggu dan sejauh ini puas banget.', date: '5 hari lalu', helpful: 9 },
    { name: 'Sinta M.', rating: 4, text: 'Barang bagus, sesuai deskripsi. Cuma pengiriman agak lama karena kurir sedang sibuk.', date: '1 minggu lalu', helpful: 6 },
    { name: 'Dimas R.', rating: 5, text: 'Respon seller ramah, dikasih bonus juga. Recommended buat yang cari kualitas!', date: '1 minggu lalu', helpful: 21 },
    { name: 'Nadia K.', rating: 5, text: 'Sudah repeat order ketiga. Kualitas konsisten, harga tetap bersahabat.', date: '2 minggu lalu', helpful: 11 },
    { name: 'Fajar S.', rating: 4, text: 'Fungsinya bagus. Menurutku kemasannya masih bisa lebih aman lagi untuk pengiriman jauh.', date: '2 minggu lalu', helpful: 4 },
    { name: 'Ayu L.', rating: 5, text: 'Suka banget! Warna sesuai, bahan terasa premium, dan detailnya rapi.', date: '3 minggu lalu', helpful: 17 },
    { name: 'Reza H.', rating: 5, text: 'Worth it banget. Langsung checkout lagi buat hadiah ulang tahun teman.', date: '3 minggu lalu', helpful: 8 },
    { name: 'Maya D.', rating: 4, text: 'Pengiriman cepat, produk berfungsi baik. Terima kasih seller!', date: '1 bulan lalu', helpful: 3 },
    { name: 'Yoga A.', rating: 5, text: 'Ringan, nyaman dipakai harian, dan sesuai ekspektasi. Mantap.', date: '1 bulan lalu', helpful: 5 }
  ];

  const heroSlides = [
    {
      theme: 'violet',
      eyebrow: 'Pesta Belanja Akhir Tahun',
      title: 'Belanja cerdas,<br>hidup lebih ringan.',
      desc: 'Diskon hingga 70% untuk gadget, fashion, dan kebutuhan rumah. Gratis ongkir tanpa minimum belanja.',
      cta: 'Jelajahi Sekarang',
      href: 'jelajahi.html',
      art: { type: 'headphone', palette: 0 },
      tag: 'Diskon 70%'
    },
    {
      theme: 'night',
      eyebrow: 'Gadget Fest 2026',
      title: 'Teknologi baru,<br>harga bersahabat.',
      desc: 'Kamera, laptop, dan audio pilihan dengan cicilan 0% serta garansi resmi. Stok terbatas setiap hari.',
      cta: 'Lihat Gadget',
      href: 'jelajahi.html?cat=elektronik',
      art: { type: 'camera', palette: 6 },
      tag: 'Cicilan 0%'
    },
    {
      theme: 'mint',
      eyebrow: 'Rumah Lebih Nyaman',
      title: 'Sudut favorit,<br>suasana baru.',
      desc: 'Koleksi perabot dan dekorasi pilihan untuk membuat rumah terasa lebih hangat. Mulai dari Rp99.000.',
      cta: 'Belanja Rumah',
      href: 'jelajahi.html?cat=rumah',
      art: { type: 'chair', palette: 2 },
      tag: 'Mulai Rp99rb'
    }
  ];

  return { categories, stores, products, vouchers, reviewPool, heroSlides };
})();
