/* ==========================================================================
   ARTICLES.JS · daftar & isi artikel (dipakai artikel.html dan artikel-baca.html)
   Tambah artikel baru di paling atas: artikel teratas tampil sebagai artikel utama.
   Isi artikel (body) berupa blok:
     { p: "paragraf" }  { h: "subjudul" }  { ul: ["poin", ...] }  { ol: ["langkah", ...] }
   cta: ajakan di akhir artikel { text, label, href }
   ========================================================================== */
const ARTICLES = [
  {
    id: "strategi-produktivitas-tim",
    cat: "Training",
    date: "12 Agu 2026",
    img: "assets/img/photos/group-discussion.jpg",
    title: "5 Strategi Meningkatkan Produktivitas Tim Melalui Pelatihan",
    desc: "Bagaimana program pelatihan yang tepat dapat mendorong performa karyawan secara signifikan.",
    body: [
      { p: "Pelatihan bukan sekadar agenda tahunan. Jika dirancang dengan tepat, pelatihan bisa menjadi cara paling efektif untuk meningkatkan produktivitas tim. Berikut lima strategi agar investasi pelatihan sungguh berdampak pada kinerja." },
      { h: "1. Mulai dari analisis kebutuhan" },
      { p: "Identifikasi kompetensi yang paling dibutuhkan tim saat ini melalui Training Need Analysis. Pelatihan yang menjawab masalah nyata akan lebih mudah diterapkan dibanding materi yang terlalu umum." },
      { h: "2. Kaitkan materi dengan pekerjaan harian" },
      { p: "Gunakan contoh kasus, data, dan situasi yang dekat dengan pekerjaan peserta. Semakin relevan materinya, semakin cepat peserta mempraktikkannya setelah kelas selesai." },
      { h: "3. Pilih metode yang interaktif" },
      { p: "Studi kasus, role play, simulasi, dan diskusi kelompok membuat peserta aktif berpikir, bukan hanya mendengarkan. Metode seperti ini terbukti membantu peserta mengingat materi lebih lama." },
      { h: "4. Libatkan atasan langsung" },
      { p: "Atasan berperan penting memastikan hasil pelatihan dipakai di lapangan. Ajak atasan menetapkan target sebelum pelatihan dan memberi ruang bagi tim untuk menerapkan keterampilan baru." },
      { h: "5. Ukur hasilnya" },
      { p: "Tetapkan indikator sederhana sebelum dan sesudah pelatihan, misalnya waktu penyelesaian tugas, kualitas layanan, atau pencapaian target. Data ini membantu perusahaan menilai efektivitas pelatihan dan merencanakan program berikutnya." },
      { p: "Dengan perencanaan yang tepat, pelatihan menjadi investasi yang kembali dalam bentuk tim yang lebih kompeten dan produktif." },
    ],
    cta: { text: "Butuh program pelatihan yang dirancang sesuai kebutuhan tim Anda?", label: "Lihat Corporate Training", href: "corporate-training.html" },
  },
  {
    id: "sertifikasi-bnsp-karier",
    cat: "Sertifikasi",
    date: "03 Agu 2026",
    img: "assets/img/photos/trainer-kelas.jpg",
    title: "Pentingnya Sertifikasi BNSP bagi Karier Profesional Anda",
    desc: "Kenali manfaat sertifikasi kompetensi resmi dan cara mendapatkannya.",
    body: [
      { p: "Di dunia kerja yang semakin kompetitif, pengalaman saja sering kali belum cukup. Perusahaan juga membutuhkan bukti bahwa seseorang memang kompeten di bidangnya. Di sinilah sertifikasi kompetensi BNSP berperan." },
      { h: "Apa itu sertifikasi BNSP?" },
      { p: "BNSP (Badan Nasional Sertifikasi Profesi) adalah lembaga independen yang menyelenggarakan sertifikasi kompetensi kerja di Indonesia. Sertifikat yang diterbitkan menjadi pengakuan resmi atas kompetensi seseorang sesuai standar yang berlaku secara nasional." },
      { h: "Manfaat bagi profesional" },
      { ul: [
        "Bukti kompetensi yang diakui secara nasional.",
        "Meningkatkan daya saing saat melamar kerja atau promosi.",
        "Membantu perusahaan memenuhi standar kompetensi di industri yang diatur ketat, seperti perbankan dan keuangan.",
        "Mendorong pengembangan diri secara terarah.",
      ] },
      { h: "Bagaimana cara mendapatkannya?" },
      { ol: [
        "Pilih skema sertifikasi yang sesuai dengan bidang pekerjaan Anda.",
        "Ikuti pelatihan atau persiapan sesuai standar kompetensi skema tersebut.",
        "Jalani uji kompetensi oleh asesor di Lembaga Sertifikasi Profesi (LSP) berlisensi BNSP.",
        "Sertifikat diterbitkan jika Anda dinyatakan kompeten.",
      ] },
      { p: "Persiapan yang matang adalah kunci lulus uji kompetensi. Pelatihan yang dibimbing trainer berpengalaman akan membantu Anda memahami standar penilaian dan berlatih dengan kasus nyata." },
    ],
    cta: { text: "Ingin menyiapkan tim Anda menghadapi uji kompetensi?", label: "Konsultasi dengan MBV", href: "kontak.html#form" },
  },
  {
    id: "panduan-pelatihan-prakerja",
    cat: "Prakerja",
    date: "20 Jul 2026",
    img: "assets/img/photos/digital-learning.jpg",
    title: "Panduan Lengkap Mengikuti Pelatihan Kartu Prakerja",
    desc: "Langkah demi langkah memilih dan mengikuti pelatihan Prakerja yang sesuai kebutuhan Anda.",
    body: [
      { p: "Program Kartu Prakerja membuka kesempatan bagi masyarakat untuk meningkatkan keterampilan kerja melalui berbagai pelatihan. Agar manfaatnya maksimal, berikut panduan singkat mengikutinya." },
      { h: "Langkah mengikuti program" },
      { ol: [
        "Daftar dan buat akun di situs resmi prakerja.go.id.",
        "Ikuti proses seleksi pada gelombang pendaftaran yang sedang dibuka.",
        "Jika lolos, pilih pelatihan yang tersedia di platform digital mitra resmi.",
        "Selesaikan seluruh sesi dan tugas pelatihan sesuai jadwal.",
        "Unduh sertifikat dan berikan ulasan untuk pelatihan yang telah diikuti.",
      ] },
      { h: "Tips memilih pelatihan" },
      { ul: [
        "Sesuaikan dengan tujuan karier atau usaha yang ingin Anda kembangkan.",
        "Baca silabus dan profil trainer sebelum memilih.",
        "Utamakan pelatihan yang banyak praktik dan bisa langsung diterapkan.",
        "Perhatikan jadwal agar Anda bisa mengikuti setiap sesi dengan fokus.",
      ] },
      { p: "Ketentuan program dapat berubah kapan saja, jadi selalu cek informasi terbaru di situs resmi Kartu Prakerja." },
      { p: "Ingin terus meningkatkan keterampilan di luar program Prakerja? Kelas Digital Training MBV bisa menjadi pilihan untuk belajar keterampilan digital secara praktis." },
    ],
    cta: { text: "Kuasai keterampilan digital yang langsung bisa dipraktikkan.", label: "Lihat Digital Training", href: "public-training.html" },
  },
];

/* Perkiraan waktu baca (± 200 kata per menit) */
function readTime(a) {
  const words = a.body.map((b) => b.p || b.h || (b.ul || b.ol || []).join(" ")).join(" ").split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} menit baca`;
}
