export type LeadSource = "Google Ads" | "Meta Ads" | "Organic" | "Referral" | "TikTok Ads"
export type LeadStatus = "Cold" | "Warm" | "Hot" | "Qualified" | "Closed"
export type KanbanStage = "New" | "Contacted" | "Qualified" | "Negotiation" | "Closed"

export interface TimelineEvent {
  id: string
  type: "whatsapp" | "email" | "status_change" | "note" | "call"
  content: string
  timestamp: string
  agent?: string
}

export interface Lead {
  id: string
  name: string
  company: string
  phone: string
  email: string
  source: LeadSource
  score: number
  status: LeadStatus
  stage: KanbanStage
  lastContact: string
  assignedTo: string
  entryTime: string
  avatar: string
  timeline: TimelineEvent[]
  aiSummary: string
  aiAction: string
  product: string
  city: string
}

export const LEADS: Lead[] = [
  {
    id: "L001",
    name: "Budi Santoso",
    company: "PT Maju Jaya",
    phone: "0812-3456-7890",
    email: "budi.santoso@majujaya.co.id",
    source: "Google Ads",
    score: 87,
    status: "Hot",
    stage: "Negotiation",
    lastContact: "2025-05-28T10:30:00",
    assignedTo: "Rina Dewi",
    entryTime: "2025-05-28T08:00:00",
    avatar: "BS",
    product: "ERP Manufaktur",
    city: "Jakarta",
    timeline: [
      { id: "t1", type: "whatsapp", content: "Lead masuk dari iklan Google. Tertarik dengan paket ERP Manufaktur.", timestamp: "2025-05-28T08:00:00" },
      { id: "t2", type: "whatsapp", content: "Budi membuka pesan WhatsApp dan membalas: 'Bisa kirim detail harga?'", timestamp: "2025-05-28T09:15:00", agent: "Rina Dewi" },
      { id: "t3", type: "email", content: "Brosur produk dan proposal harga dikirim via email.", timestamp: "2025-05-28T09:30:00", agent: "Rina Dewi" },
      { id: "t4", type: "status_change", content: "Status berubah dari Warm ke Hot.", timestamp: "2025-05-28T10:00:00", agent: "Sistem" },
      { id: "t5", type: "call", content: "Demo call dijadwalkan untuk Senin, 2 Juni 2025.", timestamp: "2025-05-28T10:30:00", agent: "Rina Dewi" },
    ],
    aiSummary: "Lead mengunjungi halaman pricing sebanyak 3x dan mendownload brosur ERP. Menunjukkan minat tinggi. Perusahaan manufaktur dengan 200+ karyawan.",
    aiAction: "Jadwalkan demo call. Siapkan proposal kustom untuk industri manufaktur.",
  },
  {
    id: "L002",
    name: "Sari Rahayu",
    company: "CV Berkah Abadi",
    phone: "0821-9876-5432",
    email: "sari.rahayu@berkahababdi.co.id",
    source: "Meta Ads",
    score: 62,
    status: "Warm",
    stage: "Contacted",
    lastContact: "2025-05-28T11:00:00",
    assignedTo: "Doni Pratama",
    entryTime: "2025-05-28T07:30:00",
    avatar: "SR",
    product: "CRM Toko",
    city: "Surabaya",
    timeline: [
      { id: "t1", type: "whatsapp", content: "Lead masuk dari iklan Meta. Tertarik dengan solusi CRM untuk toko.", timestamp: "2025-05-28T07:30:00" },
      { id: "t2", type: "whatsapp", content: "Sari membalas follow-up: 'Iya saya tertarik, nanti saya lihat dulu.'", timestamp: "2025-05-28T11:00:00", agent: "Doni Pratama" },
    ],
    aiSummary: "Lead aktif di media sosial, mengklik iklan retargeting 2x. Toko retail kecil-menengah. Sensitif terhadap harga.",
    aiAction: "Kirim penawaran paket Starter. Tekankan ROI dan kemudahan penggunaan.",
  },
  {
    id: "L003",
    name: "Ahmad Fadhil",
    company: "PT Nusantara Digital",
    phone: "0813-5555-1234",
    email: "ahmad.fadhil@nusantaradigital.id",
    source: "Organic",
    score: 91,
    status: "Qualified",
    stage: "Qualified",
    lastContact: "2025-05-27T16:00:00",
    assignedTo: "Rina Dewi",
    entryTime: "2025-05-27T09:00:00",
    avatar: "AF",
    product: "ERP Enterprise",
    city: "Bandung",
    timeline: [
      { id: "t1", type: "email", content: "Ahmad mengisi form kontak website, meminta konsultasi ERP Enterprise.", timestamp: "2025-05-27T09:00:00" },
      { id: "t2", type: "call", content: "Discovery call 30 menit. Budget sesuai, timeline Q3 2025.", timestamp: "2025-05-27T14:00:00", agent: "Rina Dewi" },
      { id: "t3", type: "status_change", content: "Status berubah ke Qualified setelah discovery call.", timestamp: "2025-05-27T14:35:00", agent: "Rina Dewi" },
      { id: "t4", type: "email", content: "Proposal teknis dikirim untuk review internal.", timestamp: "2025-05-27T16:00:00", agent: "Rina Dewi" },
    ],
    aiSummary: "Lead dengan skor tertinggi minggu ini. Mengunjungi halaman Enterprise 5x, membaca studi kasus 2 perusahaan. Budget Rp 500jt+ terindikasi dari form.",
    aiAction: "Jadwalkan demo teknis dengan tim IT mereka. Siapkan referensi klien sejenis.",
  },
  {
    id: "L004",
    name: "Dewi Kusuma",
    company: "UD Sumber Rejeki",
    phone: "0819-2233-4455",
    email: "dewi@sumberrejeki.com",
    source: "Google Ads",
    score: 34,
    status: "Cold",
    stage: "New",
    lastContact: "2025-05-28T08:00:00",
    assignedTo: "Fajar Nugroho",
    entryTime: "2025-05-28T08:00:00",
    avatar: "DK",
    product: "Akuntansi Cloud",
    city: "Medan",
    timeline: [
      { id: "t1", type: "whatsapp", content: "Lead baru masuk dari Google Ads. Belum ada respons.", timestamp: "2025-05-28T08:00:00" },
    ],
    aiSummary: "Lead baru, belum ada interaksi. Mengunjungi halaman harga sekali selama 20 detik. Skor rendah.",
    aiAction: "Kirim pesan WhatsApp pembuka dengan template edukasi produk.",
  },
  {
    id: "L005",
    name: "Reza Firmansyah",
    company: "PT Teknologi Maju",
    phone: "0822-6677-8899",
    email: "reza.f@teknologimaju.co.id",
    source: "TikTok Ads",
    score: 75,
    status: "Warm",
    stage: "Contacted",
    lastContact: "2025-05-28T09:45:00",
    assignedTo: "Doni Pratama",
    entryTime: "2025-05-27T14:00:00",
    avatar: "RF",
    product: "HRD System",
    city: "Jakarta",
    timeline: [
      { id: "t1", type: "whatsapp", content: "Lead masuk dari TikTok Ads tentang HRD System.", timestamp: "2025-05-27T14:00:00" },
      { id: "t2", type: "whatsapp", content: "Reza meminta demo video sistem absensi.", timestamp: "2025-05-28T09:00:00", agent: "Doni Pratama" },
      { id: "t3", type: "whatsapp", content: "Link demo dikirim. Reza membalas sudah melihat.", timestamp: "2025-05-28T09:45:00", agent: "Doni Pratama" },
    ],
    aiSummary: "Tertarik fitur absensi mobile. Perusahaan 80 karyawan. Sudah menonton demo video 2x.",
    aiAction: "Follow up untuk trial gratis 14 hari. Highlight fitur integrasi payroll.",
  },
  {
    id: "L006",
    name: "Putri Anggraini",
    company: "PT Sejahtera Bersama",
    phone: "0856-1234-5678",
    email: "putri.a@sejahterabersama.id",
    source: "Referral",
    score: 83,
    status: "Hot",
    stage: "Negotiation",
    lastContact: "2025-05-28T13:00:00",
    assignedTo: "Rina Dewi",
    entryTime: "2025-05-26T10:00:00",
    avatar: "PA",
    product: "ERP Manufaktur",
    city: "Semarang",
    timeline: [
      { id: "t1", type: "email", content: "Dirujuk oleh PT Maju Sentosa. Budget sudah disetujui GM.", timestamp: "2025-05-26T10:00:00" },
      { id: "t2", type: "call", content: "Intro call. Putri adalah procurement manager. Butuh onboarding Q2.", timestamp: "2025-05-26T14:00:00", agent: "Rina Dewi" },
      { id: "t3", type: "email", content: "Kontrak draft pertama dikirim.", timestamp: "2025-05-27T10:00:00", agent: "Rina Dewi" },
      { id: "t4", type: "whatsapp", content: "Putri meminta revisi poin SLA di kontrak.", timestamp: "2025-05-28T13:00:00", agent: "Rina Dewi" },
    ],
    aiSummary: "Referral berkualitas tinggi. Budget disetujui. Sedang negosiasi SLA dan terms kontrak. Kemungkinan close minggu ini.",
    aiAction: "Revisi SLA menjadi 99.5% uptime. Siapkan addendum kontrak untuk persetujuan legal.",
  },
  {
    id: "L007",
    name: "Hendra Wijaya",
    company: "CV Mandiri Jaya",
    phone: "0877-9988-1122",
    email: "hendra@mandrijaya.com",
    source: "Meta Ads",
    score: 48,
    status: "Warm",
    stage: "New",
    lastContact: "2025-05-28T07:00:00",
    assignedTo: "Fajar Nugroho",
    entryTime: "2025-05-28T07:00:00",
    avatar: "HW",
    product: "CRM Toko",
    city: "Yogyakarta",
    timeline: [
      { id: "t1", type: "whatsapp", content: "Lead masuk dari Meta Ads. Mengisi form minat.", timestamp: "2025-05-28T07:00:00" },
    ],
    aiSummary: "Toko furnitur dengan 3 cabang. Sedang mencari sistem manajemen stok terintegrasi.",
    aiAction: "Kirim template WhatsApp tentang fitur manajemen multi-cabang.",
  },
  {
    id: "L008",
    name: "Indah Permata",
    company: "PT Prima Solusi",
    phone: "0811-5544-3322",
    email: "indah.p@primasolusi.co.id",
    source: "Organic",
    score: 95,
    status: "Qualified",
    stage: "Closed",
    lastContact: "2025-05-25T15:00:00",
    assignedTo: "Rina Dewi",
    entryTime: "2025-05-20T09:00:00",
    avatar: "IP",
    product: "ERP Enterprise",
    city: "Jakarta",
    timeline: [
      { id: "t1", type: "email", content: "Lead organik dari konten blog. Mengunduh whitepaper ERP.", timestamp: "2025-05-20T09:00:00" },
      { id: "t2", type: "call", content: "Discovery call. Kebutuhan sangat spesifik dan anggaran besar.", timestamp: "2025-05-21T11:00:00", agent: "Rina Dewi" },
      { id: "t3", type: "call", content: "Demo teknis dengan tim IT 2 jam.", timestamp: "2025-05-22T13:00:00", agent: "Rina Dewi" },
      { id: "t4", type: "email", content: "Kontrak final ditandatangani. Deal closed!", timestamp: "2025-05-25T15:00:00", agent: "Rina Dewi" },
      { id: "t5", type: "status_change", content: "Status berubah ke Closed Won.", timestamp: "2025-05-25T15:05:00", agent: "Sistem" },
    ],
    aiSummary: "Deal terbesar bulan ini. Nilai kontrak Rp 1.2M, durasi 3 tahun. Onboarding dijadwalkan 10 Juni.",
    aiAction: "Koordinasi dengan tim implementasi untuk kickoff meeting.",
  },
  {
    id: "L009",
    name: "Yoga Pramana",
    company: "CV Digital Kreatif",
    phone: "0813-7777-6666",
    email: "yoga@digitalkreatif.id",
    source: "TikTok Ads",
    score: 29,
    status: "Cold",
    stage: "New",
    lastContact: "2025-05-28T06:00:00",
    assignedTo: "Fajar Nugroho",
    entryTime: "2025-05-28T06:00:00",
    avatar: "YP",
    product: "Akuntansi Cloud",
    city: "Denpasar",
    timeline: [
      { id: "t1", type: "whatsapp", content: "Lead masuk dari TikTok Ads. Belum ada respons.", timestamp: "2025-05-28T06:00:00" },
    ],
    aiSummary: "Startup baru, kemungkinan budget terbatas. Kunjungan singkat di halaman Starter.",
    aiAction: "Kirim template edukasi untuk startup. Tawarkan free trial.",
  },
  {
    id: "L010",
    name: "Maya Susanti",
    company: "PT Abadi Makmur",
    phone: "0812-1111-2222",
    email: "maya.s@abadimakmur.co.id",
    source: "Google Ads",
    score: 71,
    status: "Warm",
    stage: "Qualified",
    lastContact: "2025-05-28T12:00:00",
    assignedTo: "Doni Pratama",
    entryTime: "2025-05-27T11:00:00",
    avatar: "MS",
    product: "HRD System",
    city: "Surabaya",
    timeline: [
      { id: "t1", type: "whatsapp", content: "Lead masuk, tertarik HRD System untuk 150 karyawan.", timestamp: "2025-05-27T11:00:00" },
      { id: "t2", type: "call", content: "Qualification call 20 menit. Budget ada, timeline fleksibel.", timestamp: "2025-05-28T10:00:00", agent: "Doni Pratama" },
      { id: "t3", type: "email", content: "Proposal standar dikirim.", timestamp: "2025-05-28T12:00:00", agent: "Doni Pratama" },
    ],
    aiSummary: "Perusahaan distribusi dengan 150 karyawan. Sudah menggunakan Excel, ingin migrasi ke sistem terintegrasi.",
    aiAction: "Jadwalkan demo fitur payroll dan rekrutmen. Siapkan kalkulasi ROI.",
  },
  {
    id: "L011",
    name: "Bagas Kurniawan",
    company: "UD Barokah Jaya",
    phone: "0819-3344-5566",
    email: "bagas@barokahjaya.com",
    source: "Meta Ads",
    score: 55,
    status: "Warm",
    stage: "Contacted",
    lastContact: "2025-05-28T14:30:00",
    assignedTo: "Fajar Nugroho",
    entryTime: "2025-05-28T10:00:00",
    avatar: "BK",
    product: "CRM Toko",
    city: "Malang",
    timeline: [
      { id: "t1", type: "whatsapp", content: "Lead masuk dari Meta Ads.", timestamp: "2025-05-28T10:00:00" },
      { id: "t2", type: "whatsapp", content: "Bagas bertanya tentang integrasi dengan marketplace (Tokopedia, Shopee).", timestamp: "2025-05-28T14:30:00", agent: "Fajar Nugroho" },
    ],
    aiSummary: "Penjual online multi-platform. Kunci: integrasi marketplace. Bisa jadi referral ke teman penjual.",
    aiAction: "Kirim demo fitur integrasi marketplace. Tanyakan jumlah SKU dan order harian.",
  },
  {
    id: "L012",
    name: "Citra Handayani",
    company: "PT Gemilang Tekno",
    phone: "0821-7766-5544",
    email: "citra.h@gemilangtekno.id",
    source: "Referral",
    score: 78,
    status: "Hot",
    stage: "Negotiation",
    lastContact: "2025-05-28T15:00:00",
    assignedTo: "Doni Pratama",
    entryTime: "2025-05-27T08:00:00",
    avatar: "CH",
    product: "ERP Manufaktur",
    city: "Bekasi",
    timeline: [
      { id: "t1", type: "email", content: "Dirujuk dari mitra bisnis. Tertarik modul produksi.", timestamp: "2025-05-27T08:00:00" },
      { id: "t2", type: "call", content: "Presentasi online 1 jam. Tim teknis ikut.", timestamp: "2025-05-27T15:00:00", agent: "Doni Pratama" },
      { id: "t3", type: "email", content: "Sedang negosiasi harga untuk 3 modul tambahan.", timestamp: "2025-05-28T15:00:00", agent: "Doni Pratama" },
    ],
    aiSummary: "Referral dari mitra. Menginginkan modul produksi + inventory + procurement bundle. Negosiasi harga aktif.",
    aiAction: "Tawarkan diskon bundle 15%. Jangan turun di bawah HPP + 30%.",
  },
]

export const ACTIVITY_FEED = [
  { id: "a1", lead: "Budi Santoso", action: "membuka pesan WhatsApp", time: "2 menit lalu", type: "whatsapp", icon: "💬" },
  { id: "a2", lead: "Sari Rahayu", action: "membalas follow-up email", time: "5 menit lalu", type: "email", icon: "📧" },
  { id: "a3", lead: "Ahmad Fadhil", action: "mengunjungi halaman pricing", time: "8 menit lalu", type: "pageview", icon: "👁" },
  { id: "a4", lead: "Putri Anggraini", action: "mengirim revisi kontrak", time: "12 menit lalu", type: "document", icon: "📄" },
  { id: "a5", lead: "Reza Firmansyah", action: "menonton demo video ke-2", time: "15 menit lalu", type: "video", icon: "▶" },
  { id: "a6", lead: "Citra Handayani", action: "membuka proposal harga", time: "20 menit lalu", type: "document", icon: "📄" },
  { id: "a7", lead: "Maya Susanti", action: "mengklik link kalkulasi ROI", time: "25 menit lalu", type: "click", icon: "🔗" },
  { id: "a8", lead: "Hendra Wijaya", action: "pertama kali membuka WhatsApp", time: "32 menit lalu", type: "whatsapp", icon: "💬" },
  { id: "a9", lead: "Bagas Kurniawan", action: "membalas pertanyaan fitur", time: "40 menit lalu", type: "whatsapp", icon: "💬" },
  { id: "a10", lead: "Ahmad Fadhil", action: "dipindah ke tahap Qualified", time: "1 jam lalu", type: "status", icon: "⬆" },
]

export const STAT_CARDS = [
  {
    label: "Total Leads Hari Ini",
    value: 147,
    change: 12.5,
    trend: "up" as const,
    suffix: "leads",
  },
  {
    label: "Response Rate",
    value: 68.4,
    change: 3.2,
    trend: "up" as const,
    suffix: "%",
  },
  {
    label: "Qualified Leads",
    value: 34,
    change: -5.8,
    trend: "down" as const,
    suffix: "leads",
  },
  {
    label: "Conversion Rate",
    value: 8.7,
    change: 1.4,
    trend: "up" as const,
    suffix: "%",
  },
]

export const SALES_AGENTS = ["Rina Dewi", "Doni Pratama", "Fajar Nugroho", "Anisa Putri", "Bimo Saputra"]

export const KANBAN_STAGES: KanbanStage[] = ["New", "Contacted", "Qualified", "Negotiation", "Closed"]
