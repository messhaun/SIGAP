# 🏭 AMM SIGAP

**Sistem Informasi Gerak & Penugasan**
PT Antareja Mahada Makmur · Departemen Produksi · Manpower

Aplikasi web untuk manajemen Manpower (Operator, Group Leader, Fleet, Unit/Equipment, Penugasan Harian, Laporan) dengan tampilan dashboard yang lengkap dan modern.

---

## 🚀 Cara Menjalankan (Lokal)

1. **Buka file `index.html`** dengan browser (Chrome / Edge / Firefox / Safari)
   - Klik kanan pada file → "Open with" → pilih browser
   - Atau drag file ke jendela browser

2. **Login dengan kredensial demo**:
   - **Admin**: username `admin` / password `admin123`
   - **GL Manpower**: username `gl` / password `gl123`

3. **Aplikasi siap digunakan!** Semua data tersimpan otomatis di browser (localStorage).

---

## 🌐 Cara Deploy ke Domain (Online)

Aplikasi ini adalah **static web app** (HTML + CSS + JS), jadi bisa di-deploy ke layanan hosting gratis tanpa server backend.

### **Opsi 1: Netlify (Paling Mudah, Gratis)**

1. Buka [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. **Drag & drop seluruh folder `amm-sigap`** ke area upload
3. Tunggu 1-2 menit, aplikasi langsung online di URL `xxx.netlify.app`
4. Untuk custom domain (misal `sigap.amm.co.id`):
   - Buka **Domain settings** → **Add custom domain**
   - Update DNS A record di provider domain ke IP Netlify
   - Aktifkan HTTPS gratis (otomatis via Let's Encrypt)

### **Opsi 2: Vercel**

1. Buka [https://vercel.com](https://vercel.com) → Sign up (bisa pakai GitHub)
2. **New Project** → Upload folder `amm-sigap` → Deploy
3. Custom domain bisa diatur di **Settings → Domains**

### **Opsi 3: Hostinger / cPanel (Shared Hosting)**

1. Login ke **cPanel** Hostinger
2. Buka **File Manager** → masuk ke folder `public_html`
3. **Upload semua file** dari folder `amm-sigap` ke `public_html`
4. Pastikan struktur di server seperti ini:
   ```
   public_html/
   ├── index.html
   ├── dashboard.html
   ├── ...html lainnya
   └── assets/
       ├── styles.css
       ├── db.js
       └── app.js
   ```
5. Akses di domain Anda: `https://domainanda.com`

### **Opsi 4: GitHub Pages (Gratis)**

1. Buat repo baru di GitHub bernama `amm-sigap`
2. Upload semua file → push ke branch `main`
3. **Settings → Pages → Source: main / root** → Save
4. Aplikasi online di `https://username.github.io/amm-sigap`

---

## 📦 Struktur File

```
amm-sigap/
├── index.html              # Halaman login
├── dashboard.html          # Dashboard utama
├── fleet-setting.html      # Setting fleet & unit per PIT
├── daily-manpower.html     # Penugasan operator harian
├── group-leader.html       # Manajemen Group Leader per PIT
├── operator.html           # Data operator + multi-unit competency
├── unit.html               # Master unit / equipment
├── lokasi.html             # Master lokasi / PIT
├── laporan.html            # Generate & riwayat laporan PDF
├── user-management.html    # Kelola user & hak akses
├── pengaturan.html         # Pengaturan aplikasi
└── assets/
    ├── styles.css          # Styling lengkap (mining red theme)
    ├── db.js               # Data layer (localStorage)
    └── app.js              # Shared logic (sidebar, topbar, modal)
```

---

## ✨ Fitur Lengkap

### 1. **Dashboard**
- 5 KPI Cards (Operator, Unit, GL, Fleet Aktif, PIT)
- Donut chart distribusi fleet per PIT
- **Informasi Shift Berjalan** dengan tombol **Edit** untuk mengubah:
  - Koordinator PIT
  - Section Head
  - Department Head
- Aktivitas Terbaru
- Distribusi Operator per Tipe Unit
- Card Shift Berikutnya

### 2. **Fleet Setting**
- Pilih PIT dari card selector
- Daftar unit per PIT dengan status (Tersedia / Di Fleet X / Maintenance)
- Drag & drop unit antar fleet
- **+ Tambahkan Unit ke PIT** — bisa pindah unit Excavator dari PIT lain ke PIT ini
- **+ Tambah Fleet** baru per PIT
- Color-coded fleet cards (5 warna berbeda per PIT)

### 3. **Daily Manpower**
- 6 kolom per tipe unit: Dump Truck, Excavator, Dozer, Grader, Wheel Loader, SRT
- Section "Operator On Unit" + "Operator Tersedia"
- **Ganti operator** jika sakit/izin (filter operator pengganti yang kompeten)
- **+ Tambahkan Operator** per kolom (dari master operator dengan filter kompetensi)
- Status: Tersedia / On Unit / Tidak Tersedia / Izin / Sakit
- Ringkasan total unit terisi/kosong/tidak tersedia

### 4. **Group Leader**
- Selector PIT
- Kanban board 5 kolom per PIT (PIT 3, PIT 4, PIT 5, EMIRATES, DISPOSAL RL50)
- Drag & drop GL antar PIT
- Slot Kapten Fleet + GL2/GL3/GL4/GL5
- Unplaced zone untuk GL yang belum ditugaskan
- CRUD GL dengan field: NRP, Nama, Jabatan, No HP, PIT

### 5. **Operator**
- CRUD lengkap dengan side-form
- **Multi-unit competency** (operator bisa punya 2+ unit, misal: PC2000 + PC1250 + Dozer)
- 9 pilihan unit: DT, PC2000, PC1250, SRT, Dozer, Wheel Loader, Grader, Excavator, Lainnya
- Filter by jabatan/unit
- Pencarian + pagination

### 6. **Unit / Equipment**
- 4 KPI Cards (Total/Aktif/Maintenance/Non Aktif) - clickable filter
- CRUD unit dengan: Kode, Tipe, Kapasitas, Status, Lokasi
- Filter by status, tipe, lokasi

### 7. **Lokasi / PIT**
- CRUD sederhana untuk master lokasi/PIT

### 8. **Laporan**
- Filter: Tipe (harian/mingguan/bulanan), Tanggal, Shift, Lokasi, GL, Unit
- **Preview** laporan dengan: Header perusahaan + Meta info + Detail per PIT (GL → Operator → Unit → Fleet)
- **🖨️ Print / Simpan PDF** (browser native print → "Save as PDF")
- **💾 Simpan ke Riwayat** untuk akses ulang
- **Tab Riwayat Laporan** dengan search

### 9. **User Management**
- Hanya **GL Manpower** yang dapat membuat/mengubah/hapus user (RBAC)
- Side-form: Nama, Username, Email, Password, No HP, Role, Departemen
- **Hak Akses** dengan radio cards visual:
  - **Access (Full)** — bisa CRUD
  - **View Only** — hanya melihat
- Filter by role + akses

### 10. **Pengaturan**
- Tab Profil (ubah profil + password)
- Tab Aplikasi (logo, nama, tema)
- Tab Konfigurasi Shift (jam day/night)
- **Backup & Restore** data ke file JSON
- Reset aplikasi

---

## 🔧 Teknologi

- **HTML5** + **CSS3** murni (responsive)
- **Vanilla JavaScript** (tanpa framework)
- **localStorage** sebagai database (data per browser)
- **No backend / no database server** — fully static, deploy di mana saja

---

## ⚠️ Catatan Penting

### Tentang Penyimpanan Data
- Aplikasi menggunakan **localStorage** browser → data **tersimpan per browser/device**
- **Cocok untuk**: penggunaan single-user atau demo
- **Tidak cocok untuk**: multi-user real-time sync

### Jika Butuh Multi-User Real-Time
Untuk environment produksi multi-user dengan sinkronisasi data lintas device, dibutuhkan **backend & database**. Beberapa opsi:

1. **Firebase** (gratis hingga limit tertentu)
   - Tambahkan Firestore untuk database real-time
   - Authentication built-in
2. **Supabase** (open-source Firebase alternative)
   - PostgreSQL-based
   - Auth + Storage gratis
3. **Custom Backend** (Node.js + MySQL/PostgreSQL)
   - Hosting di Hostinger/VPS
   - Bisa migrate fitur localStorage → REST API

Migrasi dari localStorage ke backend bisa dilakukan dengan mengganti method di file `assets/db.js` saja, struktur halaman tetap sama.

### Backup Berkala
- Buka **Pengaturan → Backup & Restore**
- Klik **Download Backup** untuk simpan data ke file JSON
- File backup bisa di-restore kapan saja

---

## 📞 Demo Login

| Role            | Username | Password   | Akses              |
|-----------------|----------|------------|--------------------|
| Admin Produksi  | `admin`  | `admin123` | Full Access        |
| GL Manpower     | `gl`     | `gl123`    | Full + User Mgmt   |
| Group Leader    | `budi`   | `budi123`  | Full Access        |
| Supervisor      | `dewi`   | `dewi123`  | View Only          |
| Operator        | `agus`   | `agus123`  | Full Access        |

---

## 📝 Lisensi

© 2026 PT Antareja Mahada Makmur. All rights reserved.

Internal use untuk Departemen Produksi.
