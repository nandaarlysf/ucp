# SaaS Core API & Developer Console (UCP Assignment)

Projek ini adalah implementasi sistem backend SaaS API berbasis **Express.js** dan **PostgreSQL** yang dilengkapi dengan sistem autentikasi ganda: **JWT (JSON Web Token)** untuk otentikasi dashboard pengembang dan **API Key** untuk konsumsi data API SaaS utama. Projek ini juga dilengkapi dengan **Developer Console Dashboard** interaktif yang modern dengan visualisasi grafik analitik data.

## 🚀 Fitur Utama
1. **Autentikasi JWT**: Registrasi dan masuk pengembang untuk mengelola profil dan API Key secara aman.
2. **Manajemen API Key**: Membuat dan mencabut token otentikasi (`sk-saas-...`) untuk mengakses resource data SaaS.
3. **55+ Data Kompleks (Seeded)**: Inisialisasi database PostgreSQL dengan 55 data kompleks dari 5 kategori berbeda:
   - **Weather**: IoT Sensor data (suhu, kelembaban, tekanan).
   - **OpenRouter**: Metrik model AI LLM (latensi, biaya, persentase uptime).
   - **Finance**: Saham pasar keuangan real-time (harga, perubahan, volume).
   - **E-commerce**: Daftar produk modern (rating, stok, persentase return).
   - **SmartHome**: Data konsumsi daya perangkat pintar (daya watt, kekuatan sinyal).
4. **API Playground Interaktif**: Uji coba endpoint API langsung dari dashboard dengan konfigurasi API Key dan query parameter secara visual.
5. **Visualisasi Data & Grafik**: Grafik batang dinamis (menggunakan **Chart.js**) untuk menganalisis metrik data SaaS berdasarkan kategori yang dipilih.
6. **Vercel Deploy Ready**: Konfigurasi lengkap (`vercel.json` dan serverless handler) agar siap dideploy ke Vercel secara instan.

---

## 🛠️ Persiapan Lingkungan & Instalasi

### 1. Prasyarat
Pastikan Anda sudah menginstal:
- [Node.js](https://nodejs.org/) (Versi 18 ke atas)
- Database PostgreSQL (Lokal atau Cloud seperti [Neon.tech](https://neon.tech/) / [Supabase](https://supabase.com/))

### 2. Kloning & Instalasi Dependensi
```bash
# Masuk ke folder projek
cd ucp-main

# Instal modul dependensi
npm install
```

### 3. Konfigurasi Environment Variables
Salin berkas `.env.example` menjadi `.env` lalu sesuaikan isinya:
```env
DATABASE_URL=postgres://username:password@hostname:port/database?sslmode=require
JWT_SECRET=super_secret_jwt_key
PORT=3000
```

---

## 🗄️ Inisialisasi Database

Untuk membuat struktur tabel (`users`, `api_keys`, `items_data`) dan memasukkan **55 data kompleks seeder**, jalankan perintah inisialisasi berikut:

```bash
npm run db:init
```
*Skrip ini akan mengeksekusi berkas `schema.sql` dan secara otomatis menyiapkan database Anda.*

---

## 💻 Menjalankan Projek Secara Lokal

Jalankan server pengembangan:
```bash
npm run dev
```
Setelah server berjalan, buka peramban Anda di alamat:
[**http://localhost:3000**](http://localhost:3000)

---

## 📡 Dokumentasi Endpoint API

### 1. Autentikasi User (JWT)
- **POST** `/api/auth/register` : Mendaftarkan akun developer baru.
  - Body: `{"email": "user@example.com", "password": "securepassword"}`
- **POST** `/api/auth/login` : Masuk dan dapatkan Token JWT.
  - Body: `{"email": "user@example.com", "password": "securepassword"}`
  - Response: `{"message": "Login sukses", "token": "JWT_TOKEN_HERE"}`

### 2. Manajemen API Key (Membutuhkan Header Authorization Bearer JWT)
- **POST** `/api/keys/generate` : Membuat API Key aktif baru (`sk-saas-...`).
- **GET** `/api/keys` : Mengambil daftar API Key yang dibuat oleh user saat ini.

### 3. Resource Data SaaS (Membutuhkan Header `x-api-key`)
- **GET** `/api/v1/data` : Mengambil data kompleks.
  - Header: `x-api-key: sk-saas-your_api_key`
  - Query Parameter Opsional:
    - `category` : Filter kategori (`Weather`, `OpenRouter`, `Finance`, `E-commerce`, `SmartHome`).
    - `limit` : Jumlah data per halaman (Default: 10).
    - `page` : Halaman data ke-n (Default: 1).

---

## 🌐 Penyebaran ke Vercel

Projek ini dikonfigurasi untuk siap dideploy ke Vercel Serverless Functions:

1. Pastikan Anda telah menginstal Vercel CLI (`npm install -g vercel`).
2. Jalankan perintah `vercel` di terminal Anda.
3. Hubungkan ke database PostgreSQL Cloud Anda dengan mengatur environment variable `DATABASE_URL` dan `JWT_SECRET` di dashboard Vercel.
