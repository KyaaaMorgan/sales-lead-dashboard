export type MessageSender = "lead" | "human" | "ai"

export interface ChatMessage {
  id: string
  sender: MessageSender
  text: string
  timestamp: string
  agentName?: string
  read: boolean
}

export interface Conversation {
  leadId: string
  name: string
  company: string
  avatar: string
  score: number
  status: "Hot" | "Warm" | "Cold" | "Qualified"
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  assignedTo: string
  source: string
  campaign: string
  firstContact: string
  messages: ChatMessage[]
  bant: {
    budget: "yes" | "no" | "unknown"
    authority: "yes" | "no" | "unknown"
    need: "yes" | "no" | "unknown"
    timeline: "yes" | "no" | "unknown"
  }
  aiRecommendation: string
  recentActivity: { text: string; time: string }[]
}

export const CONVERSATIONS: Conversation[] = [
  {
    leadId: "L001",
    name: "Budi Santoso",
    company: "PT Maju Jaya",
    avatar: "BS",
    score: 87,
    status: "Hot",
    lastMessage: "Boleh kirim detail harga paketnya?",
    lastMessageTime: "10:30",
    unreadCount: 2,
    assignedTo: "Rina Dewi",
    source: "Google Ads",
    campaign: "ERP Q2 2025",
    firstContact: "28 Mei 2025",
    bant: { budget: "yes", authority: "unknown", need: "yes", timeline: "no" },
    aiRecommendation: "Jadwalkan demo call. Siapkan proposal kustom untuk industri manufaktur dengan fokus modul produksi dan inventory.",
    recentActivity: [
      { text: "Membuka pesan WhatsApp", time: "2 mnt lalu" },
      { text: "Mengunjungi halaman pricing (3x)", time: "1 jam lalu" },
      { text: "Download brosur ERP", time: "3 jam lalu" },
    ],
    messages: [
      {
        id: "m1",
        sender: "ai",
        text: "Halo Budi! Saya dari tim LeadIQ. Kami melihat Anda tertarik dengan solusi ERP Manufaktur kami. Apakah ada yang bisa saya bantu jelaskan lebih lanjut?",
        timestamp: "09:00",
        agentName: "AI Bot",
        read: true,
      },
      {
        id: "m2",
        sender: "lead",
        text: "Oh iya, saya lagi nyari sistem ERP buat pabrik saya. Ada berapa modul yang tersedia?",
        timestamp: "09:15",
        read: true,
      },
      {
        id: "m3",
        sender: "ai",
        text: "ERP Manufaktur kami mencakup 8 modul utama: Produksi, Inventory, Procurement, Penjualan, Akuntansi, HRD, Maintenance, dan Laporan Eksekutif. Semua terintegrasi secara real-time. Pabrik Bapak bergerak di bidang apa?",
        timestamp: "09:16",
        agentName: "AI Bot",
        read: true,
      },
      {
        id: "m4",
        sender: "lead",
        text: "Kami produksi spare part otomotif. Karyawan sekitar 200 orang. Boleh kirim detail harga paketnya?",
        timestamp: "09:30",
        read: true,
      },
      {
        id: "m5",
        sender: "human",
        text: "Selamat pagi Pak Budi! Saya Rina dari tim sales. Sudah saya kirimkan brosur lengkap dan estimasi harga ke email Bapak ya. Untuk 200 karyawan dan industri spare part, kami punya paket yang sangat sesuai.",
        timestamp: "09:45",
        agentName: "Rina Dewi",
        read: true,
      },
      {
        id: "m6",
        sender: "lead",
        text: "Oke saya cek emailnya dulu. Btw bisa minta demo langsung ga?",
        timestamp: "10:00",
        read: true,
      },
      {
        id: "m7",
        sender: "human",
        text: "Tentu Pak! Kami bisa jadwalkan demo online sekitar 60 menit. Kapan waktu yang paling cocok untuk Bapak? Kami tersedia Senin–Jumat jam 09.00–16.00 WIB.",
        timestamp: "10:15",
        agentName: "Rina Dewi",
        read: true,
      },
      {
        id: "m8",
        sender: "lead",
        text: "Senin depan jam 10 pagi bisa?",
        timestamp: "10:28",
        read: false,
      },
      {
        id: "m9",
        sender: "lead",
        text: "Kalau bisa, ajak juga technical team ya biar bisa diskusi soal integrasi dengan sistem lama kami.",
        timestamp: "10:30",
        read: false,
      },
    ],
  },
  {
    leadId: "L006",
    name: "Putri Anggraini",
    company: "PT Sejahtera Bersama",
    avatar: "PA",
    score: 83,
    status: "Hot",
    lastMessage: "SLA-nya bisa direvisi jadi 99.5%?",
    lastMessageTime: "13:00",
    unreadCount: 1,
    assignedTo: "Rina Dewi",
    source: "Referral",
    campaign: "Partner Referral",
    firstContact: "26 Mei 2025",
    bant: { budget: "yes", authority: "yes", need: "yes", timeline: "yes" },
    aiRecommendation: "Revisi SLA menjadi 99.5% uptime sudah feasible. Siapkan addendum kontrak dan minta persetujuan legal hari ini untuk close sebelum akhir bulan.",
    recentActivity: [
      { text: "Mengirim revisi kontrak", time: "13 mnt lalu" },
      { text: "Membuka draft kontrak", time: "2 jam lalu" },
      { text: "Intro call selesai", time: "2 hari lalu" },
    ],
    messages: [
      {
        id: "m1",
        sender: "human",
        text: "Selamat pagi Bu Putri! Saya Rina. Terima kasih sudah bersedia dihubungi dari referral PT Maju Sentosa ya.",
        timestamp: "Kemarin 09:00",
        agentName: "Rina Dewi",
        read: true,
      },
      {
        id: "m2",
        sender: "lead",
        text: "Iya halo Mbak Rina. Saya Putri, procurement manager di PT Sejahtera Bersama. Kami memang sedang cari ERP untuk pabrik baru kami di Semarang.",
        timestamp: "Kemarin 09:10",
        read: true,
      },
      {
        id: "m3",
        sender: "ai",
        text: "Bu Putri, berdasarkan profil PT Sejahtera Bersama, kami merekomendasikan paket ERP Manufaktur Enterprise dengan modul produksi lengkap. Saya sudah menyiapkan ringkasan kebutuhan dari hasil intro call untuk Mbak Rina.",
        timestamp: "Kemarin 14:00",
        agentName: "AI Bot",
        read: true,
      },
      {
        id: "m4",
        sender: "human",
        text: "Bu Putri, saya sudah kirimkan draft kontrak ke email ibu. Mohon ditinjau ya. Kami sangat antusias untuk berkolaborasi.",
        timestamp: "Kemarin 10:00",
        agentName: "Rina Dewi",
        read: true,
      },
      {
        id: "m5",
        sender: "lead",
        text: "Halo Mbak Rina, sudah saya review kontraknya. Secara umum oke, tapi ada satu poin yang perlu direvisi.",
        timestamp: "13:00",
        read: true,
      },
      {
        id: "m6",
        sender: "lead",
        text: "SLA-nya bisa direvisi jadi 99.5%? Tim IT kami minta garansi uptime yang lebih tinggi mengingat sistem ini kritikal untuk operasional pabrik.",
        timestamp: "13:00",
        read: false,
      },
    ],
  },
  {
    leadId: "L003",
    name: "Ahmad Fadhil",
    company: "PT Nusantara Digital",
    avatar: "AF",
    score: 91,
    status: "Qualified",
    lastMessage: "Proposal teknisnya sudah saya forward ke tim IT",
    lastMessageTime: "16:00",
    unreadCount: 0,
    assignedTo: "Rina Dewi",
    source: "Organic",
    campaign: "Content Marketing",
    firstContact: "27 Mei 2025",
    bant: { budget: "yes", authority: "yes", need: "yes", timeline: "yes" },
    aiRecommendation: "Jadwalkan demo teknis dengan tim IT klien. Siapkan referensi 2 klien di industri serupa dan case study ROI.",
    recentActivity: [
      { text: "Mengunjungi halaman pricing (5x)", time: "30 mnt lalu" },
      { text: "Membaca case study enterprise", time: "2 jam lalu" },
      { text: "Proposal teknis dibuka", time: "3 jam lalu" },
    ],
    messages: [
      {
        id: "m1",
        sender: "lead",
        text: "Halo, saya Ahmad dari PT Nusantara Digital. Saya isi form kontak di website untuk konsultasi ERP Enterprise.",
        timestamp: "Kemarin 09:00",
        read: true,
      },
      {
        id: "m2",
        sender: "ai",
        text: "Selamat datang Pak Ahmad! Terima kasih sudah tertarik dengan ERP Enterprise kami. Saya adalah asisten AI LeadIQ. Tim sales kami akan segera menghubungi Bapak. Sementara itu, boleh saya tanyakan, berapa jumlah pengguna yang akan menggunakan sistem ini?",
        timestamp: "Kemarin 09:02",
        agentName: "AI Bot",
        read: true,
      },
      {
        id: "m3",
        sender: "lead",
        text: "Sekitar 50 user aktif untuk tahap awal. Perusahaan kami di bidang teknologi dengan 3 divisi utama.",
        timestamp: "Kemarin 09:20",
        read: true,
      },
      {
        id: "m4",
        sender: "human",
        text: "Selamat pagi Pak Ahmad! Saya Rina. Sudah melakukan discovery call tadi sore — terima kasih banyak atas waktunya. Saya kirimkan proposal teknis ke email bapak sekarang.",
        timestamp: "Kemarin 16:00",
        agentName: "Rina Dewi",
        read: true,
      },
      {
        id: "m5",
        sender: "lead",
        text: "Terima kasih Mbak Rina. Proposal teknisnya sudah saya forward ke tim IT untuk review. Minggu depan kami bisa jadwalkan demo teknis.",
        timestamp: "16:00",
        read: true,
      },
    ],
  },
  {
    leadId: "L005",
    name: "Reza Firmansyah",
    company: "PT Teknologi Maju",
    avatar: "RF",
    score: 75,
    status: "Warm",
    lastMessage: "Udah saya tonton, fitur absensinya keren",
    lastMessageTime: "09:45",
    unreadCount: 0,
    assignedTo: "Doni Pratama",
    source: "TikTok Ads",
    campaign: "HRD TikTok May",
    firstContact: "27 Mei 2025",
    bant: { budget: "unknown", authority: "yes", need: "yes", timeline: "unknown" },
    aiRecommendation: "Follow up untuk trial gratis 14 hari. Highlight fitur integrasi payroll dan absensi mobile. Tanyakan budget secara halus.",
    recentActivity: [
      { text: "Menonton demo video ke-2", time: "15 mnt lalu" },
      { text: "Membuka link demo", time: "1 jam lalu" },
      { text: "Meminta demo video", time: "3 jam lalu" },
    ],
    messages: [
      {
        id: "m1",
        sender: "ai",
        text: "Halo Pak Reza! Selamat datang di LeadIQ. Kami melihat Anda tertarik dengan HRD System kami dari TikTok. Sistem kami sudah digunakan oleh 500+ perusahaan di Indonesia. Ada yang ingin ditanyakan?",
        timestamp: "Kemarin 14:00",
        agentName: "AI Bot",
        read: true,
      },
      {
        id: "m2",
        sender: "lead",
        text: "Iya, saya lagi cari sistem absensi yang bisa diakses dari HP. Karyawan saya sering kerja di lapangan.",
        timestamp: "Kemarin 14:30",
        read: true,
      },
      {
        id: "m3",
        sender: "human",
        text: "Pak Reza, fitur absensi mobile kami sudah support GPS tracking, face recognition, dan offline mode. Bisa saya kirimkan video demo singkat?",
        timestamp: "Kemarin 15:00",
        agentName: "Doni Pratama",
        read: true,
      },
      {
        id: "m4",
        sender: "lead",
        text: "Boleh, kirim aja Pak.",
        timestamp: "09:00",
        read: true,
      },
      {
        id: "m5",
        sender: "human",
        text: "Ini link demo-nya Pak: [demo.leadiq.id/hrd-absensi] — durasinya sekitar 10 menit, sudah saya siapkan khusus untuk use case lapangan.",
        timestamp: "09:10",
        agentName: "Doni Pratama",
        read: true,
      },
      {
        id: "m6",
        sender: "lead",
        text: "Udah saya tonton, fitur absensinya keren banget. Bisa integrasi juga sama payroll ya?",
        timestamp: "09:45",
        read: true,
      },
    ],
  },
  {
    leadId: "L002",
    name: "Sari Rahayu",
    company: "CV Berkah Abadi",
    avatar: "SR",
    score: 62,
    status: "Warm",
    lastMessage: "Iya saya tertarik, nanti saya lihat dulu",
    lastMessageTime: "11:00",
    unreadCount: 0,
    assignedTo: "Doni Pratama",
    source: "Meta Ads",
    campaign: "CRM Retarget May",
    firstContact: "28 Mei 2025",
    bant: { budget: "unknown", authority: "unknown", need: "yes", timeline: "unknown" },
    aiRecommendation: "Kirim penawaran paket Starter dengan perbandingan harga vs kompetitor. Tekankan ROI dan kemudahan setup tanpa IT khusus.",
    recentActivity: [
      { text: "Membalas follow-up", time: "1 jam lalu" },
      { text: "Mengklik iklan retargeting (2x)", time: "5 jam lalu" },
    ],
    messages: [
      {
        id: "m1",
        sender: "ai",
        text: "Selamat siang Bu Sari! Kami melihat Anda sudah 2x mengklik iklan CRM Toko kami. Apakah Anda sedang mencari solusi manajemen pelanggan untuk toko Anda?",
        timestamp: "07:30",
        agentName: "AI Bot",
        read: true,
      },
      {
        id: "m2",
        sender: "lead",
        text: "Iya saya tertarik, nanti saya lihat dulu ya informasinya.",
        timestamp: "11:00",
        read: true,
      },
    ],
  },
  {
    leadId: "L011",
    name: "Bagas Kurniawan",
    company: "UD Barokah Jaya",
    avatar: "BK",
    score: 55,
    status: "Warm",
    lastMessage: "Bisa integrasi sama Tokopedia dan Shopee?",
    lastMessageTime: "14:30",
    unreadCount: 1,
    assignedTo: "Fajar Nugroho",
    source: "Meta Ads",
    campaign: "CRM E-Commerce",
    firstContact: "28 Mei 2025",
    bant: { budget: "unknown", authority: "yes", need: "yes", timeline: "unknown" },
    aiRecommendation: "Kirim demo fitur integrasi marketplace. Tanyakan jumlah SKU dan order harian untuk sizing paket yang tepat.",
    recentActivity: [
      { text: "Membalas pertanyaan fitur", time: "40 mnt lalu" },
      { text: "Mengisi form minat", time: "4 jam lalu" },
    ],
    messages: [
      {
        id: "m1",
        sender: "ai",
        text: "Halo Pak Bagas! Terima kasih sudah mengisi form minat kami. CRM Toko kami dirancang khusus untuk penjual online. Bisnis Anda berjualan di platform mana saja?",
        timestamp: "10:00",
        agentName: "AI Bot",
        read: true,
      },
      {
        id: "m2",
        sender: "lead",
        text: "Saya jual di Tokopedia, Shopee, sama website sendiri. Repot banget manage ordernya sekarang masih manual.",
        timestamp: "10:30",
        read: true,
      },
      {
        id: "m3",
        sender: "human",
        text: "Pak Bagas, CRM Toko kami bisa integrasikan semua channel penjualan Anda dalam satu dashboard. Tidak perlu bolak-balik antar platform lagi.",
        timestamp: "14:00",
        agentName: "Fajar Nugroho",
        read: true,
      },
      {
        id: "m4",
        sender: "lead",
        text: "Wah bagus itu. Bisa integrasi sama Tokopedia dan Shopee secara otomatis? Termasuk update stoknya juga?",
        timestamp: "14:30",
        read: false,
      },
    ],
  },
  {
    leadId: "L004",
    name: "Dewi Kusuma",
    company: "UD Sumber Rejeki",
    avatar: "DK",
    score: 34,
    status: "Cold",
    lastMessage: "Lead baru masuk, belum ada respons",
    lastMessageTime: "08:00",
    unreadCount: 0,
    assignedTo: "Fajar Nugroho",
    source: "Google Ads",
    campaign: "Akuntansi SMB",
    firstContact: "28 Mei 2025",
    bant: { budget: "unknown", authority: "unknown", need: "unknown", timeline: "unknown" },
    aiRecommendation: "Kirim template WhatsApp pembuka dengan konten edukasi produk. Jangan langsung promosi harga.",
    recentActivity: [
      { text: "Lead baru masuk", time: "2 jam lalu" },
      { text: "Mengunjungi halaman harga (20 detik)", time: "2 jam lalu" },
    ],
    messages: [
      {
        id: "m1",
        sender: "ai",
        text: "Halo Bu Dewi! Saya dari LeadIQ. Kami melihat Anda sempat melihat halaman produk Akuntansi Cloud kami. Apakah ada yang ingin ditanyakan soal pengelolaan keuangan bisnis Anda?",
        timestamp: "08:00",
        agentName: "AI Bot",
        read: true,
      },
    ],
  },
]

export const AI_SUGGESTED_REPLIES = [
  "Tentu Pak/Bu! Kami bisa jadwalkan demo online sekitar 30–60 menit sesuai kebutuhan. Kapan waktu yang paling nyaman untuk Anda?",
  "Terima kasih atas pertanyaannya. Saya akan segera kirimkan informasi lengkap beserta estimasi harga yang disesuaikan dengan kebutuhan bisnis Anda.",
  "Sangat bagus! Kami juga menyediakan trial gratis 14 hari tanpa kartu kredit. Saya bantu proses aktivasinya sekarang ya?",
]
