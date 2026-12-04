# Pasarika

**Pasar cerdas, harga bersahabat.**

Pasarika adalah situs marketplace demo statis dengan identitas sendiri: palet ungu–koral, ilustrasi produk SVG buatan sendiri, dan alur belanja lengkap tanpa server. Seluruh produk, toko, promo, dan transaksi bersifat fiktif.

## Menjalankan

Tidak perlu build tool. Cukup buka `index.html` di browser, atau jalankan server statis dari folder ini:

```powershell
# PowerShell (tanpa Node/Python)
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add('http://localhost:8080/')
$listener.Start()
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $path = $ctx.Request.Url.LocalPath.TrimStart('/')
  if ([string]::IsNullOrWhiteSpace($path)) { $path = 'index.html' }
  $file = Join-Path (Get-Location) $path
  if (Test-Path $file -PathType Leaf) {
    $bytes = [System.IO.File]::ReadAllBytes($file)
    $ext = [System.IO.Path]::GetExtension($file)
    $ctx.Response.ContentType = switch ($ext) {
      '.html' { 'text/html; charset=utf-8' }
      '.css'  { 'text/css; charset=utf-8' }
      '.js'   { 'text/javascript; charset=utf-8' }
      '.svg'  { 'image/svg+xml' }
      default { 'application/octet-stream' }
    }
    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
  } else {
    $ctx.Response.StatusCode = 404
  }
  $ctx.Response.Close()
}
```

Lalu buka `http://localhost:8080/`.

## Halaman

| File | Isi |
| --- | --- |
| `index.html` | Beranda: hero promo, kategori, flash sale, promo, rekomendasi, toko |
| `jelajahi.html` | Katalog dengan pencarian, filter kategori/harga/rating/toko, dan urutan |
| `produk.html?id=p1` | Detail produk: galeri, varian, jumlah, ulasan, spesifikasi |
| `keranjang.html` | Keranjang per toko, pilih item, atur jumlah |
| `checkout.html` | Alamat, pengiriman, pembayaran, kode promo, dan halaman sukses |
| `favorit.html` | Produk yang disimpan |
| `akun.html` | Profil demo dan riwayat pesanan |

## Struktur

```
assets/
  css/
    base.css         token, reset, tombol, header, navigasi
    components.css   hero, kartu produk, flash sale, footer
    pages.css        jelajah, detail produk, ulasan
    commerce.css     keranjang, checkout, favorit, akun, modal, toast
    responsive.css   breakpoint tablet & mobile
  img/favicon.svg
  js/
    data.js          kategori, toko, produk, voucher, ulasan, slide
    illus.js         renderer ilustrasi SVG (20 tipe × 8 palet)
    common.js        ikon, keranjang, favorit, auth demo, header/footer, kartu produk
    home.js
    explore.js
    product.js
    cart.js
    checkout.js
    favorit.js
    akun.js
```

## Catatan demo

- Data keranjang, favorit, akun, dan pesanan disimpan di `localStorage` perangkat.
- Login/daftar hanya simulasi; password tidak disimpan dan tidak dikirim ke mana pun.
- Voucher demo: `HEMAT10`, `ONGKIRGRATIS`, `PASARIKA25`.
- Pembayaran dan pengiriman tidak memproses transaksi nyata.
- Ilustrasi produk dibuat inline sebagai SVG agar situs tetap ringan dan bekerja offline (setelah font/cache tersedia).

## Kustomisasi cepat

- Warna utama: variabel `--brand`, `--accent`, `--bg` di `assets/css/base.css`.
- Produk & toko: `assets/js/data.js`.
- Ilustrasi: tambahkan tipe baru di `types` pada `assets/js/illus.js`.
