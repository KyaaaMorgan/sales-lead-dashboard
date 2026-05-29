# 📊 Sales Lead Dashboard

Dashboard manajemen sales lead yang modern dan responsif, dibangun dengan Next.js 15, Tailwind CSS v4, dan shadcn/ui. Dirancang khusus untuk tim sales Indonesia dengan antarmuka berbahasa Indonesia.

![Preview Dashboard](./public/preview.png)

## ✨ Fitur Utama

### 🏠 Dashboard
- **Stat Cards** — Ringkasan metrik utama (total lead, percakapan aktif, lead score rata-rata, target konversi) dengan indikator tren harian
- **Kanban Pipeline** — Visualisasi pipeline penjualan dalam 5 stage: *New → Contacted → Qualified → Negotiation → Closed*
- **Activity Feed** — Feed aktivitas real-time dari seluruh tim

### 👥 Manajemen Lead
- **Tabel Lead** — Tampilan lengkap seluruh lead dengan filter, search, dan sorting
- **Lead Detail Sheet** — Panel detail lead mencakup informasi kontak, lead score, status, riwayat timeline interaksi, serta rekomendasi AI
- **Tambah Lead** — Form input lead baru langsung dari dashboard
- Dukungan sumber lead: Google Ads, Meta Ads, TikTok Ads, Organic, Referral

### 💬 Conversations
- **Inbox Percakapan** — Daftar percakapan aktif dengan lead beserta preview pesan terakhir
- **Chat View** — Tampilan chat WhatsApp-style dengan bubble pesan dan status terkirim/dibaca
- **AI Suggested Replies** — Saran balasan otomatis dari AI untuk mempercepat respons agen
- **Lead Context Panel** — Panel konteks lead di sisi kanan chat (profil, score, stage)

### 🎨 UI/UX
- Dark mode / Light mode dengan preferensi tersimpan di localStorage
- Sidebar yang bisa di-collapse
- Desain responsif (mobile-friendly)
- Animasi transisi halus

## 🛠️ Tech Stack

| Kategori | Teknologi |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript 5.7 |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui + Radix UI |
| Charts | Recharts |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Theme | next-themes |
| Package Manager | pnpm |

## 🚀 Cara Menjalankan

### Prasyarat

- Node.js 18+
- pnpm (direkomendasikan)

### Instalasi

```bash
# Clone repository
git clone https://github.com/username/sales-lead-dashboard.git
cd sales-lead-dashboard

# Install dependencies
pnpm install

# Jalankan development server
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build untuk Production

```bash
pnpm build
pnpm start
```

## 📁 Struktur Proyek

```
sales-lead-dashboard/
├── app/
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Entry point & routing halaman
├── components/
│   ├── conversations/      # Komponen halaman Conversations
│   │   ├── chat-view.tsx
│   │   ├── conversation-list.tsx
│   │   └── lead-context-panel.tsx
│   ├── dashboard/          # Komponen halaman Dashboard
│   │   ├── activity-feed.tsx
│   │   ├── kanban-board.tsx
│   │   └── stat-cards.tsx
│   ├── leads/              # Komponen halaman Leads
│   │   ├── add-lead-sheet.tsx
│   │   ├── lead-detail-sheet.tsx
│   │   └── leads-table.tsx
│   ├── views/              # View wrapper per halaman
│   ├── ui/                 # Komponen UI (shadcn/ui)
│   ├── sidebar.tsx
│   └── topbar.tsx
├── hooks/                  # Custom React hooks
├── lib/
│   ├── conversations-data.ts   # Mock data percakapan
│   ├── data.ts                 # Mock data lead & stat
│   └── utils.ts
└── public/                 # Aset statis & preview screenshot
```

## 📸 Screenshots

| Dashboard | Leads | Conversations |
|---|---|---|
| ![Dashboard](./public/preview.png) | ![Leads](./public/preview-leads.png) | ![Conversations](./public/preview-conversations.png) |

## 🗺️ Roadmap

- [ ] Integrasi API WhatsApp Business
- [ ] Halaman Analytics dengan chart penjualan
- [ ] Notifikasi real-time
- [ ] Fitur Settings (manajemen agen, notifikasi)
- [ ] Export data lead ke CSV/Excel
- [ ] Autentikasi pengguna

## 📄 Lisensi

MIT License — bebas digunakan dan dimodifikasi.
