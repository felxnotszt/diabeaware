# DIABEaWARE 🩸

Website edukasi tentang Diabetes Mellitus yang informatif dan modern.

## Fitur

- **Pengertian Diabetes** - Penjelasan lengkap tentang diabetes dan kadar gula darah normal
- **Jenis Diabetes** - Informasi tentang Diabetes Tipe 1, Tipe 2, dan Gestasional
- **Komplikasi** - Daftar komplikasi yang dapat terjadi jika diabetes tidak terkontrol
- **Gejala** - Tanda-tanda awal diabetes untuk deteksi dini
- **Pencegahan** - Tips dan cara mengontrol serta mencegah diabetes

## Teknologi

- React.js 18
- Vite (Build Tool)
- Lucide React (Icons)
- CSS-in-JS dengan animasi modern

## Instalasi Lokal

1. Clone atau download project ini
2. Install dependencies:
```bash
npm install
```

3. Jalankan development server:
```bash
npm run dev
```

4. Build untuk production:
```bash
npm run build
```

## Deploy ke Vercel

### Cara 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login ke Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Ikuti instruksi di terminal

### Cara 2: Deploy via Vercel Dashboard

1. Push project ke GitHub repository
2. Buka [Vercel Dashboard](https://vercel.com/dashboard)
3. Klik "Add New Project" atau "Import Project"
4. Import dari GitHub repository
5. Vercel akan otomatis mendeteksi Vite configuration
6. Klik "Deploy"

### Cara 3: Deploy Langsung (Drag & Drop)

1. Build project terlebih dahulu:
```bash
npm install
npm run build
```

2. Buka [Vercel Dashboard](https://vercel.com/dashboard)
3. Drag & drop folder `dist` ke Vercel
4. Website akan langsung di-deploy

## Konfigurasi Vercel (Opsional)

Jika diperlukan, buat file `vercel.json`:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install"
}
```

## Struktur File

```
diabeaware/
├── App.jsx           # Komponen utama aplikasi
├── main.jsx          # Entry point React
├── index.html        # HTML template
├── package.json      # Dependencies dan scripts
├── vite.config.js    # Konfigurasi Vite
└── README.md         # Dokumentasi
```

## Lisensi

Dibuat untuk edukasi kesehatan masyarakat tentang diabetes.

## Kontak

Untuk pertanyaan atau saran, silakan hubungi tim pengembang.

---

💪 **Ingat:** Semakin cepat kamu peduli, semakin besar peluang untuk hidup sehat tanpa komplikasi!
