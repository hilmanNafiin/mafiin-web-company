export type ServiceDetail = {
  slug: string;
  tagline: string;
  overview: string;
  highlightsTitle: string;
  highlights: string[];
  deliverables: string[];
  useCases: string[];
  closingNote: string;
};

const serviceDetailData: ServiceDetail[] = [
  {
    slug: "it-support",
    tagline:
      "Dukungan teknis IT profesional untuk menjaga kelancaran infrastruktur dan operasional bisnis Anda 24/7.",
    overview:
      "Layanan IT Support Mafiin Cloud dirancang untuk memastikan seluruh sistem perangkat keras, jaringan, maupun perangkat lunak perusahaan Anda beroperasi secara optimal tanpa gangguan berkepanjangan. Tim teknisi berpengalaman kami menangani troubleshooting harian, pemeliharaan preventif, hingga manajemen sistem secara proaktif.",
    highlightsTitle: "Cakupan Layanan IT Support",
    highlights: [
      "Helpdesk & Troubleshooting 24/7 untuk kendala software, hardware, dan jaringan",
      "Pemeliharaan berkala (preventive maintenance) server, workstation, dan perangkat kantor",
      "Konfigurasi jaringan lokal (LAN/Wi-Fi), VPN, serta manajemen akses pengguna",
      "Backup data rutin dan pemulihan sistem (disaster recovery) saat terjadi insiden",
      "Monitoring kesehatan sistem dan audit performa perangkat secara berkala",
    ],
    deliverables: [
      "Laporan pemeliharaan & kesehatan sistem berkala",
      "Dokumentasi topologi jaringan & inventaris perangkat IT",
      "SOP penanganan insiden serta panduan backup & recovery",
      "Dukungan teknis cepat (remote maupun on-site sesuai kebutuhan)",
    ],
    useCases: [
      "Perusahaan tanpa tim IT internal",
      "Kantor multi-cabang & hybrid working",
      "Sistem operasional 24 jam",
      "Upgrade & migrasi infrastruktur kantor",
    ],
    closingNote:
      "Pastikan operasional tim Anda tetap produktif tanpa terhambat masalah teknis. Konsultasikan kebutuhan IT Support perusahaan Anda bersama Mafiin Cloud.",
  },
  {
    slug: "build-apk",
    tagline:
      "Pembuatan dan pengemasan aplikasi Android (APK/AAB) siap rilis dengan performa tinggi dan keamanan terjaga.",
    overview:
      "Kami membantu mengubah kebutuhan bisnis maupun sistem web Anda menjadi aplikasi mobile Android (APK & AAB) yang stabil, responsif, dan siap digunakan oleh pelanggan maupun tim internal. Setiap aplikasi dioptimalkan untuk kompatibilitas beragam perangkat Android dan standar keamanan modern.",
    highlightsTitle: "Fitur & Layanan Build Apk",
    highlights: [
      "Pengembangan aplikasi Android native maupun hybrid sesuai kebutuhan bisnis",
      "Konversi dan optimasi sistem berbasis web menjadi aplikasi Android siap pakai",
      "Integrasi API backend, notifikasi push, kamera, lokasi GPS, dan payment gateway",
      "Pengemasan APK & Android App Bundle (AAB) lengkap dengan signing key resmi",
      "Pendampingan pengujian perangkat dan persiapan publikasi ke Google Play Store",
    ],
    deliverables: [
      "File APK siap instal & Android App Bundle (AAB) siap rilis",
      "Keystore & konfigurasi signing resmi aplikasi",
      "Source code terstruktur beserta dokumentasi build",
      "Panduan instalasi, pengujian, dan pembaruan versi",
    ],
    useCases: [
      "Aplikasi kasir & operasional lapangan",
      "Aplikasi e-commerce & katalog produk",
      "Portal pelanggan & member loyalty",
      "Aplikasi internal perusahaan",
    ],
    closingNote:
      "Punya ide aplikasi Android atau ingin mengemas layanan bisnis Anda ke dalam APK? Tim Mafiin Cloud siap mewujudkannya dari tahap perancangan hingga rilis.",
  },
  {
    slug: "website-development",
    tagline:
      "Pengembangan website profesional yang responsif, cepat, SEO-friendly, dan disesuaikan dengan karakter brand Anda.",
    overview:
      "Website merupakan wajah digital utama bisnis Anda. Mafiin Cloud membangun berbagai jenis website custom mulai dari company profile, landing page, portal informasi, hingga sistem web kompleks dengan arsitektur modern, waktu muat cepat, serta tampilan optimal di desktop maupun mobile.",
    highlightsTitle: "Keunggulan Website Development",
    highlights: [
      "Desain UI/UX modern dan responsif di berbagai ukuran layar (desktop, tablet, mobile)",
      "Struktur kode bersih dan optimasi SEO teknis untuk visibilitas mesin pencari",
      "Performa cepat dengan optimasi aset, caching, dan arsitektur web modern",
      "Sistem manajemen konten (CMS) atau dashboard admin yang mudah dikelola",
      "Keamanan HTTPS/SSL, validasi input, dan perlindungan standar aplikasi web",
    ],
    deliverables: [
      "Website live siap pakai dengan desain responsif & SSL aktif",
      "Akses dashboard CMS/Admin beserta panduan pengelolaan konten",
      "Optimasi SEO dasar (meta tag, sitemap, dan struktur heading)",
      "Source code penuh & garansi dukungan teknis pasca-peluncuran",
    ],
    useCases: [
      "Website Company Profile",
      "Landing Page Kampanye & Produk",
      "Toko Online & Katalog Digital",
      "Portal Berita & Sistem Informasi",
    ],
    closingNote:
      "Tingkatkan kredibilitas dan jangkauan digital bisnis Anda melalui website profesional yang dibangun khusus sesuai target audiens Anda.",
  },
  {
    slug: "graphic-design",
    tagline:
      "Solusi desain grafis kreatif untuk memperkuat identitas visual, branding, dan komunikasi bisnis Anda.",
    overview:
      "Identitas visual yang kuat membantu bisnis lebih mudah dikenali dan dipercaya oleh pelanggan. Tim desainer Mafiin Cloud menggabungkan estetika modern dengan strategi komunikasi merek untuk menghasilkan materi visual yang konsisten di media digital maupun cetak.",
    highlightsTitle: "Layanan Graphic Design Kami",
    highlights: [
      "Perancangan logo, brand guideline, palet warna, dan tipografi perusahaan",
      "Desain konten media sosial (feed, story, banner promosi, dan kampanye digital)",
      "Pembuatan materi pemasaran cetak seperti brosur, company profile PDF, kartu nama, dan kemasan",
      "Desain UI/aset visual pendukung untuk website, aplikasi, maupun presentasi bisnis",
      "Revisi terarah dan pengiriman file master siap cetak maupun siap publikasi digital",
    ],
    deliverables: [
      "File master editable (Figma, AI, PSD, atau format vektor terkait)",
      "Aset siap pakai beresolusi tinggi (PNG, SVG, JPG, PDF siap cetak)",
      "Panduan identitas visual (logo usage, kode warna, dan tipografi)",
      "Variasi ukuran desain untuk berbagai kanal media sosial",
    ],
    useCases: [
      "Rebranding & pembuatan identitas merek baru",
      "Konten pemasaran media sosial rutin",
      "Materi promosi event & peluncuran produk",
      "Desain kemasan & media cetak",
    ],
    closingNote:
      "Sampaikan pesan brand Anda secara visual dengan desain yang elegan, komunikatif, dan berkarakter bersama tim kreatif Mafiin Cloud.",
  },
  {
    slug: "artificial-intelligence",
    tagline:
      "Implementasi solusi kecerdasan buatan (AI) kustom untuk otomatisasi proses dan analitik bisnis berbasis data.",
    overview:
      "Kami membantu perusahaan memanfaatkan teknologi Artificial Intelligence secara praktis untuk meningkatkan efisiensi operasional dan kualitas layanan pelanggan. Mulai dari chatbot cerdas berbasis NLP, pemrosesan dokumen otomatis, computer vision, hingga analitik prediktif berbasis machine learning.",
    highlightsTitle: "Solusi Artificial Intelligence (AI)",
    highlights: [
      "Pengembangan chatbot & asisten virtual berbasis Natural Language Processing (NLP)",
      "Otomatisasi ekstraksi data dokumen (OCR & pemrosesan dokumen cerdas)",
      "Model Machine Learning untuk prediksi penjualan, stok, dan perilaku pelanggan",
      "Integrasi Computer Vision untuk deteksi objek, verifikasi visual, atau pemantauan kualitas",
      "Integrasi API AI ke sistem ERP, CRM, WhatsApp, maupun website perusahaan",
    ],
    deliverables: [
      "Model / pipeline AI terlatih beserta endpoint API siap integrasi",
      "Dashboard monitoring atau antarmuka interaksi AI (chatbot/analitik)",
      "Dokumentasi arsitektur data, prompt/model, dan panduan penggunaan",
      "Evaluasi akurasi serta penyetelan performa model pasca-implementasi",
    ],
    useCases: [
      "Customer service otomatis 24/7",
      "Analisis tren & forecasting bisnis",
      "Otomatisasi input dokumen operasional",
      "Rekomendasi produk personalisasi",
    ],
    closingNote:
      "Ubah data bisnis Anda menjadi keputusan strategis dan otomatisasi cerdas dengan solusi AI yang dirancang sesuai kebutuhan nyata perusahaan.",
  },
  {
    slug: "web3-development",
    tagline:
      "Pengembangan aplikasi terdesentralisasi (dApps), smart contract, dan integrasi blockchain yang aman.",
    overview:
      "Mafiin Cloud mendukung bisnis dan proyek inovatif memasuki ekosistem Web3 dengan arsitektur blockchain yang andal. Kami menangani pengembangan smart contract, integrasi wallet Web3, pembuatan platform dApps, hingga sistem verifikasi digital berbasis blockchain.",
    highlightsTitle: "Cakupan Web3 Development",
    highlights: [
      "Perancangan dan pengembangan Smart Contract (Solidity / EVM-compatible networks)",
      "Pembangunan aplikasi terdesentralisasi (dApps) dengan antarmuka web modern",
      "Integrasi crypto wallet, otentikasi Web3, dan interaksi transaksi on-chain",
      "Pengembangan marketplace NFT, sistem tokenisasi, maupun utilitas berbasis token",
      "Pengujian kontrak pintar di testnet serta praktik keamanan standar sebelum deployment",
    ],
    deliverables: [
      "Smart contract terverifikasi beserta script deployment & testing",
      "Aplikasi web dApp lengkap dengan integrasi wallet Web3",
      "Dokumentasi ABI, alamat kontrak, dan alur transaksi on-chain",
      "Laporan hasil pengujian pada jaringan testnet",
    ],
    useCases: [
      "Platform dApps & layanan Web3",
      "Tokenisasi aset & program loyalitas",
      "Marketplace NFT & koleksi digital",
      "Sistem pencatatan & verifikasi transparan",
    ],
    closingNote:
      "Diskusikan konsep proyek Web3 atau integrasi blockchain Anda dengan tim engineer kami untuk membangun solusi yang aman dan scalable.",
  },
  {
    slug: "cyber-security",
    tagline:
      "Perlindungan menyeluruh aset digital melalui security audit, penetration testing, dan penguatan sistem.",
    overview:
      "Ancaman siber dapat mengganggu kelangsungan operasional dan merusak reputasi bisnis. Layanan Cyber Security Mafiin Cloud berfokus pada identifikasi celah keamanan secara dini, pengujian penetrasi sistem, serta penerapan kontrol perlindungan untuk menjaga kerahasiaan, integritas, dan ketersediaan data Anda.",
    highlightsTitle: "Layanan Cyber Security Kami",
    highlights: [
      "Vulnerability Assessment & Penetration Testing (VAPT) pada aplikasi web, API, dan server",
      "Security audit konfigurasi infrastruktur cloud, database, dan kontrol akses jaringan",
      "Hardening server, konfigurasi firewall, WAF, serta sistem deteksi ancaman (IDS/IPS)",
      "Rekomendasi perbaikan teknis (remediation report) yang jelas bagi tim developer",
      "Pendampingan pengamanan data pengguna dan penerapan praktik keamanan berkelanjutan",
    ],
    deliverables: [
      "Laporan Executive Summary & temuan kerentanan lengkap (severity-ranked)",
      "Panduan teknis perbaikan (remediation steps) per celah keamanan",
      "Konfigurasi firewall, SSL/TLS, dan hardening server produksi",
      "Verifikasi ulang (re-testing) setelah perbaikan diterapkan",
    ],
    useCases: [
      "Audit keamanan sebelum peluncuran aplikasi",
      "Pengamanan server produksi & database",
      "Mitigasi risiko kebocoran data",
      "Evaluasi keamanan sistem bisnis berkala",
    ],
    closingNote:
      "Lindungi sistem dan data perusahaan sebelum celah keamanan dimanfaatkan pihak tidak bertanggung jawab. Jadwalkan asesmen keamanan bersama tim kami.",
  },
  {
    slug: "internet-of-things",
    tagline:
      "Integrasi perangkat fisik, sensor, dan cloud untuk monitoring serta kontrol otomatis secara real-time.",
    overview:
      "Kami mengembangkan solusi Internet of Things (IoT) end-to-end yang menghubungkan perangkat keras di lapangan dengan platform cloud dan dashboard monitoring. Cocok untuk kebutuhan pemantauan suhu, otomasi industri, smart agriculture, hingga manajemen energi dan smart building.",
    highlightsTitle: "Cakupan Layanan IoT",
    highlights: [
      "Perancangan arsitektur sistem IoT dari perangkat sensor hingga dashboard cloud",
      "Pengembangan firmware mikrokontroler dan komunikasi data (MQTT, HTTP, WebSocket)",
      "Pembangunan platform monitoring real-time dengan grafik historis dan notifikasi anomali",
      "Kontrol perangkat jarak jauh (remote actuation) melalui aplikasi web maupun mobile",
      "Integrasi data sensor ke sistem backend, database, atau ERP perusahaan",
    ],
    deliverables: [
      "Skema rangkaian perangkat & firmware mikrokontroler siap operasi",
      "Dashboard web/mobile monitoring sensor & kontrol perangkat real-time",
      "API & broker komunikasi data IoT yang aman dan stabil",
      "Dokumentasi pemasangan perangkat lapangan dan pemeliharaan",
    ],
    useCases: [
      "Smart Agriculture & pemantauan lahan",
      "Monitoring suhu gudang & cold storage",
      "Otomasi industri & pemantauan mesin",
      "Smart Home & manajemen energi gedung",
    ],
    closingNote:
      "Wujudkan efisiensi operasional berbasis sensor dan kendali real-time dengan solusi IoT yang dirancang khusus untuk kebutuhan lapangan Anda.",
  },
];

export default serviceDetailData;
