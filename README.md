# Timipi — Platform Pencari Tim Lomba USU

React + Vite dengan backend **Firebase** (Authentication + Cloud Firestore + Hosting).
Pengunjung bisa melihat semua kartu tim tanpa login; pengguna yang masuk bisa menerbitkan dan mengelola kartu.

## Arsitektur backend
| Kebutuhan | Layanan Firebase |
|---|---|
| Login email/password + Google | Authentication |
| Kartu tim (realtime) | Firestore, koleksi `teams` |
| Profil + role (`user` / `admin`) | Firestore, koleksi `users` (id dokumen = uid) |
| Hak akses & validasi data | `firestore.rules` |
| Hosting | Firebase Hosting (folder `dist`) |

Tidak ada Cloud Functions, jadi cukup paket gratis (Spark).

## Setup (sekali saja)
1. Buka https://console.firebase.google.com → **Add project**.
2. **Build → Authentication → Get started**, aktifkan provider **Email/Password** dan **Google**.
3. **Build → Firestore Database → Create database** (pilih lokasi terdekat, mis. `asia-southeast2` Jakarta; mulai dengan *production mode*).
4. **Project settings → General → Your apps → Web (`</>`)** → daftarkan app, salin config-nya.
5. Salin `.env.example` menjadi `.env.local`, isi enam nilai `VITE_FIREBASE_*` dari config tadi.
6. Ganti project id di `.firebaserc`.
7. Pasang dependensi dan Firebase CLI, lalu terbitkan rules:

       npm install
       npm install -g firebase-tools
       firebase login
       firebase deploy --only firestore

8. Jalankan: `npm run dev`

## Menjadikan seseorang admin
Aplikasi sengaja **tidak** bisa membuat admin (kode admin di sisi klien tidak aman). Caranya:
1. Daftar biasa lewat aplikasi.
2. Firebase Console → Firestore → koleksi `users` → dokumen milik akun itu → ubah field `role` dari `user` menjadi `admin`.
3. Keluar lalu masuk lagi.

## Deploy
    npm run build
    firebase deploy            # rules + hosting
Tambahkan domain hosting kamu di **Authentication → Settings → Authorized domains** agar login Google berjalan di production
(`localhost` sudah otomatis diizinkan).

## Struktur
- `src/lib/firebase.js`: inisialisasi Firebase
- `src/lib/teams.js`: CRUD + langganan realtime kartu tim (Firestore) + tautan WhatsApp
- `src/lib/useTeams.js`: hook realtime (mengembalikan `teams`, `loading`, `error`)
- `src/context/AuthContext.jsx`: login, daftar, Google, logout, profil/role dari Firestore
- `firestore.rules`: aturan keamanan (baca publik; tulis hanya pemilik/admin; validasi field)
- `firebase.json`, `firestore.indexes.json`, `.firebaserc`: konfigurasi CLI

## Catatan
- Daftar kategori ada di `src/lib/constants.js` **dan** di `firestore.rules`; ubah keduanya bersamaan.
- Nomor WhatsApp pada kartu bisa dibaca publik (itu fungsinya), sama seperti desain awal.
