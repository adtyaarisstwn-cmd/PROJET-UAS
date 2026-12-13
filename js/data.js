// =========================================================
// DATA ARRAY SEMINAR, WEBINAR, DAN NARASUMBER
// Berfungsi sebagai sumber data utama di sisi frontend
// =========================================================

const dataSeminar = [
    {
        id: 1,
        judul: "Penerapan Artificial Intelligence dalam Pengembangan Sistem Informasi Modern",
        kategori: "Teknologi",
        unggulan: true,
        deskripsi: "Membahas integrasi kecerdasan buatan (AI), machine learning, dan otomasi cerdas dalam membangun aplikasi web dan sistem informasi enterprise.",
        tanggal: "Sabtu, 24 Januari 2026",
        waktu: "09.00 - 12.00 WIB",
        lokasi: "Auditorium Utama Lt. 2 & Zoom Meeting",
        kuota: "250 Peserta",
        gambar: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
        narasumber: {
            nama: "Dr. Ir. Hendra Wijaya, M.Kom.",
            profesi: "AI Research Lead & Dosen Sistem Informasi",
            keahlian: "Artificial Intelligence, Data Science, Enterprise Architecture",
            bio: "Peneliti dan praktisi sistem cerdas dengan pengalaman lebih dari 12 tahun dalam pengembangan solusi AI untuk industri dan akademik.",
            foto: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
        }
    },
    {
        id: 2,
        judul: "Strategi Digital Marketing & E-Commerce untuk UMKM di Era Ekonomi Kreatif",
        kategori: "Bisnis Digital",
        unggulan: true,
        deskripsi: "Pelatihan praktis membangun branding digital, optimasi konten media sosial, dan analisis konversi penjualan pada platform e-commerce.",
        tanggal: "Rabu, 28 Januari 2026",
        waktu: "13.00 - 15.30 WIB",
        lokasi: "Online via Zoom Webinar",
        kuota: "500 Peserta",
        gambar: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        narasumber: {
            nama: "Nadia Putri Maharani, S.E., M.M.",
            profesi: "Head of Growth & Digital Strategist",
            keahlian: "Digital Marketing, E-Commerce Growth, Brand Strategy",
            bio: "Konsultan pemasaran digital yang telah membantu ratusan brand lokal meningkatkan skala bisnis melalui kanal digital.",
            foto: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
        }
    },
    {
        id: 3,
        judul: "Cyber Security Awareness: Melindungi Aplikasi Web dari Serangan Siber",
        kategori: "Keamanan Siber",
        unggulan: true,
        deskripsi: "Mengenal celah keamanan umum pada aplikasi web (OWASP Top 10), teknik pengamanan data pengguna, dan simulasi mitigasi serangan siber.",
        tanggal: "Sabtu, 7 Februari 2026",
        waktu: "09.30 - 12.30 WIB",
        lokasi: "Lab Komputer Terpadu & Zoom Meeting",
        kuota: "200 Peserta",
        gambar: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
        narasumber: {
            nama: "Rizky Pratama Kusuma, S.Kom., CEH",
            profesi: "Senior Information Security Analyst",
            keahlian: "Web Security, Penetration Testing, Network Defense",
            bio: "Praktisi keamanan informasi bersertifikat yang berfokus pada audit keamanan aplikasi perbankan dan infrastruktur cloud.",
            foto: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80"
        }
    },
    {
        id: 4,
        judul: "Membangun Portofolio IT & Kesiapan Karier Software Engineer Bagi Mahasiswa",
        kategori: "Pengembangan Karier",
        unggulan: false,
        deskripsi: "Panduan menyusun proyek portofolio di GitHub, teknik wawancara teknis, serta pemetaan karier di bidang Web Development dan UI/UX.",
        tanggal: "Kamis, 12 Februari 2026",
        waktu: "14.00 - 16.00 WIB",
        lokasi: "Online via Zoom Webinar",
        kuota: "400 Peserta",
        gambar: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
        narasumber: {
            nama: "Dimas Saputra, S.T.",
            profesi: "Senior Frontend Engineer & Tech Mentor",
            keahlian: "Frontend Engineering, Career Mentoring, Clean Code",
            bio: "Software engineer yang aktif membimbing mahasiswa dan lulusan baru mempersiapkan diri memasuki industri teknologi.",
            foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
        }
    },
    {
        id: 5,
        judul: "UI/UX Design Thinking: Merancang Antarmuka Aplikasi yang Ramah Pengguna",
        kategori: "Teknologi",
        unggulan: false,
        deskripsi: "Workshop dasar riset pengguna, pembuatan wireframe, prototyping interaktif, dan prinsip desain antarmuka modern.",
        tanggal: "Sabtu, 21 Februari 2026",
        waktu: "09.00 - 12.00 WIB",
        lokasi: "Aula Gedung B & Zoom Meeting",
        kuota: "180 Peserta",
        gambar: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
        narasumber: {
            nama: "Clara Anggraini, S.Ds.",
            profesi: "Lead Product Designer",
            keahlian: "UI/UX Design, Design Systems, User Research",
            bio: "Desainer produk digital dengan pengalaman merancang aplikasi mobile dan web berskala nasional.",
            foto: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80"
        }
    },
    {
        id: 6,
        judul: "Analisis Data Bisnis Menggunakan Business Intelligence untuk Pengambilan Keputusan",
        kategori: "Bisnis Digital",
        unggulan: false,
        deskripsi: "Mempelajari pengolahan data operasional menjadi dashboard visual yang informatif untuk mendukung keputusan strategis perusahaan.",
        tanggal: "Rabu, 25 Februari 2026",
        waktu: "13.30 - 16.00 WIB",
        lokasi: "Online via Zoom Webinar",
        kuota: "350 Peserta",
        gambar: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
        narasumber: {
            nama: "Budi Santoso, M.Si.",
            profesi: "Principal Data & BI Consultant",
            keahlian: "Business Intelligence, Data Visualization, Analytics",
            bio: "Konsultan analitik data yang berpengalaman membangun sistem pelaporan eksekutif di sektor manufaktur dan ritel.",
            foto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80"
        }
    }
];