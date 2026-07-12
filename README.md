# Management_API
UAS Pemograman Komputer
# 📝 REST API - Task Management System

Repositori ini berisi tugas backend untuk membuat REST API Sistem Manajemen Tugas (Task Management). Aplikasi ini dibuat menggunakan Node.js dan Express.js.

## ✨ Fitur & Endpoint yang Sudah Selesai
Semua kriteria dari soal sudah diimplementasikan penuh di file `index.js`, meliputi:
1. **Membuat Kategori Baru** (`POST /api/categories`) — Lengkap dengan validasi nama maksimal 50 karakter.
2. **Lihat Semua Kategori** (`GET /api/categories`).
3. **Membuat Tugas Baru** (`POST /api/tasks`) — Sudah ada validasi otomatis untuk memastikan `CategoryId` benar-benar ada.
4. **Lihat Semua Tugas** (`GET /api/tasks`) — Mendukung filter berdasarkan status, filter per kategori, dan pagination (`page` & `pageSize`).
5. **Detail Tugas** (`GET /api/tasks/{id}`) — Menampilkan info tugas lengkap dengan nama kategorinya (bukan cuma ID-nya saja).
6. **Update Tugas** (`PUT /api/tasks/{id}`) — Mengubah data tugas. Kalau statusnya berubah, tanggal `UpdatedAt` otomatis ter-update sendiri.
7. **Update Status Saja** (`PATCH /api/tasks/{id}/status`) — Endpoint khusus untuk ganti status tugas dengan cepat.
8. **Soft Delete** (`DELETE /api/tasks/{id}`) — Data tidak dihapus permanen, melainkan ditandai lewat kolom `isDeleted`.

## 💾 Catatan Penyimpanan Data
Biar aplikasi ini sifatnya **"Plug and Play"** (bisa langsung dicoba tanpa ribet), penyimpanan datanya sengaja menggunakan **In-Memory Array Storage** (disimpan di memori RAM selama server menyala). 

## 🛠️ Cara Menjalankan Aplikasi

1. Clone atau download repositori ini ke laptop.
2. Buka terminal di folder proyek ini, lalu instal Express dengan perintah:
   ```bash
   npm install
   nyalakan servernya dengan mengetik:
   "node index.js"

   Setelah REST API berjalan, APi sudah siap diuji via postman.
