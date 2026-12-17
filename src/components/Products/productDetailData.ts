export type ProductDetail = {
  slug: string;
  anchorId: string;
  menuTitle: string;
  title: string;
  badge: string;
  icon: string;
  iconDark?: string;
  shortDescription: string;
  highlights: string[];
  tagline: string;
  overview: string;
  featuresTitle: string;
  features: string[];
  benefits: string[];
  useCases: string[];
  ctaLabel: string;
  ctaHref: string;
  closingNote: string;
};

const productDetailData: ProductDetail[] = [
  {
    slug: "kelola-semua-mudah",
    anchorId: "erp",
    menuTitle: "Kelola Semua Mudah",
    title: "ERP (Kelola Semua Mudah)",
    badge: "Enterprise Resource Planning",
    icon: "/images/logo/ksm.png",
    shortDescription:
      "Sistem ERP terintegrasi untuk membantu bisnis mengelola keuangan, SDM, stok & gudang, pembelian, penjualan, pengiriman, hingga laporan operasional secara real-time dalam satu platform.",
    highlights: [
      "Manajemen inventori, stok, dan mutasi antar gudang terpusat",
      "Transaksi pembelian, penjualan, invoice, dan penagihan klien",
      "Multi-role user access (Admin, Gudang, Finance, Sales, Driver)",
      "Dashboard analitik dan notifikasi operasional real-time",
    ],
    tagline:
      "Sistem ERP terpadu berbasis cloud untuk mengelola penjualan, gudang, pembelian, keuangan, dan pengiriman secara real-time.",
    overview:
      "Kelola Semua Mudah (KSM) adalah platform Enterprise Resource Planning (ERP) yang dirancang untuk membantu perusahaan—khususnya distributor, retail, dan bisnis operasional—mencatat, mengontrol, dan memantau seluruh alur kerja bisnis secara terpusat. Data antar divisi terhubung otomatis sehingga mengurangi kesalahan input manual dan mempercepat pengambilan keputusan.",
    featuresTitle: "Fitur Utama Kelola Semua Mudah (ERP)",
    features: [
      "Manajemen Produk, Kategori, Satuan, Harga Beli, dan Harga Jual secara terstruktur",
      "Kontrol Stok & Multi-Gudang: pencatatan stok masuk, keluar, mutasi gudang, dan riwayat pergerakan barang",
      "Transaksi Pembelian (Purchase Order), penerimaan barang, serta pencatatan hutang supplier",
      "Transaksi Penjualan (Sales Order), pembuatan invoice otomatis, retur, refund, dan penagihan piutang",
      "Pengaturan hak akses multi-role (Admin, Gudang, Finance, Purchasing, Sales, dan Driver)",
      "Dashboard ringkasan bisnis, laporan keuangan operasional, serta notifikasi stok menipis & pengiriman",
    ],
    benefits: [
      "Operasional antar divisi terhubung dalam satu sistem real-time",
      "Minimalkan selisih stok dan keterlambatan penagihan klien",
      "Akses berbasis cloud dari mana saja dengan backup data berkala",
      "Laporan penjualan, pembelian, dan arus kas siap pakai kapan saja",
    ],
    useCases: [
      "Perusahaan Distributor & Grosir",
      "Retail Multi-Cabang",
      "Manajemen Gudang & Logistik",
      "Bisnis Trading & Supply Chain",
    ],
    ctaLabel: "Kunjungi Kelola Semua Mudah",
    ctaHref: "https://kelolasemuamudah.com",
    closingNote:
      "Optimalkan efisiensi operasional perusahaan Anda dengan sistem ERP yang rapi, transparan, dan mudah digunakan oleh seluruh tim.",
  },
  {
    slug: "mafiincloudhost",
    anchorId: "mafiincloudhost",
    menuTitle: "MafiinCloudHost",
    title: "MafiinCloudHost",
    badge: "Cloud Infrastructure & VPS",
    icon: "/images/logo/mafiincloudhost.png",
    iconDark: "/images/logo/mafiincloudhost-dark.png",
    shortDescription:
      "Layanan penyedia Virtual Private Server (VPS) dan infrastruktur cloud berperforma tinggi untuk website, aplikasi bisnis, maupun sistem ERP dengan standar keandalan dan keamanan optimal.",
    highlights: [
      "Penyimpanan NVMe SSD berkecepatan tinggi dengan resource dedicated",
      "Uptime terjamin dan skalabilitas resource fleksibel sesuai kebutuhan",
      "Perlindungan keamanan jaringan berlapis dan backup berkala",
      "Dukungan teknis 24/7 dari tim infrastructure Mafiin Cloud",
    ],
    tagline:
      "Penyedia Virtual Private Server (VPS) NVMe SSD berperforma tinggi dengan uptime terjamin, resource dedicated, dan support 24/7.",
    overview:
      "MafiinCloudHost adalah layanan infrastruktur cloud dan Virtual Private Server (VPS) dari Mafiin Cloud yang dirancang untuk mendukung kebutuhan hosting website, aplikasi web, API backend, hingga deployment sistem ERP perusahaan. Dengan resource dedicated dan penyimpanan NVMe SSD, aplikasi Anda berjalan lebih cepat, stabil, dan aman.",
    featuresTitle: "Keunggulan & Fitur MafiinCloudHost",
    features: [
      "Penyimpanan NVMe SSD berkecepatan baca/tulis tinggi untuk respons aplikasi optimal",
      "Resource CPU, RAM, dan bandwidth dedicated tanpa gangguan antar pengguna",
      "Skalabilitas fleksibel—upgrade kapasitas server dengan mudah seiring pertumbuhan traffic",
      "Perlindungan keamanan jaringan berlapis, firewall, serta opsi backup data berkala",
      "Mendukung berbagai sistem operasi Linux dan stack deployment modern (Docker, Node.js, Laravel, dll.)",
      "Dukungan teknis 24/7 langsung dari tim infrastructure Mafiin Cloud",
    ],
    benefits: [
      "Performa website & aplikasi konsisten dengan latensi rendah",
      "Uptime tinggi untuk menjaga kelangsungan layanan bisnis",
      "Konfigurasi server fleksibel sesuai kebutuhan developer maupun enterprise",
      "Pendampingan teknis dan monitoring infrastruktur secara profesional",
    ],
    useCases: [
      "Hosting Website & E-Commerce",
      "Server Sistem ERP & Aplikasi Internal",
      "Backend API & Microservices",
      "Environment Staging & Production",
    ],
    ctaLabel: "Kunjungi MafiinCloudHost",
    ctaHref: "https://host.mafiincloud.com",
    closingNote:
      "Dapatkan performa server cloud yang cepat, stabil, dan aman untuk menopang seluruh aplikasi digital bisnis Anda.",
  },
  {
    slug: "progress-cloud",
    anchorId: "progress-cloud",
    menuTitle: "Progress Cloud",
    title: "Progress Cloud",
    badge: "Employee Task & Progress Management",
    icon: "/images/logo/progress-cloud.png",
    shortDescription:
      "Platform manajemen tugas dan monitoring progres kerja karyawan secara terpusat. Membantu tim dan manajemen melacak target, deadline, beban kerja, serta produktivitas harian secara real-time.",
    highlights: [
      "Pembagian tugas (task assignment), prioritas, dan deadline yang terstruktur",
      "Tracking status progres pekerjaan karyawan secara real-time",
      "Monitoring beban kerja tim, catatan aktivitas, dan riwayat penyelesaian tugas",
      "Dashboard evaluasi produktivitas & laporan kinerja harian/mingguan",
    ],
    tagline:
      "Platform manajemen tugas dan pemantauan progres kerja karyawan berbasis cloud untuk meningkatkan akuntabilitas dan produktivitas tim.",
    overview:
      "Progress Cloud adalah aplikasi manajemen task karyawan berbasis cloud yang dikembangkan untuk membantu perusahaan memantau alur pekerjaan tim secara transparan dan terukur. Mulai dari pemberian tugas oleh atasan, pembaruan progres oleh karyawan, pencatatan kendala, hingga rekapitulasi pencapaian target—semuanya tercatat rapi dalam satu dashboard real-time.",
    featuresTitle: "Fitur Utama Progress Cloud",
    features: [
      "Manajemen Task & Sub-Task: buat, delegasikan, dan kelompokkan tugas berdasarkan proyek, divisi, atau tingkat prioritas",
      "Tracking Progres Real-Time: pantau status pekerjaan (To Do, In Progress, Review, Done) lengkap dengan persentase capaian",
      "Penjadwalan Deadline & Pengingat: atur tenggat waktu setiap tugas dan minimalkan keterlambatan pekerjaan tim",
      "Update Aktivitas & Lampiran Kerja: karyawan dapat melaporkan progres harian, catatan kendala, maupun bukti hasil kerja",
      "Monitoring Beban Kerja & Produktivitas: lihat distribusi tugas per karyawan agar pembagian kerja lebih seimbang",
      "Dashboard Evaluasi & Laporan Kinerja: rekapitulasi penyelesaian tugas harian, mingguan, dan bulanan untuk penilaian KPI",
    ],
    benefits: [
      "Transparansi penuh atas progres pekerjaan setiap karyawan dan divisi",
      "Meningkatkan akuntabilitas, kedisiplinan deadline, dan kolaborasi tim",
      "Memudahkan manajer maupun HR dalam mengevaluasi produktivitas berbasis data nyata",
      "Akses berbasis cloud yang praktis untuk tim kantor, hybrid, maupun remote",
    ],
    useCases: [
      "Tim Operasional & Administrasi",
      "Divisi IT, Produk & Software Development",
      "Perusahaan Hybrid & Remote Working",
      "Supervisor, Manager & Evaluasi KPI HR",
    ],
    ctaLabel: "Kunjungi Progress Cloud",
    ctaHref: "https://progress-cloud.kelolasemuamudah.com",
    closingNote:
      "Tingkatkan produktivitas dan keteraturan kerja tim Anda dengan pemantauan tugas karyawan yang jelas, cepat, dan terukur melalui Progress Cloud.",
  },
];

export default productDetailData;
