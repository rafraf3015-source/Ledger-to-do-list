# Ledger To-Do List

Aplikasi/Web daftar tugas sederhana bergaya buku catatan (ledger), dibuat dengan HTML, CSS, dan JavaScript murni (tanpa framework).

## Fitur

- Tambah, tandai selesai, dan hapus tugas
- Saring tampilan: Semua / Terbuka / Selesai
- Data tersimpan otomatis di `localStorage` browser (tetap ada setelah refresh)
- Desain responsif, mendukung `prefers-reduced-motion`

## Cara menjalankan

Tidak perlu instalasi apa pun. Cukup buka `index.html` langsung di browser, atau jalankan server lokal sederhana:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.

## Struktur proyek

```
todo-app/
├── index.html   # struktur halaman
├── style.css    # desain & styling
├── app.js       # logika aplikasi (state, localStorage, render)
└── README.md
```

## Lisensi

Bebas digunakan dan dimodifikasi untuk keperluan pribadi maupun belajar.
