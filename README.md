# Atjeh Rimba Explore Alam

Website katalog trip alam statis dengan filter, pencarian, keranjang LocalStorage, dan pendaftaran WhatsApp.

## Menjalankan lokal
Buka `index.html` di browser atau jalankan server statis lokal, misalnya `python -m http.server 8000`.

## Konfigurasi WhatsApp
Nomor admin tidak ditanam di source code. Saat checkout, pengunjung memasukkan nomor WhatsApp admin dengan kode negara (contoh format: `62812xxxxxxx`). Nomor hanya disimpan di LocalStorage perangkat pengunjung.

## Deploy
Unggah `index.html`, `style.css`, `app.js`, dan `vercel.json` ke repository GitHub lalu import repository di Vercel dengan preset `Other`.

## Catatan keamanan
- Tidak menggunakan `innerHTML`, `eval`, atau inline script.
- CSP tersedia sebagai meta fallback dan HTTP response header Vercel.
- HSTS dan header keamanan lainnya dikonfigurasi di `vercel.json`.
- Vercel mengelola header `Server` pada infrastrukturnya; project statis tidak dapat menghapus atau mengatur header platform tersebut. Konfigurasi ini tidak menambahkan `X-Powered-By`.
- CSP tidak mengizinkan inline style/script. Gambar latar katalog dibuat melalui `style.backgroundImage` dari data katalog statis tepercaya; bila ingin kebijakan yang lebih ketat, pindahkan seluruh gambar ke aset lokal dan ubah `img-src` menjadi `'self'`.
