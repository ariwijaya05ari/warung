# Panduan Instalasi Warung Ngapak

Waktu yang diperlukan sekitar 30 menit. Kerjakan berurutan. Tidak perlu bisa pemrograman.

Aplikasi ini punya dua alamat dengan data yang sama:

| Alamat | Untuk apa |
|---|---|
| Google Apps Script (`script.google.com/.../exec`) | Dipasang di dalam Blogger, atau dibuka di laptop |
| GitHub Pages (`namamu.github.io/warung/`) | Dipasang di HP seperti aplikasi biasa, tetap terbuka saat sinyal putus |

Kalau hanya butuh salah satu, cukup kerjakan Bagian 1, lalu Bagian 2 **atau** Bagian 3.

---

## Bagian 1. Pasang mesin dan database (wajib)

1. Buka <https://script.google.com> dengan akun Google pemilik warung, lalu klik **Proyek baru**. Beri nama `Warung Ngapak`.
2. Buka **Setelan Proyek** (ikon roda gigi). Centang **Tampilkan file manifes "appsscript.json" di editor**.
3. Kembali ke **Editor** (ikon `< >`), lalu isi berkas berikut. Hapus dulu isi bawaannya, baru tempel.

   | Nama berkas di Apps Script | Cara membuat | Isi dari |
   |---|---|---|
   | `appsscript.json` | sudah ada | `appsscript.json` |
   | `Kode` | ganti nama berkas `Code.gs` | `Kode.gs` |
   | `Index` | tombol **+** lalu **HTML** | `Index.html` |
   | `Stylesheet` | tombol **+** lalu **HTML** | `Stylesheet.html` |
   | `JavaScript` | tombol **+** lalu **HTML** | `JavaScript.html` |

   Ketik nama tanpa `.html`. Huruf besar dan kecilnya harus sama persis.
4. Klik **Simpan** (ikon disket).
5. Di atas editor, pilih fungsi **setupAppEnvironment**, lalu klik **Jalankan**.
6. Google meminta izin. Pilih akunmu. Bila muncul "Google belum memverifikasi aplikasi ini", klik **Lanjutan**, lalu **Buka Warung Ngapak**, lalu **Izinkan**. Peringatan ini muncul karena aplikasinya buatan sendiri.
7. Lihat **Log eksekusi** di bawah. Di sana ada **username `owner` dan PIN 6 angka**. Catat sekarang.

   Setup juga membuat folder `Warung Ngapak` di Google Drive, spreadsheet `DB Warung Ngapak`, dan jadwal ringkasan harian.
8. *(Boleh dilewati)* Untuk latihan, jalankan fungsi **isiDataContoh**. Isinya 5 cabang, 20 produk, dan 3 akun contoh dengan PIN di log. **Jangan jalankan bila mau langsung memakai data asli**, karena data contoh tidak punya tombol hapus sekaligus.

### Terbitkan

1. Klik **Terapkan**, lalu **Deployment baru**. Klik ikon roda gigi dan pilih **Aplikasi web**.
2. Isi **Jalankan sebagai: Saya** dan **Yang memiliki akses: Siapa saja**.
3. Klik **Terapkan**, lalu salin **URL aplikasi web** yang berakhiran `/exec`.
4. Buka URL itu, masuk dengan `owner` dan PIN tadi, lalu ganti PIN di **Akun Saya**.

"Siapa saja" berarti halaman login bisa dibuka tanpa akun Google. Data tetap hanya terbuka dengan username dan PIN. Salah PIN 5 kali membuat akun terkunci 15 menit.

---

## Bagian 2. Pasang di dalam Blogger

1. Di Blogger, buat **Halaman** baru, lalu ganti ke **Tampilan HTML**.
2. Tempel kode ini dan ganti `URL_EXEC` dengan alamat dari Bagian 1.

```html
<div style="position:fixed;inset:0;z-index:9999;background:#fff">
  <iframe src="URL_EXEC" title="Warung Ngapak" allow="camera; clipboard-write" style="width:100%;height:100%;border:0"></iframe>
</div>
```

3. Terbitkan. Alamat Blogger tidak berubah walaupun berpindah menu.

Untuk Penjaga di HP, lebih baik pakai Bagian 3. Sebagian browser membatasi penyimpanan di dalam iframe, sehingga catatan yang belum terkirim bisa hilang bila halaman ditutup.

---

## Bagian 3. Pasang di HP lewat GitHub Pages

1. Ekstrak `warung-ngapak-github-pages.zip`.
2. Buka `js/config.js` dengan Notepad. Tempel alamat `/exec` di antara tanda kutip, lalu simpan:

```js
window.WARUNG = { GAS_URL: 'https://script.google.com/macros/s/.../exec' };
```

3. Masuk ke <https://github.com>, lalu buat repository baru bernama `warung` dengan pilihan **Public**.
4. Di halaman repository itu, klik **uploading an existing file**. Buka folder hasil ekstrak, pilih **semua isinya** (bukan foldernya), lalu seret ke halaman GitHub. Klik **Commit changes**.

   `index.html` harus terlihat langsung di halaman depan repository. Bila berada di dalam folder lain, situs akan menampilkan 404.
5. Buka **Settings**, lalu **Pages**. Pada **Branch**, pilih `main` dan `/ (root)`, lalu **Save**.
6. Tunggu 1 sampai 2 menit. Alamatnya `https://namamu.github.io/warung/`.

Alamat `/exec` di `config.js` memang terlihat umum, dan itu tidak apa-apa. Jangan menaruh PIN atau token di berkas mana pun di GitHub.

### Di HP Penjaga

- **Android:** buka alamat tadi di Chrome, tekan **Pasang di HP**. Bila tombolnya tidak ada, tekan menu titik tiga, lalu **Instal aplikasi**.
- **iPhone:** buka di Safari, tekan **Bagikan**, lalu **Tambah ke Layar Utama**.

---

## Bagian 4. Isi data pertama

Masuk sebagai Owner, lalu kerjakan berurutan:

1. **Pengaturan > Cabang.** Tambahkan semua cabang.
2. **Pengaturan > Impor & Cek Data.** Siapkan produk di Excel dengan judul kolom `nama`, `harga_beli`, `harga_jual`. Boleh ditambah `barcode`, `kategori`, `satuan`, `stok`, `batas_minimum`. Salin tabelnya, tempel, tekan **Periksa Dulu**, lalu **Jalankan Impor**. Untuk stok cabang lain, ganti pilihan cabang dan ulangi.
3. **Pengaturan > Pengguna.** Buat akun Admin dan Penjaga. Setiap Penjaga terikat ke satu cabang.
4. **Pengaturan > Email Ringkasan.** Periksa alamat email penerima.

### Memindahkan data dari aplikasi lama

Di **Impor & Cek Data**, pilih **Aplikasi lama** dan tempel tautan spreadsheet-nya. Spreadsheet lama hanya dibaca, tidak diubah. Sheet yang dikenali: `Cabang`, `Produk`, `Stok`, `CRM_Kontak`. Aplikasi lama harus berada di akun Google yang sama. Impor aman diulang, data tidak menjadi dobel. PIN dan akun lama tidak ikut pindah.

---

## Bagian 5. WhatsApp (boleh dilewati)

1. Daftar di <https://fonnte.com>, hubungkan nomor WhatsApp warung, lalu salin **token** perangkatnya.
2. Di aplikasi, buka **Pelanggan & WA > Notifikasi**. Tempel token, nyalakan **Kirim notifikasi WhatsApp**, lalu **Simpan**.
3. Isi nomor WhatsApp Owner di **Pengaturan > Pengguna**, lalu tekan **Kirim Pesan Tes**.

Untuk kirim massal, mulai dari 10 pesan per menit dan kirim hanya ke orang yang mengenal warungmu. WhatsApp bisa memblokir nomor yang dianggap mengirim spam.

---

## Hal yang perlu diingat

- **Ubah data lewat aplikasi, jangan langsung di spreadsheet.** Aplikasi menyimpan salinan sementara, jadi perubahan langsung di spreadsheet bisa terlambat muncul.
- **Jangan menghapus sheet atau mengganti judul kolom.**
- Scan barcode dengan kamera berjalan di Chrome Android. Di iPhone, ketik kodenya atau pakai alat scanner Bluetooth.
- Sebelum tutup sif, HP harus tersambung ke internet supaya semua penjualan sudah terkirim.
- Pesan yang belum terkirim tersimpan di HP itu. Jangan hapus data browser selama masih ada tulisan "belum terkirim".

## Memperbarui aplikasi

- **Apps Script:** ganti isi berkas, simpan, lalu **Terapkan > Kelola deployment > ikon pensil > Versi: Versi baru > Terapkan**. Dengan cara ini alamat `/exec` tetap sama. Bila ada kolom baru, jalankan `setupAppEnvironment` sekali lagi; data lama tidak berubah.
- **GitHub:** unggah ulang berkas yang berubah. Jangan timpa `js/config.js` dengan yang kosong. HP akan menampilkan "Versi baru sudah siap".

## Kalau ada masalah

| Yang terjadi | Yang dilakukan |
|---|---|
| Lupa PIN Owner | Di editor Apps Script, jalankan **resetPinOwner**. PIN baru ada di log. |
| Lupa PIN Penjaga atau Admin | Owner mengubahnya di **Pengaturan > Pengguna**. |
| "Alamat server belum diisi" | `js/config.js` masih kosong atau alamatnya tidak berakhiran `/exec`. |
| Selalu "Sinyal terputus" padahal internet lancar | Pastikan akses deployment **Siapa saja**, dan alamat di `config.js` benar. |
| Perubahan kode tidak muncul | Deployment belum dibuat **Versi baru**. |
| GitHub Pages menampilkan 404 | `index.html` tidak berada di halaman depan repository. |
| Stok terasa tidak cocok | **Pengaturan > Impor & Cek Data > Cek Sekarang**. |
