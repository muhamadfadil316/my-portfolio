// ============================================================
// DATA FILE — Edit semua konten di sini
// ============================================================

export const profile = {
  name: 'Muhamad Fadil',
  nickname: 'Fadil',
  title: 'AI Engineer & Public Speaker',
  tagline: 'AI Engineer & Public Speaker',
  bio: 'Mahasiswa Teknik Informatika yang berfokus pada AI dan solusi berbasis data.',
  bioDetail: 'Saya membangun solusi AI dan menjadi MC di 50+ acara kampus hingga nasional.',
  email: 'dilmuh@gmail.com',
  github: 'https://github.com/muhamadfadil316',
  linkedin: 'https://www.linkedin.com/in/fadilorsy?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
  instagram: 'https://instagram.com/fadilorsy',
  location: 'Jakarta, Indonesia',
  available: true,
}

export const skills = [
  { name: 'Artificial Intelligence', level: 90, color: '#8ABEFF' },
  { name: 'Public Speaking', level: 92, color: '#EAF5FF' },
  { name: 'AI for Business', level: 88, color: '#72AFFF' },
  { name: 'Frontend Development', level: 82, color: '#B5D7FF' },
  { name: 'UI/UX Design', level: 80, color: '#86B8F2' },
  { name: 'Administration', level: 82, color: '#DCEEFF' },
  { name: 'Content Creation', level: 75, color: '#9CCAFF' },
]

export const techStack = [
  'Python', 'Artificial Intelligence', 'Machine Learning', 'Data Analysis',
  'React.js', 'TypeScript', 'Node.js', 'Tailwind CSS',
  'PostgreSQL', 'Figma', 'Git', 'Public Speaking',
]

export const expertiseAreas = [
  {
    title: 'Artificial Intelligence & AI Engineering',
    description: 'Solusi AI dan machine learning untuk kebutuhan nyata.',
  },
  {
    title: 'AI for Business',
    description: 'Penerapan AI untuk efisiensi dan keputusan bisnis.',
  },
  {
    title: 'Public Speaking & MC',
    description: 'MC dan moderator untuk acara kampus hingga nasional.',
  },
  {
    title: 'Administration',
    description: 'Pengelolaan data, dokumen, dan alur kerja.',
  },
  {
    title: 'Social Media Specialist',
    description: 'Strategi konten dan media sosial yang konsisten.',
  },
  {
    title: 'Video Editor',
    description: 'Editing video promosi dan konten digital.',
  },
  {
    title: 'Promoting',
    description: 'Promosi ide dan acara lewat komunikasi yang menarik.',
  },
  {
    title: 'Collaboration & Adaptability',
    description: 'Kolaborasi adaptif dengan tim dan audiens.',
  },
]

export const awards = [
  {
    title: 'Best Participant',
    issuer: 'Women in Tech - GDGOC',
    date: '2025',
    image: '/award.jpeg',
    description: 'Apresiasi atas partisipasi aktif di Women in Tech.',
  },
  {
    title: 'Mahasiswa Terbaik',
    issuer: 'Mata Kuliah Artificial Intelligence',
    date: '2026',
    image: '/AI.jfif',
    imagePosition: '50% 46%',
    description: 'Penghargaan mahasiswa terbaik untuk mata kuliah AI.',
  },
  {
    title: 'Mahasiswa Terbaik',
    issuer: 'Mata Kuliah Manajemen Project',
    date: '2026',
    image: '/Manpro.jfif',
    description: 'Penghargaan mahasiswa terbaik untuk Manajemen Proyek.',
  },
]

// ------------------------------------------------------------
// PROJECTS — Proyek yang pernah saya buat
// Cara menambah proyek baru: copy salah satu objek di bawah,
// lalu ubah isinya sesuai kebutuhan.
// ------------------------------------------------------------
export const projects = [
  {
    id: 1,
    title: 'Website Undangan Pernikahan',
    category: 'Pemrograman Web 1',
    date: '2024',
    description: 'Undangan digital responsif dengan desain elegan.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: '',
  },
  {
    id: 2,
    title: 'Website UMKM Daerah Depok',
    category: 'Pemrograman Web 2',
    date: '2024',
    description: 'Website promosi digital untuk UMKM Depok.',
    tech: ['PHP', 'MySQL', 'Bootstrap'],
    link: '',
  },
  {
    id: 3,
    title: 'Web Sistem Kasir Toko',
    category: 'Pemrograman Berorientasi Objek',
    date: '2024',
    description: 'Sistem kasir untuk transaksi dan stok toko.',
    tech: ['Java', 'OOP', 'MySQL'],
    link: '',
  },
  {
    id: 4,
    title: 'Website Jasa Hosting',
    category: 'Kewirausahaan',
    date: '2025',
    description: 'Website layanan hosting untuk bisnis digital.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: '',
  },
  {
    id: 5,
    title: 'Website Healthy Scan',
    category: 'Aplikasi',
    date: '2025',
    description: 'Aplikasi AI untuk memindai komposisi makanan.',
    tech: ['React.js', 'AI', 'API'],
    link: '',
  },
  {
    id: 6,
    title: 'Prediksi Kepadatan TPS',
    category: 'Data Mining',
    date: '2025',
    description: 'Prediksi kepadatan TPS dengan model machine learning.',
    tech: ['Python', 'Random Forest', 'Decision Tree'],
    link: '',
  },
  {
    id: 7,
    title: 'Automasi Generasi Konten AI dengan n8n',
    category: 'Workflow Automation',
    date: '2026',
    description: 'Workflow n8n dan Gemini untuk membuat konten otomatis lewat Telegram.',
    image: '/n8n_project.png',
    tech: ['n8n', 'Telegram Bot API', 'Google Gemini', 'REST API', 'JavaScript'],
    link: '',
  },
]

export const mcEvents = [
  {
    id: 1,
    title: 'Studi Banding STT Terpadu Nurul Fikri X Universitas Negeri Jakarta',
    event: 'Sharing Inspiratif',
    date: 'Juli 2025',
    description: 'MC sharing inspiratif bersama 100+ peserta dari dua kampus.',
    image: '/sharinginspiratif.JPEG',
  },
  {
    id: 2,
    title: 'Studi Banding BEM STT Terpadu Nurul Fikri X LP3I Depok',
    event: 'Studi Banding',
    date: 'Juli 2025',
    description: 'MC studi banding BEM STT NF dan LP3I Depok.',
    image: '/stuband.jpeg',
  },
  {
    id: 3,
    title: 'Main Event ASTRO 7.0',
    event: 'Kompetisi Kampus',
    date: 'Desember 2025',
    description: 'MC utama di puncak kompetisi ASTRO 7.0.',
    image: '/mainastro.JPEG',
  },
  {
    id: 4,
    title: 'Seminar Mental Health Awareness',
    event: 'Seminar',
    date: 'Oktober 2025',
    description: 'MC seminar edukasi kesehatan mental untuk generasi muda.',
    image: '/mentalhealth.JPEG',
  },
  {
    id: 5,
    title: 'ASTRO Got Talent',
    event: 'Ajang Bakat',
    date: 'November 2025',
    description: 'MC utama di panggung ASTRO Got Talent.',
    image: '/astrogottalent.JPEG',
  },
  {
    id: 6,
    title: 'International Campus Talk (ICT)',
    event: 'Diskusi Internasional',
    date: 'November 2025',
    description: 'Moderator diskusi internasional bersama pembicara global.',
    image: '/ICT.JPEG',
  },
  {
    id: 7,
    title: 'Debat Rakyat Kampus',
    event: 'Debat Kampus',
    date: 'Desember 2025',
    description: 'MC debat kampus, menjaga diskusi tetap tertib dan interaktif.',
    image: '/deras.JPEG',
  },
  {
    id: 8,
    title: 'GEMA (Genre Berbagi Ramadhan)',
    event: 'Aksi Sosial',
    date: 'Maret 2025',
    description: 'MC kegiatan berbagi Ramadhan di Citeureup.',
    image: '/GEMA.JPEG',
  },
  {
    id: 9,
    title: 'Kuliah Umum Teknologi & Cloud Computing',
    event: 'Kuliah Umum',
    date: 'Mei 2025',
    description: 'MC kuliah umum teknologi, cloud, dan AI.',
    image: '/kuliahumum.JPEG',
  },
  {
    id: 10,
    title: 'MC di Berbagai Program Pelatihan Korporat',
    event: 'Pelatihan Korporat',
    date: '2026',
    description: 'MC pelatihan BRI, Pertamina, Komdigi, dan KAI.',
    image: '/training.jpeg',
    imagePosition: '50% 20%',
  },
  {
    id: 11,
    title: 'Pengarahan dan Pembukaan PKKMB - Ormik Aruna 2026',
    event: 'Orientasi Kampus',
    date: 'Agustus 2026',
    description: 'MC pembukaan PKKMB Ormik Aruna 2026.',
    image: '/ormik.jpeg',
    imagePosition: '50% 20%',
  },
]

export const experiences = [
  {
    id: 1,
    role: 'Peserta AI for Business',
    org: 'NF Academy',
    period: '2026',
    type: 'Program',
    description: 'Mempelajari penerapan AI untuk proses dan keputusan bisnis.',
    color: '#8ABEFF',
  },
  {
    id: 2,
    role: 'Associate Eksternal Proxsis - Training Program',
    org: 'Proxsis Academy',
    period: 'Juli 2026 - Sekarang',
    type: 'Program',
    description: 'Berperan sebagai co-fasilitator dalam pelatihan profesional di Proxsis Academy, mendampingi fasilitator utama serta menjaga sesi tetap interaktif dan berjalan lancar.',
    color: '#EAF5FF',
  },
  {
    id: 3,
    role: 'Wakil Divisi Acara',
    org: 'Adu Genre Kabupaten Bogor',
    period: '2026',
    type: 'Kepanitiaan',
    description: 'Mengatur alur acara dan koordinasi kegiatan.',
    color: '#72AFFF',
  },
  {
    id: 7,
    role: 'Staf Administrasi Bagian Logistik',
    org: 'Polres Bogor Cibinong',
    period: '2023',
    type: 'Perusahaan Pemerintah',
    description: 'Digitalisasi administrasi logistik; efisiensi meningkat 30%.',
    color: '#9CCAFF',
  },
  {
    id: 4,
    role: 'Kepala Departemen Hubungan Masyarakat',
    org: 'BEM STT Terpadu Nurul Fikri',
    period: '2026 — Sekarang',
    type: 'Organisasi',
    description: 'Memimpin Humas, tim, dan platform digital BEM.',
    color: '#B5D7FF',
  },
  {
    id: 5,
    role: 'Staf Departemen Hubungan Masyarakat',
    org: 'BEM STT Terpadu Nurul Fikri',
    period: '2025',
    type: 'Organisasi',
    description: 'Meningkatkan engagement media sosial 50% dalam 6 bulan.',
    color: '#86B8F2',
  },
  {
    id: 6,
    role: 'Staf Divisi Hubungan Masyarakat',
    org: 'Forum Genre Kabupaten Bogor',
    period: '2026 - 2028',
    type: 'Organisasi',
    description: 'Mengelola media partner dan 20+ kemitraan lokal.',
    color: '#DCEEFF',
  },
  {
    id: 8,
    role: 'Operator 1 Pemilu 2024',
    org: 'KPPS',
    period: 'Februari 2024',
    type: 'Kepanitiaan',
    description: 'Mengelola verifikasi pemilih dan pencatatan suara TPS.',
    color: '#8ABEFF',
  },
  {
    id: 9,
    role: 'Mentor Ormik Explore',
    org: 'STT Terpadu Nurul Fikri',
    period: '2025',
    type: 'Kepanitiaan',
    description: 'Membimbing mahasiswa baru beradaptasi di kampus.',
    color: '#EAF5FF',
  },
  {
    id: 10,
    role: 'Staff Event Ormik Aruna',
    org: 'Aruna 2026',
    period: '2026',
    type: 'Kepanitiaan',
    description: 'Menyusun rundown dan konsep acara Ormik Aruna.',
    color: '#72AFFF',
  },
]

export const hobbies = [
  { name: 'Community', desc: 'Kolaborasi & kegiatan sosial' }, // Pengganti Coding
  { name: 'Desain', desc: 'Figma & motion' },
  { name: 'Musik', desc: 'Lo-fi & indie' },
  { name: 'Volunteering', desc: 'Kegiatan sosial' },
  { name: 'Networking', desc: 'Membangun relasi' },
  { name: 'Public Speaking', desc: 'Seminar & workshop' },
  { name: 'Editing', desc: 'Video & motion' },
  { name: 'Membaca', desc: 'Tech & fiksi' },
]

export const musicFavorites = [
  { title: 'Berpayung Tuhan', artist: 'Nadin Amizah', genre: 'Folk / Pop', mood: 'Melancholic' },
  { title: 'Ocean Eyes', artist: 'Billie Eilish', genre: 'Alt-Pop', mood: 'Dreamy' },
  { title: 'Kita Usahakan Rumah Itu', artist: 'Sal Priadi', genre: 'Indie Pop', mood: 'Hopeful' },
  { title: '2112', artist: 'Reality Club', genre: 'Indie Rock', mood: 'Energetic' },
  { title: 'Ah', artist: 'Nadin Amizah', genre: 'Folk / Pop', mood: 'Deep' },
  { title: 'Wildflower', artist: 'Billie Eilish', genre: 'Alt-Pop', mood: 'Sad / Chill' },
]

export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Awards', href: '#awards' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Hobbies', href: '#hobbies' },
  { label: 'Contact', href: '#contact' },
]
