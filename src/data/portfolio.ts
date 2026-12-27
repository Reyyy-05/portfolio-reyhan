export type Locale = 'id' | 'en';

export interface ExperienceItem {
  id: string;
  role: { id: string; en: string };
  org: { id: string; en: string };
  period: { id: string; en: string };
  duration: { id: string; en: string };
  type: 'WORK' | 'ORGANIZATION';
  current?: boolean;
  logo: string;
  photo: string;
  bullets: { id: string[]; en: string[] };
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  role: { id: string; en: string };
  period: { id: string; en: string };
  summary: { id: string; en: string };
  problem: { id: string; en: string };
  solution: { id: string; en: string };
  features: { id: string[]; en: string[] };
  cover: string;
  gallery: string[];
  urlDisplay: string;
  liveUrl?: string;
  repoUrl?: string;
  tech: {
    name: string;
    icon: string;
    invertDark?: boolean;
  }[];
}

export interface SkillItem {
  name: string;
  category: { id: string; en: string };
  icon: string;
  color: string;
  invertDark?: boolean;
  desc: { id: string; en: string };
}

export interface PublicationAwardItem {
  id: string;
  title: { id: string; en: string };
  issuer: { id: string; en: string };
  year: string;
  category: { id: string; en: string };
  badge: { id: string; en: string };
  summary: { id: string; en: string };
  url?: string;
  sourceLabel?: string;
}

export interface EducationItem {
  id: string;
  school: string;
  shortName: string;
  url?: string;
  logo?: string;
  monogram: string;
  degree: { id: string; en: string };
  period: { id: string; en: string };
  badge: { id: string; en: string };
  location: { id: string; en: string };
  desc: { id: string; en: string };
  highlights: { id: string[]; en: string[] };
}

export interface FocusPillarItem {
  id: string;
  number: string;
  title: { id: string; en: string };
  subtitle: { id: string; en: string };
  desc: { id: string; en: string };
  stack: string[];
  projects: string[];
}

export interface RepoArchiveItem {
  name: string;
  title: string;
  category: { id: string; en: string };
  desc: { id: string; en: string };
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  featured?: boolean;
}

export const PROFILE = {
  fullName: 'Reyhan Albar Fahryan',
  firstNamePrefix: 'Rey',
  firstNameMid: '',
  firstNameSuffix: 'han',
  lastName: 'Albar Fahryan',
  nim: '231111013',
  semester: {
    id: 'Semester 7 · Angkatan 2023',
    en: '7th Semester · Class of 2023',
  },
  handle: 'Reyyy-05',
  instagramHandle: '@reyhanalbar_05',
  email: 'rayhanalbar75@gmail.com',
  whatsapp: '+62 877-0018-7692',
  whatsappSecondary: '+62 813-9065-6354',
  whatsappUrl: 'https://wa.me/6287700187692',
  githubUrl: 'https://github.com/Reyyy-05',
  linkedinUrl: 'https://www.linkedin.com/in/reyhan-albar-fahryan',
  instagramUrl: 'https://www.instagram.com/reyhanalbar_05',
  cvUrl: '/cv-reyhan.pdf',
  heroPortrait: '/images/hero-portrait.png',
  heroArmor: '/images/hero-armor.png',
  profilePhoto: '/images/reyhan-portrait.png',
  roles: {
    id: ['Fullstack Developer', 'Pengembang IoT & Mobile'],
    en: ['Fullstack Developer', 'IoT & Mobile Builder'],
  },
  headlineRoles: {
    id: 'Full-Stack Web Developer · Mobile & IoT Solutions Builder · Multimedia & Digital Communication',
    en: 'Full-Stack Web Developer · Mobile & IoT Solutions Builder · Multimedia & Digital Communication',
  },
  status: {
    id: 'Siap Bekerja & Kolaborasi',
    en: 'Available for Work & Collaboration',
  },
  location: {
    id: 'Yogyakarta, ID',
    en: 'Yogyakarta, ID',
  },
  domicile: {
    id: 'Bantul / Sleman, D.I. Yogyakarta',
    en: 'Bantul / Sleman, Special Region of Yogyakarta',
  },
  origin: {
    id: 'Bumijawa, Kab. Tegal, Jawa Tengah',
    en: 'Bumijawa, Tegal Regency, Central Java',
  },
  githubBio: 'Down for anything interesting',
  aboutLead: {
    id: 'Mahasiswa S1 Informatika di Universitas Nahdlatul Ulama Yogyakarta (NIM 231111013) dengan fondasi kuat di bidang Rekayasa Perangkat Lunak Full-Stack, Aplikasi Mobile, Ekosistem IoT, serta Desain & Komunikasi Visual.',
    en: 'Undergraduate Informatics student at Universitas Nahdlatul Ulama Yogyakarta (ID 231111013) combining Full-Stack Software Engineering, Mobile Apps, IoT Ecosystems, and Visual Digital Communication.',
  },
  aboutBio: {
    id: [
      'Saya Reyhan Albar Fahryan, mahasiswa S1 Informatika (NIM 231111013, Angkatan 2023) di Universitas Nahdlatul Ulama Yogyakarta yang berasal dari Bumijawa, Kabupaten Tegal. Perjalanan saya di dunia teknologi berawal dari pendidikan kejuruan Multimedia di SMK Negeri 1 Bumijawa (2020–2023), yang membentuk kepekaan desain visual, sinematografi, dan komunikasi digital sebelum saya mendalami arsitektur perangkat lunak, basis data, dan sistem tertanam di bangku perkuliahan.',
      'Di ranah rekayasa web full-stack, saya terbiasa membangun produk digital dari nol hingga siap produksi, mulai dari perancangan skema database, pembuatan REST API, antarmuka pengguna yang presisi, hingga penulisan dokumentasi teknis (PRD/SRS). Saat ini saya aktif menjalani peran sebagai Web Development Intern di Creativemu Academy, baru saja menuntaskan pengabdian Living Labs Nasional Banda Neira 2026 dengan mengembangkan ekosistem Banda Smart Tourism (bandanaira.cloud), website Serenade Banda Neira, platform mobilitas kepulauan YOJEK, portal Next.js 16 Desa Cawitali, serta berbagai sistem sebelumnya seperti IMGN Concept Web Catalog, KAI-SIPKP enterprise, Adhimix Portal, dan Kairav Studio.',
      'Ketertarikan saya juga merentang ke pengembangan aplikasi mobile, Internet of Things (IoT), integritas data, dan AI terapan. Saya mengembangkan aplikasi mobile pembelajaran Biologi SMA (BioLearn) dan sistem tata kelola kegiatan masjid berbasis peran (MasjidFlow) dengan Expo React Native & Zustand; membangun chatbot AI berbasis RAG untuk petani cabai muda (CabAi) menggunakan Ollama, ChromaDB, dan Streamlit; merancang ekosistem cerdas NIRANA dan smart food dehydrator BananaTech berbasis ESP32, Python, dan Flutter; menyusun proposal inovasi pertanian cerdas untuk Kelompok Tani Gunung Guntur 1; hingga membangun prototipe kriptografi SHA-256 StatProv yang terinspirasi dari pengalaman lapangan sebagai Petugas Sensus Ekonomi BPS.',
      'Di luar penulisan kode, saya aktif berkontribusi sebagai Staf Multimedia di Himpunan Mahasiswa Informatika (HMP Informatika) UNU Yogyakarta, memiliki rekam jejak magang sebagai Content Creator Intern di ExpertFarmer.id, serta hadir sebagai peserta Python Conference (PyCon) APAC 2024 dan BlueSense Blockchain Hackathon. Konsistensi memadukan riset identitas lokal dan desain komunikasi visual juga mengantarkan karya saya terpilih sebagai Top 6 Pemenang Terbaik Sayembara Desain Logo HUT ke-425 Kabupaten Tegal ("Tegal Luwih Apik") tingkat nasional tahun 2025.',
    ],
    en: [
      'I am Reyhan Albar Fahryan, an undergraduate Informatics student (Student ID 231111013, Class of 2023) at Universitas Nahdlatul Ulama Yogyakarta, originally from Bumijawa, Tegal Regency. My journey into technology began during my vocational studies in Multimedia at SMK Negeri 1 Bumijawa (2020–2023), which shaped a strong foundation in visual storytelling, graphic design, and digital media before I dove deep into software engineering, relational databases, and embedded systems at university.',
      'In full-stack web engineering, I build digital products from the ground up, spanning database schema design, backend APIs, high-contrast responsive interfaces, and structured technical documentation (PRD/SRS). Alongside serving as a Web Development Intern at Creativemu Academy, I recently completed the 2026 Banda Neira National Living Labs program, building the Banda Smart Tourism platform (bandanaira.cloud), the Serenade Banda Neira hospitality site, the YOJEK island mobility platform, and the Next.js 16 Desa Cawitali public portal, in addition to prior production work on IMGN Concept Web Catalog, KAI-SIPKP, Adhimix Portal, and Kairav Studio.',
      'Beyond standard web apps, I work across cross-platform mobile, IoT hardware, data integrity, and applied AI. I developed the BioLearn high school biology EdTech app and the MasjidFlow role-based mosque management app with Expo React Native and Zustand; built CabAi, a local RAG chatbot for young chili farmers using Ollama, ChromaDB, and Streamlit; engineered the NIRANA smart ecosystem and BananaTech IoT dehydrator with ESP32, Python, and Flutter; authored smart-farming proposals for Kelompok Tani Gunung Guntur 1; and created StatProv, a client-side SHA-256 dataset provenance tool inspired by my field work as an Economic Census Enumerator for Statistics Indonesia (BPS).',
      'Alongside software development, I serve as Multimedia Staff at the Informatics Student Association (HMP Informatika) at UNU Yogyakarta, previously interned as a Content Creator at ExpertFarmer.id, and participated in Python Conference (PyCon) APAC 2024 as well as the BlueSense Web3 Hackathon. Bridging visual identity research with design execution also led to my selection as a Top 6 National Winner in the 425th Tegal Regency Anniversary Logo Competition ("Tegal Luwih Apik") in 2025.',
    ],
  },
  education: {
    school: 'Universitas Nahdlatul Ulama Yogyakarta',
    logo: '/images/experience/unu.png',
    degree: {
      id: 'S1 Informatika (NIM 231111013) · 2023 — Sekarang',
      en: 'Bachelor of Informatics (ID 231111013) · 2023 — Present',
    },
    gpa: {
      id: 'Semester 7 · IPK 3.75 / 4.00',
      en: '7th Semester · GPA 3.75 / 4.00',
    },
    desc: {
      id: 'Mendalami Rekayasa Perangkat Lunak (RPL), Pengembangan Web Full-Stack & Mobile, Sistem Tertanam (IoT), Sistem Basis Data, Interaksi Manusia & Komputer (HCI), serta Integritas Data. Aktif sebagai Pengurus/Staf Multimedia HMP Informatika UNU Yogyakarta.',
      en: 'Focusing on Software Engineering, Full-Stack Web & Mobile Development, Embedded Systems (IoT), Database Systems, Human-Computer Interaction (HCI), and Data Provenance. Active as Multimedia Staff in the Informatics Student Association (HMP Informatika).',
    },
  },
  educationList: [
    {
      id: 'unu-jogja',
      school: 'Universitas Nahdlatul Ulama Yogyakarta',
      shortName: 'UNU Yogyakarta',
      url: 'https://unu-jogja.ac.id',
      logo: '/images/experience/unu.png',
      monogram: 'UNU',
      degree: {
        id: 'S1 Informatika (NIM: 231111013)',
        en: 'B.Sc. in Informatics (ID: 231111013)',
      },
      period: {
        id: '2023 — Sekarang (Semester 7)',
        en: '2023 — Present (7th Semester)',
      },
      badge: {
        id: 'IPK 3.75 / 4.00',
        en: 'GPA 3.75 / 4.00',
      },
      location: {
        id: 'Sleman / Kota Yogyakarta, D.I. Yogyakarta',
        en: 'Yogyakarta, Special Region of Yogyakarta',
      },
      desc: {
        id: 'Fokus pada Rekayasa Perangkat Lunak, Pengembangan Web & Mobile, Sistem Basis Data, IoT, dan Human-Computer Interaction. Aktif membangun proyek riset terapan dan berperan sebagai Staf Multimedia di Himpunan Mahasiswa Informatika (HMP Informatika).',
        en: 'Focusing on Software Engineering, Web & Mobile Development, Database Architecture, IoT, and Human-Computer Interaction. Actively building applied research projects and serving as Multimedia Staff at HMP Informatika.',
      },
      highlights: {
        id: [
          'Rekayasa Perangkat Lunak, Struktur Data, & Arsitektur Basis Data Relasional',
          'Pengembangan Aplikasi Web Modern (Next.js, Laravel) & Mobile (Expo, Flutter)',
          'Staf Multimedia HMP Informatika UNU Yogyakarta (2024 — Sekarang)',
        ],
        en: [
          'Software Engineering, Data Structures, & Relational Database Architecture',
          'Modern Web (Next.js, Laravel) & Cross-Platform Mobile (Expo, Flutter) Engineering',
          'Multimedia Staff at HMP Informatika UNU Yogyakarta (2024 — Present)',
        ],
      },
    },
    {
      id: 'smkn1-bumijawa',
      school: 'SMK Negeri 1 Bumijawa',
      shortName: 'SMKN 1 Bumijawa',
      monogram: 'SMK',
      degree: {
        id: 'Teknik Komputer & Informatika — Multimedia',
        en: 'Computer & Informatics Engineering — Multimedia',
      },
      period: {
        id: '2020 — 2023',
        en: '2020 — 2023',
      },
      badge: {
        id: 'Lulusan Terbaik / Alumni',
        en: 'Vocational Graduate',
      },
      location: {
        id: 'Bumijawa, Kabupaten Tegal, Jawa Tengah',
        en: 'Bumijawa, Tegal Regency, Central Java',
      },
      desc: {
        id: 'Membangun fondasi keahlian produksi multimedia, desain komunikasi visual, tipografi, fotografi/videografi, penyuntingan video, serta dasar pemrograman dan jaringan komputer.',
        en: 'Built a strong foundation in multimedia production, visual communication design, typography, photography/videography, video editing, and foundational computing.',
      },
      highlights: {
        id: [
          'Desain Grafis & Identitas Visual (Adobe Illustrator, Figma, Canva)',
          'Sinematografi, Fotografi Lapangan & Video Editing (Adobe Premiere Pro, CapCut)',
          'Dasar Pemrograman Web, Komputasi, dan Komunikasi Digital',
        ],
        en: [
          'Graphic Design & Visual Identity (Adobe Illustrator, Figma, Canva)',
          'Cinematography, Field Photography & Video Editing (Adobe Premiere Pro, CapCut)',
          'Foundational Web Markup, Computing, and Digital Storytelling',
        ],
      },
    },
  ] as EducationItem[],
  quickFacts: {
    id: [
      { label: 'Nama Lengkap', value: 'Reyhan Albar Fahryan' },
      { label: 'Identitas Akademik', value: 'NIM 231111013 · S1 Informatika UNU Yogyakarta' },
      { label: 'Domisili Saat Ini', value: 'Bantul / Sleman, D.I. Yogyakarta' },
      { label: 'Daerah Asal', value: 'Bumijawa, Kabupaten Tegal, Jawa Tengah' },
      { label: 'Peran Saat Ini', value: 'Web Dev Intern @ Creativemu · Labsos Banda Neira 2026' },
      { label: 'Organisasi Kampus', value: 'Staf Multimedia @ HMP Informatika UNUYO' },
      { label: 'Bahasa', value: 'Indonesia (Native) · Inggris (Professional Working)' },
      { label: 'Repositori Publik', value: '22+ Proyek Open-Source & Produk di @Reyyy-05' },
    ],
    en: [
      { label: 'Full Name', value: 'Reyhan Albar Fahryan' },
      { label: 'Academic ID', value: 'NIM 231111013 · Informatics at UNU Yogyakarta' },
      { label: 'Current Base', value: 'Bantul / Sleman, D.I. Yogyakarta, ID' },
      { label: 'Hometown', value: 'Bumijawa, Tegal Regency, Central Java' },
      { label: 'Current Role', value: 'Web Dev Intern @ Creativemu · Banda Neira Living Labs 2026' },
      { label: 'Campus Org', value: 'Multimedia Staff @ HMP Informatika UNUYO' },
      { label: 'Languages', value: 'Indonesian (Native) · English (Professional Working)' },
      { label: 'Public Repositories', value: '22+ Open-Source & Product Repos at @Reyyy-05' },
    ],
  },
  focusPillars: [
    {
      id: 'fullstack-web',
      number: '01',
      title: {
        id: 'Rekayasa Web Full-Stack & Sistem Enterprise',
        en: 'Full-Stack Web & Enterprise Systems',
      },
      subtitle: {
        id: 'Arsitektur Modern, Basis Data Relasional & Kinerja Tinggi',
        en: 'Modern Architecture, Relational Databases & High Performance',
      },
      desc: {
        id: 'Merancang aplikasi web end-to-end dengan Next.js App Router, TypeScript, Laravel, dan PostgreSQL/Supabase. Berfokus pada struktur kode modular, Row-Level Security (RLS), otomasi laporan PDF, dan optimasi latensi query.',
        en: 'Architecting end-to-end web applications with Next.js App Router, TypeScript, Laravel, and PostgreSQL/Supabase. Focused on modular code, Row-Level Security (RLS), automated PDF reporting, and low-latency queries.',
      },
      stack: ['Next.js', 'TypeScript', 'Laravel', 'Supabase', 'PostgreSQL', 'Prisma ORM', 'Tailwind CSS', 'Astro'],
      projects: ['Banda Smart Tourism', 'Serenade Banda Neira', 'YOJEK', 'Desa Cawitali', 'IMGN Concept Catalog', 'KAI-SIPKP Enterprise'],
    },
    {
      id: 'mobile-mvp',
      number: '02',
      title: {
        id: 'Pengembangan Aplikasi Mobile & MVP Produk',
        en: 'Cross-Platform Mobile & MVP Engineering',
      },
      subtitle: {
        id: 'Aplikasi Lintas Platform untuk Edukasi & Komunitas',
        en: 'Cross-Platform Apps for EdTech & Community Workflows',
      },
      desc: {
        id: 'Membangun aplikasi mobile Android/iOS yang responsif menggunakan Expo React Native dan Flutter. Mengimplementasikan manajemen state reaktif dengan Zustand, role-based access control (RBAC), dan alur evaluasi interaktif.',
        en: 'Building responsive Android/iOS mobile apps using Expo React Native and Flutter. Implementing reactive state management with Zustand, role-based access control (RBAC), and interactive learning workflows.',
      },
      stack: ['Expo React Native', 'Flutter', 'Dart', 'Zustand', 'Expo Router', 'Firebase'],
      projects: ['BioLearn EdTech', 'MasjidFlow', 'NIRANA Mobile', 'KafeBilyarApp'],
    },
    {
      id: 'iot-data-ai',
      number: '03',
      title: {
        id: 'Ekosistem IoT, Integritas Data & AI Terapan',
        en: 'IoT Ecosystems, Data Provenance & Applied AI',
      },
      subtitle: {
        id: 'Telemetri Sensor Fisik, Kriptografi SHA-256 & Computer Vision',
        en: 'Hardware Telemetry, SHA-256 Verification & Computer Vision',
      },
      desc: {
        id: 'Menghubungkan sensor fisik mikrokontroler ESP32 ke cloud secara real-time untuk agrotech, memverifikasi keaslian dataset statistik publik dengan checksum kriptografi SHA-256 di sisi klien, serta eksplorasi AI berbasis MediaPipe/OpenCV.',
        en: 'Bridging physical ESP32 microcontroller sensors to the cloud for agrotech, verifying public statistical datasets via client-side SHA-256 cryptographic hashing, and exploring MediaPipe/OpenCV computer vision.',
      },
      stack: ['ESP32', 'Python', 'C++', 'Web Crypto SHA-256', 'MediaPipe & OpenCV', 'Sensor Telemetry'],
      projects: ['CabAi RAG Chatbot', 'NIRANA IoT', 'StatProv Provenance', 'BananaTech Dehydrator', 'SignToVoice AI'],
    },
    {
      id: 'multimedia-comm',
      number: '04',
      title: {
        id: 'Desain Visual, UI/UX & Komunikasi Digital',
        en: 'Visual Design, UI/UX & Digital Storytelling',
      },
      subtitle: {
        id: 'Perpaduan Estetika Desain & Dokumentasi Rekayasa',
        en: 'Blending Design Craftsmanship with Engineering Documentation',
      },
      desc: {
        id: 'Berangkat dari latar belakang pendidikan Multimedia dan pengalaman di HMP Informatika serta ExpertFarmer.id, saya menggabungkan desain identitas visual, prototyping UI/UX Figma, produksi video, dan penulisan dokumen PRD/SRS yang rapi.',
        en: 'Rooted in a formal Multimedia background and experience at HMP Informatika and ExpertFarmer.id, combining visual identity design, Figma UI/UX prototyping, video production, and structured PRD/SRS technical writing.',
      },
      stack: ['Figma', 'Adobe Illustrator', 'Adobe Premiere Pro', 'Canva', 'CapCut', 'Technical PRD/SRS'],
      projects: ['Top 6 Logo HUT 425 Tegal', 'ExpertFarmer.id Content', 'HMP Informatika Branding', 'Pupukku UI/UX'],
    },
  ] as FocusPillarItem[],
  repositoryArchive: [
    {
      name: 'Bandanaira.com',
      title: 'Banda Digital Ecosystem (bandanaira.cloud)',
      category: { id: 'Smart Tourism & WebGIS', en: 'Smart Tourism & WebGIS' },
      desc: {
        id: 'Platform digital terintegrasi Kepulauan Banda (Living Labs 2026) mencakup CMS konten sejarah-budaya warga, pemetaan spasial PostGIS, repositori riset UBN, dan ketertelusuran komoditas rempah.',
        en: 'Integrated Banda Islands digital platform (Living Labs 2026) featuring a community heritage CMS, PostGIS spatial mapping, UBN research repository, and spice supply-chain traceability.',
      },
      stack: ['FastAPI', 'React 18', 'TypeScript', 'PostgreSQL/PostGIS', 'Docker'],
      repoUrl: 'https://github.com/Syahidlahmady/Bandanaira.com',
      liveUrl: 'https://bandanaira.cloud/',
      featured: true,
    },
    {
      name: 'serenade',
      title: 'Serenade Banda Neira (Evening Espresso & Bistro)',
      category: { id: 'Web Hospitality', en: 'Hospitality Web' },
      desc: {
        id: 'Website resmi kafe espresso dan bistro di Dwi Warna, Banda Neira dengan tipografi editorial, dukungan PWA manifest, optimasi SEO lokal, dan strategi konten Instagram.',
        en: 'Official web showcase for an evening espresso bar and bistro in Dwi Warna, Banda Neira featuring editorial typography, PWA manifest support, local SEO, and Instagram strategy.',
      },
      stack: ['HTML5', 'CSS3', 'JavaScript', 'PWA', 'Local SEO'],
      repoUrl: 'https://github.com/Reyyy-05/serenade',
      liveUrl: 'https://serenade-weld.vercel.app/',
      featured: true,
    },
    {
      name: 'yojek',
      title: 'YOJEK Hyperlocal Mobility & Banda Research Platform',
      category: { id: 'Platform Mobilitas 3T', en: 'Hyperlocal Mobility' },
      desc: {
        id: 'Monorepo platform layanan transportasi darat-laut, direktori warung, dan jembatan QRIS-tunai untuk Kepulauan Banda berbasis Fastify 5, React 18, PostgreSQL, dan basis data riset 11 pulau.',
        en: 'Monorepo platform for inter-island boat/ojek mobility, local eatery discovery, and QRIS-to-cash workflows in Banda Neira powered by Fastify 5, React 18, PostgreSQL, and 11-island field research.',
      },
      stack: ['React 18', 'TypeScript', 'Fastify 5', 'PostgreSQL', 'Docker'],
      repoUrl: 'https://github.com/Reyyy-05/yojek',
      featured: true,
    },
    {
      name: 'cawitali',
      title: 'Website Resmi Desa Cawitali (Next.js 16)',
      category: { id: 'Portal Pemerintahan Desa', en: 'Civic Web Portal' },
      desc: {
        id: 'Portal resmi Desa Cawitali, Bumijawa, Tegal untuk informasi publik, layanan administrasi digital, wisata alam kaki Gunung Slamet, dan transparansi APBDes berbasis Next.js 16 dan React 19.',
        en: 'Official civic portal for Desa Cawitali, Tegal delivering public info, digital citizen services, nature tourism, and village budget (APBDes) transparency on Next.js 16 and React 19.',
      },
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Three.js'],
      repoUrl: 'https://github.com/Reyyy-05/cawitali',
      featured: true,
    },
    {
      name: 'CabAi',
      title: 'CabAi: RAG AI Chatbot untuk Petani Cabai Muda',
      category: { id: 'AI & RAG AgriTech', en: 'AI & RAG AgriTech' },
      desc: {
        id: 'Chatbot pendamping budidaya cabai berbasis Retrieval-Augmented Generation (Ollama Qwen 2.5, ChromaDB, SentenceTransformers, Streamlit) dengan capaian 85% retrieval hit rate dan 100% anti-halusinasi pada 25 uji benchmark.',
        en: 'Retrieval-Augmented Generation (RAG) virtual assistant for young chili farmers using Ollama Qwen 2.5, ChromaDB, SentenceTransformers, and Streamlit, achieving 85% retrieval hit rate and 100% groundedness across 25 benchmark queries.',
      },
      stack: ['Python', 'Ollama Qwen 2.5', 'ChromaDB', 'SentenceTransformers', 'Streamlit'],
      repoUrl: 'https://github.com/Reyyy-05',
      featured: true,
    },
    {
      name: 'ecc-challenge-2026',
      title: 'ECC Future Quest RPG',
      category: { id: 'Game Web & EdTech', en: 'Web Game & EdTech' },
      desc: {
        id: 'Game web RPG interaktif 2D berbasis Phaser 3, React 18, TypeScript, dan Supabase dengan tileset 32x32 untuk tantangan edukasi dan eksplorasi misi interaktif.',
        en: 'Interactive 2D web RPG built with Phaser 3, React 18, TypeScript, and Supabase using 32x32 RPG tilesets for gamified learning quests.',
      },
      stack: ['Phaser 3', 'React 18', 'TypeScript', 'Vite', 'Supabase'],
      repoUrl: 'https://github.com/JurisDataNerd/ecc-challenge-2026',
    },
    {
      name: 'kai-sipkp',
      title: 'KAI-SIPKP Enterprise Complaint System',
      category: { id: 'Sistem Enterprise', en: 'Enterprise Web' },
      desc: {
        id: 'Sistem manajemen pengaduan pelanggan PT KAI (Persero) dengan generator laporan PDF otomatis FR.SM/TI/033.001, migrasi Excel, RBAC, dan audit trail.',
        en: 'Enterprise customer complaint management system for PT KAI with automated FR.SM/TI/033.001 PDF report generation, Excel migration, RBAC, and audit trail.',
      },
      stack: ['Next.js 16', 'TypeScript', 'PostgreSQL', 'Prisma', 'Puppeteer'],
      repoUrl: 'https://github.com/Reyyy-05/kai-sipkp',
      liveUrl: 'https://kai-sipkp.vercel.app',
      featured: true,
    },
    {
      name: 'imgnconsept-katalog',
      title: 'IMGN Concept Commercial Web Catalog',
      category: { id: 'Full-Stack Komersial', en: 'Commercial Web' },
      desc: {
        id: 'Katalog produk interaktif dan manajemen inventaris dinamis untuk lini bodi kit & modifikasi motor berbasis Next.js dan Supabase PostgreSQL.',
        en: 'Interactive commercial catalog and relational inventory system for custom motorcycle parts built with Next.js and Supabase PostgreSQL.',
      },
      stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
      repoUrl: 'https://github.com/Reyyy-05/imgnconsept-katalog',
      liveUrl: 'https://imgnconsept-katalog.vercel.app',
      featured: true,
    },
    {
      name: 'adhimix-portal',
      title: 'Adhimix Digital Web Portal',
      category: { id: 'Portal Web', en: 'Web Portal' },
      desc: {
        id: 'Portal web korporat/operasional modern berbasis TypeScript dan Next.js dengan tata letak responsif berkinerja tinggi.',
        en: 'Modern operational and corporate web portal engineered with TypeScript and Next.js.',
      },
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
      repoUrl: 'https://github.com/Reyyy-05/adhimix-portal',
      liveUrl: 'https://adhimix-portal.vercel.app',
      featured: true,
    },
    {
      name: 'StatProv',
      title: 'StatProv Data Provenance Protocol',
      category: { id: 'Integritas Data', en: 'Data Integrity' },
      desc: {
        id: 'Prototipe verifikasi integritas dataset statistik publik melalui kalkulasi hash SHA-256 client-side, pratinjau CSV/XLSX instan, dan log audit.',
        en: 'Public dataset integrity verification system using client-side SHA-256 hashing, CSV/XLSX preview, and Prisma audit logs.',
      },
      stack: ['Next.js', 'TypeScript', 'Prisma ORM', 'SQLite', 'Web Crypto API'],
      repoUrl: 'https://github.com/Reyyy-05/StatProv',
      featured: true,
    },
    {
      name: 'BioLearn',
      title: 'BioLearn High School EdTech App',
      category: { id: 'Mobile EdTech', en: 'Mobile EdTech' },
      desc: {
        id: 'Aplikasi mobile pembelajaran Biologi SMA (Kelas 10–12) dengan modul materi, simulasi kuis latihan/ujian, dan pelacakan progres siswa.',
        en: 'High school Biology mobile learning app (Grades 10–12) with structured modules, interactive quiz engine, and progress tracking.',
      },
      stack: ['Expo React Native', 'TypeScript', 'Zustand', 'Expo Router'],
      repoUrl: 'https://github.com/Reyyy-05/BioLearn',
      featured: true,
    },
    {
      name: 'masjidflow',
      title: 'MasjidFlow Community & Event App',
      category: { id: 'Mobile Komunitas', en: 'Community Mobile' },
      desc: {
        id: 'Aplikasi mobile manajemen kegiatan masjid berbasis peran (Takmir, Sekretaris, Panitia, Jamaah) untuk pengajuan dan persetujuan agenda.',
        en: 'Role-based mosque event management mobile app covering event proposals, multi-role approvals, schedules, and committee tasks.',
      },
      stack: ['Expo React Native', 'TypeScript', 'Zustand', 'Expo Router'],
      repoUrl: 'https://github.com/Reyyy-05/masjidflow',
      featured: true,
    },
    {
      name: 'kairav.studio',
      title: 'Kairav Studio Creative Showcase',
      category: { id: 'Kolaborasi Tim', en: 'Team Collaboration' },
      desc: {
        id: 'Website showcase studio kreatif kolaboratif berbasis Astro dan animasi interaktif GSAP dengan alur kerja GitHub Pull Request.',
        en: 'Collaborative creative studio website built with Astro Islands and GSAP motion choreography via GitHub PR workflows.',
      },
      stack: ['Astro', 'GSAP', 'Tailwind CSS', 'TypeScript'],
      repoUrl: 'https://github.com/ilhamkrnwan/kairav.studio',
      featured: true,
    },
    {
      name: 'pico-calc',
      title: 'Pico-Calc 16-Bit Retro Calculator',
      category: { id: 'Eksperimen UI & Audio', en: 'UI & Web Audio' },
      desc: {
        id: 'Kalkulator web bergaya retro pixel-art dengan synthesizer audio 8-bit prosedural, riwayat perhitungan, dan estetika UI 16-bit.',
        en: 'Retro pixel-art web calculator featuring a procedural 8-bit Web Audio synthesizer, calculation history, and 16-bit UI aesthetics.',
      },
      stack: ['Next.js', 'TypeScript', 'Web Audio API', 'Tailwind CSS'],
      repoUrl: 'https://github.com/Reyyy-05/pico-calc',
      liveUrl: 'https://pico-calc.vercel.app',
    },
    {
      name: 'kalkulator-ahliwaris',
      title: 'Kalkulator Ahli Waris Islami (Faraidh)',
      category: { id: 'Aplikasi Web', en: 'Web Utility' },
      desc: {
        id: 'Aplikasi web simulasi perhitungan pembagian waris Islam (Faraidh) berbasis aturan syariat dengan antarmuka yang mudah dipahami.',
        en: 'Web calculator for simulating Islamic inheritance distribution (Faraidh) with rule-based logic and an accessible interface.',
      },
      stack: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Rule Engine'],
      repoUrl: 'https://github.com/Reyyy-05/kalkulator-ahliwaris',
      liveUrl: 'https://kalkulator-ahliwaris.vercel.app',
    },
    {
      name: 'property-price-dashboard',
      title: 'Property Price Analytics & ML Dashboard',
      category: { id: 'Data & Machine Learning', en: 'Data & ML' },
      desc: {
        id: 'Dashboard visualisasi dan eksplorasi prediksi harga properti yang terhubung dengan eksperimen model Machine Learning Python.',
        en: 'Interactive property price analytics dashboard paired with Python machine learning price prediction models.',
      },
      stack: ['TypeScript', 'Next.js', 'Python', 'Data Visualization'],
      repoUrl: 'https://github.com/Reyyy-05/property-price-dashboard',
      liveUrl: 'https://property-price-dashboard.vercel.app',
    },
    {
      name: 'SignToVoice',
      title: 'SignToVoice Computer Vision AI',
      category: { id: 'AI & Computer Vision', en: 'AI & Vision' },
      desc: {
        id: 'Sistem AI penerjemah bahasa isyarat tangan menjadi suara secara real-time menggunakan MediaPipe hand tracking dan OpenCV.',
        en: 'Real-time sign language to voice translation system powered by MediaPipe hand landmarks and OpenCV.',
      },
      stack: ['Python', 'MediaPipe', 'OpenCV', 'Speech Synthesis'],
      repoUrl: 'https://github.com/Reyyy-05/SignToVoice',
    },
    {
      name: 'Pupukku',
      title: 'Pupukku Agri-Commerce Platform',
      category: { id: 'AgriTech Web', en: 'AgriTech Web' },
      desc: {
        id: 'Platform katalog dan marketplace produk pertanian yang menghubungkan penyedia sarana tani dengan petani lokal secara langsung.',
        en: 'Digital agriculture marketplace prototype connecting agricultural suppliers with local farmers.',
      },
      stack: ['TypeScript', 'PHP', 'MySQL', 'Bootstrap'],
      repoUrl: 'https://github.com/Reyyy-05/Pupukku',
      liveUrl: 'https://pupukku.vercel.app',
    },
    {
      name: 'KafeBilyarApp',
      title: 'Kafe & Bilyar Booking System',
      category: { id: 'Aplikasi Mobile', en: 'Mobile Booking' },
      desc: {
        id: 'Aplikasi mobile pemesanan meja bilyar dan manajemen antrean kafe berbasis React Native dan TypeScript.',
        en: 'React Native mobile application for billiard table reservation and cafe order management.',
      },
      stack: ['React Native', 'TypeScript', 'Mobile UI'],
      repoUrl: 'https://github.com/Reyyy-05/KafeBilyarApp',
    },
    {
      name: 'bantech',
      title: 'BananaTech Smart Food Dehydrator IoT',
      category: { id: 'IoT & Agrotech', en: 'IoT & Agrotech' },
      desc: {
        id: 'Sistem pemantauan telemetri sensor dan otomasi pengeringan komoditas pangan berbasis IoT untuk efisiensi pascapanen.',
        en: 'IoT sensor telemetry and automated food dehydrator monitoring system for post-harvest efficiency.',
      },
      stack: ['Python', 'ESP32 / IoT', 'HTML/CSS', 'Sensor Telemetry'],
      repoUrl: 'https://github.com/Reyyy-05/bantech',
    },
    {
      name: 'SmartRoutine',
      title: 'SmartRoutine Productivity Manager',
      category: { id: 'Aplikasi Web', en: 'Productivity Web' },
      desc: {
        id: 'Aplikasi web manajemen rutinitas dan jadwal harian mahasiswa dengan arsitektur MVC, autentikasi, dan operasi CRUD.',
        en: 'Web-based daily routine and student productivity management application featuring MVC architecture and authentication.',
      },
      stack: ['TypeScript', 'PHP', 'MySQL', 'Bootstrap'],
      repoUrl: 'https://github.com/Reyyy-05/SmartRoutine',
    },
    {
      name: 'Sistem-informasi-desa',
      title: 'Sistem Informasi Desa Terpadu',
      category: { id: 'Sistem Informasi', en: 'Information System' },
      desc: {
        id: 'Platform web informasi desa untuk layanan administrasi warga, publikasi UMKM lokal, potensi wisata, dan transparansi pembangunan.',
        en: 'Village information system managing public administration, local MSME directories, tourism, and community feedback.',
      },
      stack: ['PHP', 'MySQL', 'Bootstrap', 'Chart.js'],
      repoUrl: 'https://github.com/Reyyy-05/Sistem-informasi-desa',
    },
  ] as RepoArchiveItem[],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'labsos-bandaneira',
    role: {
      id: 'Content Manager, CMS Developer & Community Engagement',
      en: 'Content Manager, CMS Developer & Community Engagement',
    },
    org: {
      id: 'Living Labs Nasional Banda Neira · UNU Yogyakarta × UGM × UBN',
      en: 'Banda Neira National Living Labs · UNU Yogyakarta × UGM × UBN',
    },
    period: {
      id: 'Okt 2026 - Des 2026',
      en: 'Oct 2026 - Dec 2026',
    },
    duration: {
      id: '3 Bulan (MBKM 20 SKS)',
      en: '3 Months (20 Credits)',
    },
    type: 'WORK',
    logo: '/images/experience/nirana.jpg',
    photo: '/images/projects/bandanaira-live-sejarah.webp',
    bullets: {
      id: [
        'Mengembangkan modul CMS Konten Komunitas (CommunityLiteracyHub.tsx, 5 endpoint REST API, dan 6-Point Quality Checklist) pada platform produksi Banda Smart Tourism (bandanaira.cloud) serta merancang integrasi Perpustakaan Digital bersama Prodi Sejarah Universitas Banda Naira (UBN).',
        'Melaksanakan pemetaan lapangan lintas 6 pulau (Neira, Banda Besar/Lonthoir, Pulau Ay, Pulau Syahrir, Pulau Hatta, dan Pulau Rhun), mencakup survei kualitas jaringan telekomunikasi, pengambilan foto panorama 360 derajat, dan pendaftaran jalur lokal ke Google Maps.',
        'Menyelenggarakan edukasi Literasi Internet Positif bagi siswa SD Kecil Pulau Syahrir, mendokumentasikan konservasi adat Buka Sasi Laut Pulau Hatta bersama UBN, serta mengelola kanal dokumentasi resmi @labsos.bandaneira26.',
      ],
      en: [
        'Built the Community Content Management System (CommunityLiteracyHub.tsx, 5 REST API endpoints, and a 6-Point Quality Checklist) on the production Banda Smart Tourism platform (bandanaira.cloud) and co-designed a tiered Digital Library repository with Universitas Banda Naira (UBN).',
        'Conducted multi-island field mapping across 6 islands (Neira, Banda Besar/Lonthoir, Ay, Syahrir, Hatta, and Rhun), covering cellular signal audits, 360-degree virtual tour photography, and local road mapping on Google Maps.',
        'Delivered Internet Positif digital literacy sessions at SD Kecil Pulau Syahrir, documented the Pulau Hatta Buka Sasi marine conservation harvest alongside UBN researchers, and managed official documentation channels at @labsos.bandaneira26.',
      ],
    },
  },
  {
    id: 'creativemu',
    role: {
      id: 'Web Development Intern',
      en: 'Web Development Intern',
    },
    org: {
      id: 'Creativemu Academy · Magang Industri',
      en: 'Creativemu Academy · Industry Internship',
    },
    period: {
      id: 'Feb 2026 - Sekarang',
      en: 'Feb 2026 - Present',
    },
    duration: {
      id: 'Aktif',
      en: 'Active',
    },
    type: 'WORK',
    current: true,
    logo: '/images/experience/creativemu.png',
    photo: '/images/projects/bootcamp-landing.png',
    bullets: {
      id: [
        'Mengembangkan platform web pembelajaran dan landing page interaktif untuk program intensif Laravel Bootcamp serta modernisasi situs agensi menggunakan Next.js, Laravel, Tailwind CSS, dan MySQL.',
        'Mendukung migrasi arsitektur antarmuka menuju ekosistem komponen modular berbasis Next.js App Router untuk meningkatkan performa dan maintainability.',
        'Berkolaborasi aktif dengan mentor dan tim kreatif dalam pelaporan harian, code review, manajemen repositori Git, dan deployment produksi.',
      ],
      en: [
        'Developed interactive learning platforms and high-converting landing pages for the Laravel Bootcamp program and agency web modernization using Next.js, Laravel, Tailwind CSS, and MySQL.',
        'Supported frontend architecture migration toward modular Next.js App Router components to improve performance and maintainability.',
        'Collaborated daily with mentors and creative teams on standup reporting, code reviews, Git workflows, and production deployments.',
      ],
    },
  },
  {
    id: 'nirana',
    role: {
      id: 'Fullstack & IoT Solutions Builder',
      en: 'Fullstack & IoT Solutions Builder',
    },
    org: {
      id: 'NIRANA Smart Ecosystem & BananaTech AgriTech',
      en: 'NIRANA Smart Ecosystem & BananaTech AgriTech',
    },
    period: {
      id: 'Sep 2025 - Sekarang',
      en: 'Sep 2025 - Present',
    },
    duration: {
      id: '8+ Bulan',
      en: '8+ Months',
    },
    type: 'WORK',
    logo: '/images/experience/nirana.jpg',
    photo: '/images/experience/nirana.jpg',
    bullets: {
      id: [
        'Merancang dan membangun sistem terintegrasi perangkat keras IoT (ESP32 & Python) dengan cloud Firebase dan aplikasi mobile lintas platform Flutter.',
        'Mengembangkan sistem smart food dehydrator BananaTech serta menyusun proposal inovasi teknologi pertanian cerdas & analisis biaya sensor IoT untuk Kelompok Tani Gunung Guntur 1.',
        'Mengimplementasikan sinkronisasi telemetri sensor lingkungan secara real-time dan kendali aktuator jarak jauh berlatensi rendah.',
      ],
      en: [
        'Architected and built an integrated IoT hardware (ESP32 & Python), Firebase cloud, and Flutter cross-platform mobile ecosystem.',
        'Developed the BananaTech smart food dehydrator prototype and authored smart-farming IoT feasibility proposals for Kelompok Tani Gunung Guntur 1.',
        'Implemented real-time environmental sensor telemetry synchronization and low-latency remote actuator control.',
      ],
    },
  },
  {
    id: 'kairav-imgn',
    role: {
      id: 'Full-Stack Developer & Frontend Contributor',
      en: 'Full-Stack Developer & Frontend Contributor',
    },
    org: {
      id: 'IMGN Concept & Kairav Studio',
      en: 'IMGN Concept & Kairav Studio',
    },
    period: {
      id: 'Mar 2025 - Jul 2026',
      en: 'Mar 2025 - Jul 2026',
    },
    duration: {
      id: 'Proyek Komersial & Tim',
      en: 'Commercial & Team Projects',
    },
    type: 'WORK',
    logo: '/images/projects/kairav-studio.png',
    photo: '/images/projects/imgn-concept.png',
    bullets: {
      id: [
        'Membangun IMGN Concept Web Catalog (imgnconsept-katalog.vercel.app), aplikasi katalog komersial full-stack berbasis Next.js, TypeScript, dan Supabase PostgreSQL dengan manajemen inventaris dinamis.',
        'Berkontribusi dalam tim developer Kairav Studio untuk merombak landing page serta membangun halaman Teams, Services, dan Works menggunakan Astro, GSAP, dan workflow GitHub Pull Requests.',
        'Menerapkan sistem animasi interaktif 60fps, tipografi editorial, dan skema database relasional dengan Row-Level Security (RLS).',
      ],
      en: [
        'Engineered the IMGN Concept Web Catalog (imgnconsept-katalog.vercel.app), a full-stack commercial product catalog powered by Next.js, TypeScript, and Supabase PostgreSQL.',
        'Contributed to the Kairav Studio engineering team to redesign the landing page and build the Teams, Services, and Works pages using Astro, GSAP, and GitHub Pull Request workflows.',
        'Implemented 60fps motion choreography, editorial typography, and relational database schemas secured with Row-Level Security (RLS).',
      ],
    },
  },
  {
    id: 'expertfarmer',
    role: {
      id: 'Content Creator & Digital Media Intern',
      en: 'Content Creator & Digital Media Intern',
    },
    org: {
      id: 'ExpertFarmer.id · Magang',
      en: 'ExpertFarmer.id · Internship',
    },
    period: {
      id: '2024 - 2025',
      en: '2024 - 2025',
    },
    duration: {
      id: '5 Bulan',
      en: '5 Months',
    },
    type: 'WORK',
    logo: '/images/experience/unu.png',
    photo: '/images/projects/bootcamp-landing.png',
    bullets: {
      id: [
        'Merancang dan memproduksi konten edukasi digital di bidang agrikultur modern untuk berbagai kanal media sosial dan platform edukasi.',
        'Melakukan dokumentasi lapangan melalui fotografi dan videografi serta menyunting video edukasi/promosi menggunakan Adobe Premiere Pro dan CapCut.',
        'Berkolaborasi dengan tim kreatif untuk menerjemahkan topik teknis pertanian menjadi komunikasi visual yang menarik dan mudah dipahami masyarakat.',
      ],
      en: [
        'Planned and produced educational digital content focused on modern agriculture across social and learning platforms.',
        'Conducted field documentation via photography and videography, and edited educational/promotional videos using Adobe Premiere Pro and CapCut.',
        'Collaborated with the creative team to translate technical agricultural topics into engaging visual storytelling.',
      ],
    },
  },
  {
    id: 'bps-se2026',
    role: {
      id: 'Petugas Lapangan / Pencacah Data & Periset Sistem Data',
      en: 'Field Data Enumerator & Data Systems Researcher',
    },
    org: {
      id: 'Badan Pusat Statistik (BPS) · Sensus Ekonomi & StatProv',
      en: 'Statistics Indonesia (BPS) · Economic Census & StatProv',
    },
    period: {
      id: '2026',
      en: '2026',
    },
    duration: {
      id: 'Operasi Lapangan',
      en: 'Field Operations',
    },
    type: 'WORK',
    logo: '/images/experience/unu.png',
    photo: '/images/projects/bootcamp-landing.png',
    bullets: {
      id: [
        'Melaksanakan pengumpulan, pencacahan, dan validasi data lapangan melalui wawancara langsung dengan puluhan responden pelaku usaha sesuai standar metodologi statistik.',
        'Memetakan tantangan integritas data di sektor publik yang kemudian melahirkan inovasi prototipe StatProv (sistem verifikasi keaslian dataset berbasis hash SHA-256).',
      ],
      en: [
        'Conducted field data collection, enumeration, and validation through direct interviews with business respondents following strict statistical methodology.',
        'Identified public-sector data integrity challenges firsthand, inspiring the creation of StatProv (a SHA-256 cryptographic dataset provenance prototype).',
      ],
    },
  },
  {
    id: 'unu-jogja',
    role: {
      id: 'Staf Multimedia & Mahasiswa S1 Informatika',
      en: 'Multimedia Staff & Informatics Undergraduate',
    },
    org: {
      id: 'HMP Informatika · Universitas Nahdlatul Ulama Yogyakarta',
      en: 'HMP Informatika · Universitas Nahdlatul Ulama Yogyakarta',
    },
    period: {
      id: 'Sep 2023 - Sekarang',
      en: 'Sep 2023 - Present',
    },
    duration: {
      id: '3 Tahun',
      en: '3 Years',
    },
    type: 'ORGANIZATION',
    current: true,
    logo: '/images/experience/unu.png',
    photo: '/images/reyhan-portrait.png',
    bullets: {
      id: [
        'Menjabat sebagai Staf Multimedia di Himpunan Mahasiswa Informatika (HMP Informatika) UNU Yogyakarta (2024–Sekarang), bertanggung jawab atas identitas visual, desain publikasi seminar/workshop, dan dokumentasi kegiatan akademik.',
        'Aktif membangun proyek riset terapan (KAI-SIPKP, BioLearn, MasjidFlow, StatProv, SignToVoice, Sistem Informasi Desa) dengan capaian akademik IPK 3.75 / 4.00.',
        'Mewakili nama Universitas Nahdlatul Ulama Yogyakarta (UNUYO) dalam ajang nasional seperti PyCon APAC 2024, BlueSense Hackathon, dan Pemenang 6 Terbaik Sayembara Desain Logo HUT ke-425 Kabupaten Tegal.',
      ],
      en: [
        'Serving as Multimedia Staff at the Informatics Student Association (HMP Informatika) at UNU Yogyakarta (2024–Present), leading visual branding, seminar/workshop promotional design, and event documentation.',
        'Actively engineering applied software projects (KAI-SIPKP, BioLearn, MasjidFlow, StatProv, SignToVoice, Village Information System) while maintaining a 3.75 / 4.00 GPA.',
        'Represented Universitas Nahdlatul Ulama Yogyakarta (UNUYO) in national events including PyCon APAC 2024, BlueSense Hackathon, and winning Top 6 in the 425th Tegal Regency Anniversary Logo Competition.',
      ],
    },
  },
];

export const AWARDS_AND_PUBLICATIONS: PublicationAwardItem[] = [
  {
    id: 'labsos-nasional-banda-2026',
    title: {
      id: 'Delegasi Terpilih Laboratorium Sosial (Labsos) Nasional 2026: Kepulauan Banda Neira',
      en: 'Selected National Delegate: 2026 Banda Neira Living Labs (National Social Laboratory)',
    },
    issuer: {
      id: 'DPM Labsos UNU Yogyakarta × Living Labs FISIPOL UGM × Universitas Banda Naira',
      en: 'UNU Yogyakarta DPM Labsos × UGM FISIPOL Living Labs × Universitas Banda Naira',
    },
    year: '2026',
    category: {
      id: 'Pengabdian & Riset Nasional 20 SKS',
      en: 'National Applied Research & Community Program',
    },
    badge: {
      id: 'Tim NIRANA · 6 Pulau Maluku Tengah',
      en: 'Team NIRANA · 6 Islands, Central Maluku',
    },
    summary: {
      id: 'Terpilih sebagai salah satu dari 9 mahasiswa delegasi lintas fakultas UNU Yogyakarta dalam kolaborasi konsorsium 5 universitas di Kepulauan Banda Neira, menghasilkan platform bandanaira.cloud, peta jaringan 3T, dan dokumentasi riset 17 tokoh pemangku kepentingan.',
      en: 'Selected among 9 cross-faculty delegates from UNU Yogyakarta in a 5-university consortium in the Banda Islands, shipping bandanaira.cloud, 3T telecom infrastructure maps, and field research across 17 local stakeholders.',
    },
    url: 'https://bandanaira.cloud/',
    sourceLabel: 'bandanaira.cloud',
  },
  {
    id: 'hut-tegal-425',
    title: {
      id: 'Pemenang 6 Terbaik Sayembara Desain Logo HUT ke-425 Kabupaten Tegal ("Tegal Luwih Apik")',
      en: 'Top 6 Winner — 425th Tegal Regency Anniversary Logo Design Competition ("Tegal Luwih Apik")',
    },
    issuer: {
      id: 'Pemerintah Kabupaten Tegal & Dinas Kominfo Kab. Tegal',
      en: 'Government of Tegal Regency & Dept. of Communications and Informatics',
    },
    year: '2025',
    category: {
      id: 'Penghargaan & Sayembara Nasional',
      en: 'National Competition & Award',
    },
    badge: {
      id: 'Top 6 Pemenang Nasional (UNUYO)',
      en: 'Top 6 National Winner (UNUYO)',
    },
    summary: {
      id: 'Terpilih sebagai salah satu dari 6 pemenang karya terbaik tingkat nasional dari ratusan peserta umum dalam sayembara logo resmi Hari Jadi ke-425 Kabupaten Tegal bertema "Tegal Luwih Apik", membawa nama civitas akademika Universitas Nahdlatul Ulama Yogyakarta (UNUYO).',
      en: 'Selected among the top 6 national winners out of hundreds of open participants in the official 425th Tegal Regency Anniversary Logo Competition ("Tegal Luwih Apik"), representing Universitas Nahdlatul Ulama Yogyakarta (UNUYO).',
    },
    url: 'https://jateng.tribunnews.com',
    sourceLabel: 'Tribunnews Jateng / JatengNews / AyoTegal',
  },
  {
    id: 'bluesense-hackathon',
    title: {
      id: 'Pengembang Antarmuka Full-Stack — BlueSense Platform (Blockchain & Web3 Hackathon)',
      en: 'Full-Stack UI Developer — BlueSense Platform (Blockchain & Web3 Hackathon)',
    },
    issuer: {
      id: 'Kompetisi Hackathon Web3 & Kolaborasi Tim Rekayasa',
      en: 'Web3 Blockchain Hackathon & Engineering Team',
    },
    year: '2026',
    category: {
      id: 'Kompetisi Hackathon & Prototyping Cepat',
      en: 'Hackathon & Rapid Prototyping',
    },
    badge: {
      id: 'Web3 UI & Next.js Hackathon',
      en: 'Web3 UI & Next.js Hackathon',
    },
    summary: {
      id: 'Merancang dan mengimplementasikan arsitektur komponen frontend modular berbasis Next.js, TypeScript, dan Tailwind CSS dengan integrasi antarmuka Web3 di bawah tenggat kompetisi yang ketat.',
      en: 'Designed and implemented modular frontend component architecture using Next.js, TypeScript, and Tailwind CSS with Web3 UI integration under strict hackathon deadlines.',
    },
    url: 'https://github.com/Reyyy-05',
    sourceLabel: 'Profil GitHub & Dokumentasi Proyek',
  },
  {
    id: 'pycon-apac-2024',
    title: {
      id: 'Delegasi & Peserta Konferensi Internasional — Python Conference (PyCon) APAC 2024',
      en: 'Conference Delegate & Participant — Python Conference (PyCon) APAC 2024',
    },
    issuer: {
      id: 'Python ID & PyCon Asia-Pacific Organizing Committee · Yogyakarta',
      en: 'Python ID & PyCon Asia-Pacific Organizing Committee · Yogyakarta',
    },
    year: '2024',
    category: {
      id: 'Konferensi Internasional & Ekosistem Open-Source',
      en: 'International Conference & Open-Source',
    },
    badge: {
      id: 'PyCon APAC Yogyakarta',
      en: 'PyCon APAC Yogyakarta',
    },
    summary: {
      id: 'Berpartisipasi aktif dalam konferensi tahunan komunitas Python se-Asia Pasifik di Yogyakarta, mendalami rekayasa perangkat lunak Python, Data Science, kecerdasan buatan (MediaPipe/OpenCV), dan integrasi mikro-sistem IoT.',
      en: 'Participated in the premier Asia-Pacific Python community conference in Yogyakarta, exploring Python software engineering, Data Science, Computer Vision AI, and IoT micro-systems.',
    },
    url: 'https://id.pycon.org',
    sourceLabel: 'PyCon APAC Official Website',
  },
  {
    id: 'smart-iot-statprov-research',
    title: {
      id: 'Inovasi Riset Terapan: Protokol Integritas Data StatProv & AgriTech IoT (NIRANA / BananaTech)',
      en: 'Applied Research: StatProv Data Provenance Protocol & Smart AgriTech IoT (NIRANA / BananaTech)',
    },
    issuer: {
      id: 'Riset Informatika UNU Yogyakarta & Kelompok Tani Gunung Guntur 1',
      en: 'UNU Yogyakarta Informatics Research & Kelompok Tani Gunung Guntur 1',
    },
    year: '2025 — 2026',
    category: {
      id: 'Riset Rekayasa Perangkat Lunak & IoT',
      en: 'Software & IoT Applied Research',
    },
    badge: {
      id: 'SHA-256 Provenance & ESP32 IoT',
      en: 'SHA-256 Provenance & ESP32 IoT',
    },
    summary: {
      id: 'Pengembangan protokol verifikasi keaslian dataset publik berbasis hash kriptografis SHA-256 (StatProv) serta rancang bangun telemetri sensor mikrokontroler ESP32 dan proposal inovasi pertanian cerdas.',
      en: 'Engineered a cryptographic SHA-256 public dataset verification protocol (StatProv) alongside ESP32 microcontroller sensor telemetry and smart-farming implementation proposals.',
    },
    url: 'https://github.com/Reyyy-05/StatProv',
    sourceLabel: 'Repositori Riset StatProv & NIRANA',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'bandanaira-cloud',
    number: '01',
    title: 'Banda Smart Tourism (bandanaira.cloud)',
    role: { id: 'CMS Developer & Content Manager', en: 'CMS Developer & Content Manager' },
    period: { id: 'Okt 2026 - Des 2026', en: 'Oct 2026 - Dec 2026' },
    summary: {
      id: 'Platform digital terpadu Kepulauan Banda (Living Labs 2026) yang menghubungkan peta wisata sejarah 4A, CMS kontribusi artikel warga, integrasi repositori riset Universitas Banda Naira, serta ketertelusuran rantai pasok rempah.',
      en: 'Integrated Banda Islands digital platform (2026 Living Labs) uniting a 4A heritage tourism map, community article CMS, Universitas Banda Naira research repository, and spice supply-chain traceability.',
    },
    problem: {
      id: 'Informasi situs sejarah, potensi wisata lintas pulau, dan arsip riset lokal Kepulauan Banda sebelumnya tersebar tanpa satu pintu akses yang mudah dikelola oleh akademisi maupun masyarakat setempat di tengah kondisi jaringan 3T.',
      en: 'Historical records, multi-island tourism data, and local academic research in the Banda Islands were fragmented without a unified portal manageable by local scholars and communities under 3T connectivity constraints.',
    },
    solution: {
      id: 'Mengembangkan ekosistem full-stack berbasis FastAPI, React 18, TypeScript, dan PostgreSQL/PostGIS dengan pemisahan 10 peran akses (Domain Blockchain Rantai Pasok vs Domain Non-Blockchain Smart Tourism & CMS Warga) serta optimasi PWA ringan untuk koneksi kepulauan.',
      en: 'Engineered a full-stack ecosystem using FastAPI, React 18, TypeScript, and PostgreSQL/PostGIS with strict 10-role access separation (Supply-Chain Blockchain vs Smart Tourism & Community CMS) and lightweight PWA caching for island networks.',
    },
    features: {
      id: [
        'Community Literacy Hub & CMS artikel sejarah-budaya warga dilengkapi 6-Point Quality Checklist dan moderasi terverifikasi.',
        'Pemetaan geospasial situs cagar budaya dan fasilitas pariwisata 4A lintas enam pulau berbasis PostGIS.',
        'Rancangan integrasi Perpustakaan Digital skripsi Prodi Sejarah UBN (skema akses bertingkat abstrak publik vs naskah penuh).',
        'Katalog UMKM lokal, pemetaan kualitas sinyal 3T, dan aset panorama 360 derajat untuk tur virtual.',
      ],
      en: [
        'Community Literacy Hub & local heritage article CMS with a 6-Point Quality Checklist and verified moderation workflow.',
        'PostGIS geospatial mapping covering cultural heritage landmarks and 4A tourism amenities across six islands.',
        'Tiered Digital Library integration blueprint for Universitas Banda Naira History theses (public abstracts vs campus full-text).',
        'Local MSME directory, 3T cellular signal mapping, and 360-degree panorama assets for virtual tours.',
      ],
    },
    cover: '/images/projects/bandanaira-live-wisata.webp',
    gallery: [
      '/images/projects/bandanaira-live-wisata.webp',
      '/images/projects/bandanaira-live-sejarah.webp',
      '/images/projects/bandanaira-live-peta.webp',
      '/images/projects/bandanaira-live-hero.webp',
    ],
    urlDisplay: 'bandanaira.cloud',
    liveUrl: 'https://bandanaira.cloud/',
    repoUrl: 'https://github.com/Syahidlahmady/Bandanaira.com',
    tech: [
      { name: 'React', icon: '/skills/react.webp' },
      { name: 'TypeScript', icon: '/skills/typescript.webp' },
      { name: 'FastAPI', icon: '/skills/fastapi.webp' },
      { name: 'Python', icon: '/skills/python.webp' },
      { name: 'PostgreSQL', icon: '/skills/postgresql.webp' },
      { name: 'Docker', icon: '/skills/docker.svg' },
    ],
  },
  {
    slug: 'serenade-bandaneira',
    number: '02',
    title: 'Serenade Banda Neira: Espresso & Bistro',
    role: { id: 'Web Designer & Frontend Engineer', en: 'Web Designer & Frontend Engineer' },
    period: { id: 'Nov 2026 - Des 2026', en: 'Nov 2026 - Dec 2026' },
    summary: {
      id: 'Website resmi Serenade Food & Beverage (@official.serenade), bar espresso senja dan bistro rempah pala di Dwi Warna, Banda Neira dengan tipografi editorial, dukungan PWA, dan optimasi SEO lokal.',
      en: 'Official web showcase for Serenade Food & Beverage (@official.serenade), an evening espresso bar and nutmeg bistro in Dwi Warna, Banda Neira featuring editorial typography, PWA support, and local SEO.',
    },
    problem: {
      id: 'Pelaku usaha kuliner dan hospitality unggulan di Banda Neira membutuhkan kehadiran web yang cepat diakses di jaringan pulau terbatas sekaligus mempresentasikan menu khas pala, jam operasional, dan karakter ruang dengan kuat.',
      en: 'Flagship hospitality businesses in Banda Neira needed a fast-loading web presence resilient on low-bandwidth island connections while showcasing signature nutmeg drinks, dining hours, and atmosphere.',
    },
    solution: {
      id: 'Membangun situs statis ringan tanpa beban framework berat menggunakan HTML5 semantik, CSS modern, JavaScript modular, aset WebP terkompresi, manifest PWA, serta struktur metadata Schema.org dan strategi konten Instagram.',
      en: 'Crafted a zero-bloat static web experience using semantic HTML5, modern CSS, modular JavaScript, compressed WebP assets, PWA manifest, Schema.org metadata, and a paired Instagram discovery strategy.',
    },
    features: {
      id: [
        'Tipografi editorial (Archivo, Instrument Serif, JetBrains Mono) dan palet warna hangat khas espresso senja Banda.',
        'Arsitektur ultra-ringan dengan aset visual WebP, PWA webmanifest, sitemap.xml, dan robots.txt siap produksi.',
        'Katalog menu interaktif minuman kopi, olahan pala khas Banda, serta informasi lokasi dan jam buka harian.',
        'Dilengkapi dokumen DESIGN.md dan panduan SEO serta strategi integrasi akun @official.serenade.',
      ],
      en: [
        'Editorial typography pairing (Archivo, Instrument Serif, JetBrains Mono) with a warm evening espresso palette.',
        'Ultra-lightweight delivery with compressed WebP media, PWA manifest, sitemap.xml, and robots.txt.',
        'Interactive showcase for espresso drinks, signature Banda nutmeg beverages, bistro plates, and operating hours.',
        'Paired with DESIGN.md guidelines and an SEO plus Instagram growth playbook for @official.serenade.',
      ],
    },
    cover: '/images/projects/serenade-live-hero.webp',
    gallery: [
      '/images/projects/serenade-live-hero.webp',
      '/images/projects/serenade-live-menu.webp',
      '/images/projects/serenade-cup-3d.webp',
    ],
    urlDisplay: 'serenade-weld.vercel.app',
    liveUrl: 'https://serenade-weld.vercel.app/',
    repoUrl: 'https://github.com/Reyyy-05/serenade',
    tech: [
      { name: 'HTML', icon: '/skills/html5.webp' },
      { name: 'CSS', icon: '/skills/css.webp' },
      { name: 'JavaScript', icon: '/skills/javascript.webp' },
      { name: 'Figma', icon: '/skills/figma.webp' },
      { name: 'Git', icon: '/skills/git.webp' },
    ],
  },
  {
    slug: 'yojek-banda',
    number: '03',
    title: 'YOJEK: Archipelago Mobility Platform',
    role: { id: 'Product Researcher & Full-Stack Engineer', en: 'Product Researcher & Full-Stack Engineer' },
    period: { id: 'Nov 2026 - Des 2026', en: 'Nov 2026 - Dec 2026' },
    summary: {
      id: 'Platform monorepo dan basis data riset 11 pulau untuk menjembatani transportasi ojek-perahu antar pulau, ketersediaan warung makan, dan kesenjangan QRIS-tunai di Kepulauan Banda.',
      en: 'Monorepo platform and 11-island research database addressing fragmented inter-island boat/ojek transport, unpredictable eatery hours, and the QRIS-to-cash gap in the Banda Islands.',
    },
    problem: {
      id: 'Di Kepulauan Banda tidak ada layanan ride-hailing nasional, tarif ojek dan sewa perahu antar pulau tidak terstandar, jam buka warung sulit ditebak, serta wisatawan sering terkendala transaksi QRIS versus uang tunai.',
      en: 'National ride-hailing apps do not operate in Banda Neira; inter-island boat and ojek fares lack transparency, local eatery hours fluctuate with supply ships, and visitors face a cash-versus-QRIS payment gap.',
    },
    solution: {
      id: 'Merancang monorepo @yojek/web (React 18, Vite, TypeScript) dan @yojek/api (Fastify 5, PostgreSQL/PGlite, Zod, Docker) yang ditopang basis data riset operasional lapangan meliputi geografi 18 negeri, jadwal transportasi maritim, hingga aspek keselamatan KSOP.',
      en: 'Architected the @yojek/web (React 18, Vite, TypeScript) and @yojek/api (Fastify 5, PostgreSQL/PGlite, Zod, Docker) monorepo grounded in field research across 18 villages, maritime routes, and KSOP safety compliance.',
    },
    features: {
      id: [
        'Arsitektur monorepo terpisah antara frontend Vite/React dan backend REST API Fastify 5 bervalidasi skema Zod.',
        'Dukungan migrasi database PostgreSQL/PGlite, skrip impor survei lapangan, serta security secret-scan otomatis.',
        'Basis data riset mendalam mencakup matriks tarif perahu ketinting/speedboat, ojek darat, UMKM, dan kalender cuaca BMKG.',
        'Siap containerisasi Docker dengan pengujian otomatis unit dan integrasi untuk API maupun antarmuka web.',
      ],
      en: [
        'Clean monorepo split between a Vite/React frontend and a Zod-validated Fastify 5 REST API backend.',
        'PostgreSQL and PGlite database migrations, field survey import scripts, and automated secret-scanning hooks.',
        'Deep field research database covering ketinting/speedboat fares, land transport, local eateries, and BMKG sea-state calendars.',
        'Dockerized setup backed by automated API and web interface test suites.',
      ],
    },
    cover: '/images/projects/yojek-pelabuhan.jpg',
    gallery: [
      '/images/projects/yojek-pelabuhan.jpg',
      '/images/projects/yojek-dermaga.jpg',
    ],
    urlDisplay: 'github.com/Reyyy-05/yojek',
    repoUrl: 'https://github.com/Reyyy-05/yojek',
    tech: [
      { name: 'React', icon: '/skills/react.webp' },
      { name: 'TypeScript', icon: '/skills/typescript.webp' },
      { name: 'Node.js', icon: '/skills/nodedotjs.webp' },
      { name: 'PostgreSQL', icon: '/skills/postgresql.webp' },
      { name: 'Docker', icon: '/skills/docker.svg' },
      { name: 'Git', icon: '/skills/git.webp' },
    ],
  },
  {
    slug: 'desa-cawitali',
    number: '04',
    title: 'Website Resmi Desa Cawitali',
    role: { id: 'Full-Stack Web Developer', en: 'Full-Stack Web Developer' },
    period: { id: 'Sep 2026', en: 'Sep 2026' },
    summary: {
      id: 'Portal informasi publik, layanan administrasi digital, potensi wisata alam kaki Gunung Slamet, dan transparansi APBDes untuk Desa Cawitali, Kabupaten Tegal berbasis Next.js 16 dan React 19.',
      en: 'Official civic portal for Desa Cawitali, Tegal delivering public information, digital resident services, Mount Slamet nature tourism, and APBDes budget transparency on Next.js 16 and React 19.',
    },
    problem: {
      id: 'Masyarakat desa dan perantau membutuhkan kanal digital resmi yang cepat, informatif, dan transparan untuk mengakses profil pemerintahan desa, layanan surat, potensi wisata, serta rincian anggaran APBDes.',
      en: 'Village residents and diaspora needed a fast, official digital channel to access governance profiles, administrative procedures, local tourism highlights, and transparent APBDes budget reports.',
    },
    solution: {
      id: 'Membangun ulang arsitektur portal desa modern menggunakan Next.js 16, React 19, TypeScript, Tailwind CSS v4, dan elemen visual Three.js yang dirancang berdasarkan riset langsung kondisi wilayah Desa Cawitali, Kecamatan Bumijawa.',
      en: 'Engineered a modern village web portal with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Three.js visuals informed by direct local research in Desa Cawitali, Bumijawa.',
    },
    features: {
      id: [
        'Halaman profil pemerintahan desa, struktur perangkat desa, dan transparansi data APBDes yang mudah dibaca warga.',
        'Etalase potensi wisata alam dataran tinggi Bumijawa dan komoditas pertanian unggulan desa.',
        'Dibangun dengan stack modern Next.js 16 App Router, React 19, Tailwind CSS v4, dan optimasi SEO/OpenGraph.',
        'Dilengkapi dokumentasi arsitektur lengkap (ARCHITECTURE.md, riset wilayah, dan panduan pengelolaan).',
      ],
      en: [
        'Village governance profiles, official directory, and citizen-friendly APBDes budget transparency views.',
        'Showcase of Bumijawa highland nature tourism and key local agricultural commodities.',
        'Built on Next.js 16 App Router, React 19, Tailwind CSS v4, and SEO/OpenGraph metadata.',
        'Accompanied by complete architecture docs, local field research notes, and maintenance guides.',
      ],
    },
    cover: '/images/projects/desa-cawitali.webp',
    gallery: [
      '/images/projects/desa-cawitali.webp',
      '/images/projects/desa-cawitali-hero.webp',
    ],
    urlDisplay: 'github.com/Reyyy-05/cawitali',
    repoUrl: 'https://github.com/Reyyy-05/cawitali',
    tech: [
      { name: 'Next.js', icon: '/skills/nextdotjs.webp', invertDark: true },
      { name: 'React', icon: '/skills/react.webp' },
      { name: 'TypeScript', icon: '/skills/typescript.webp' },
      { name: 'Tailwind CSS', icon: '/skills/tailwindcss.webp' },
      { name: 'Git', icon: '/skills/git.webp' },
    ],
  },
  {
    slug: 'nirana-iot',
    number: '05',
    title: 'NIRANA: Smart IoT & Mobile Ecosystem',
    role: { id: 'Fullstack & IoT Developer', en: 'Fullstack & IoT Developer' },
    period: { id: 'Sep 2025 — Sekarang', en: 'Sep 2025 — Present' },
    summary: {
      id: 'Ekosistem pintar berbasis IoT dan aplikasi mobile Flutter untuk pemantauan telemetri sensor secara real-time serta kendali perangkat otomatis.',
      en: 'Smart IoT and Flutter mobile ecosystem for real-time sensor telemetry monitoring and automated hardware control.',
    },
    problem: {
      id: 'Pemantauan perangkat fisik di lapangan sering kali masih dilakukan secara manual dan terpisah-pisah, sehingga menyulitkan pengguna untuk memantau kondisi lingkungan secara real-time maupun merespons anomali dengan cepat.',
      en: 'Field hardware monitoring is often fragmented and manual, making it difficult for operators to track environmental metrics in real time or respond quickly to anomalies.',
    },
    solution: {
      id: 'NIRANA mengintegrasikan node sensor berbasis ESP32 dengan cloud Firebase dan aplikasi mobile Flutter, menghadirkan dashboard telemetri instan, notifikasi cerdas, dan kendali aktuator jarak jauh dalam satu genggaman.',
      en: 'NIRANA bridges ESP32 sensor nodes with Firebase cloud sync and a Flutter mobile app, delivering instant telemetry dashboards, smart alerts, and remote actuator control in one unified interface.',
    },
    features: {
      id: [
        'Streaming data sensor real-time dari mikrokontroler ESP32 ke cloud Firebase.',
        'Antarmuka aplikasi mobile lintas platform (Android & iOS) berbasis Flutter.',
        'Kontrol aktuator jarak jauh dan penjadwalan otomatisasi perangkat.',
        'Riwayat log telemetri dan indikator status koneksi perangkat secara langsung.',
      ],
      en: [
        'Real-time sensor telemetry streaming from ESP32 microcontrollers to Firebase.',
        'Cross-platform mobile application (Android & iOS) engineered with Flutter.',
        'Low-latency remote actuator switching and automated device scheduling.',
        'Historical telemetry logs and live hardware connectivity health indicators.',
      ],
    },
    cover: '/images/experience/nirana.jpg',
    gallery: [
      '/images/experience/nirana.jpg',
      '/images/projects/imgn-concept.png',
      '/images/projects/kairav-studio.png',
    ],
    urlDisplay: 'github.com/Reyyy-05/nirana-iot',
    repoUrl: 'https://github.com/Reyyy-05',
    tech: [
      { name: 'Flutter', icon: '/skills/flutter.svg' },
      { name: 'Dart', icon: '/skills/dart.svg' },
      { name: 'Firebase', icon: '/skills/firebase.svg' },
      { name: 'ESP32', icon: '/skills/espressif.svg' },
      { name: 'C++', icon: '/skills/cplusplus.webp' },
      { name: 'Git', icon: '/skills/git.webp' },
    ],
  },
  {
    slug: 'creativemu-bootcamp',
    number: '06',
    title: 'Creativemu: Laravel Bootcamp Platform',
    role: { id: 'Web Development Intern', en: 'Web Development Intern' },
    period: { id: 'Feb 2026 — Sekarang', en: 'Feb 2026 — Present' },
    summary: {
      id: 'Platform landing page dan manajemen program intensif Laravel Bootcamp di Creativemu Academy yang dirancang untuk konversi peserta dan akses kurikulum.',
      en: 'Interactive landing page and cohort management platform for Creativemu Academy’s intensive Laravel Bootcamp program.',
    },
    problem: {
      id: 'Calon peserta bootcamp membutuhkan informasi kurikulum, jadwal, portofolio alumni, dan alur pendaftaran yang jelas serta meyakinkan tanpa harus berpindah-pindah kanal komunikasi.',
      en: 'Prospective bootcamp students needed a clear, high-converting hub to explore the curriculum, mentorship schedule, alumni outcomes, and registration flow in one place.',
    },
    solution: {
      id: 'Membangun web platform responsif menggunakan Laravel, Tailwind CSS, dan MySQL dengan struktur informasi yang terarah, komponen interaktif, dan integrasi pendaftaran langsung.',
      en: 'Engineered a responsive web platform with Laravel, Tailwind CSS, and MySQL featuring structured curriculum breakdowns, interactive FAQ modules, and streamlined enrollment.',
    },
    features: {
      id: [
        'Halaman utama berkinerja tinggi dengan rincian silabus mingguan Laravel Bootcamp.',
        'Sistem manajemen konten materi, profil mentor, dan testimoni peserta.',
        'Desain responsif mobile-first dengan Tailwind CSS dan interaksi modern.',
        'Integrasi alur pendaftaran dan konsultasi peserta langsung ke tim akademik.',
      ],
      en: [
        'High-converting landing page showcasing week-by-week Laravel Bootcamp syllabus.',
        'Dynamic modules for mentor profiles, student showcases, and program tiers.',
        'Mobile-first responsive layout crafted with Tailwind CSS and smooth transitions.',
        'Integrated registration and academic consultation flow.',
      ],
    },
    cover: '/images/projects/bootcamp-landing.png',
    gallery: [
      '/images/projects/bootcamp-landing.png',
      '/images/projects/kairav-studio.png',
    ],
    urlDisplay: 'creativemu.id/laravel-bootcamp',
    liveUrl: 'https://github.com/Reyyy-05/landingpage_bootcamp',
    repoUrl: 'https://github.com/Reyyy-05/landingpage_bootcamp',
    tech: [
      { name: 'Laravel', icon: '/skills/laravel.webp' },
      { name: 'PHP', icon: '/skills/php.svg' },
      { name: 'MySQL', icon: '/skills/mysql.webp' },
      { name: 'Tailwind CSS', icon: '/skills/tailwindcss.webp' },
      { name: 'JavaScript', icon: '/skills/javascript.webp' },
      { name: 'Git', icon: '/skills/git.webp' },
    ],
  },
  {
    slug: 'kairav-studio',
    number: '07',
    title: 'Kairav Studio: Creative Digital Agency',
    role: { id: 'Frontend Developer', en: 'Frontend Developer' },
    period: { id: 'Mei 2025 — Agu 2025', en: 'May 2025 — Aug 2025' },
    summary: {
      id: 'Website showcase agensi kreatif digital dengan pendekatan tipografi editorial, transisi halus, dan tata letak portofolio interaktif.',
      en: 'Digital creative agency showcase featuring editorial typography, fluid motion transitions, and interactive portfolio layouts.',
    },
    problem: {
      id: 'Agensi kreatif membutuhkan representasi visual di web yang tidak terasa seperti template korporat kaku, melainkan mampu menunjukkan kualitas eksekusi desain sejak detik pertama halaman dibuka.',
      en: 'Creative studios need a web presence that breaks away from rigid corporate templates and immediately demonstrates design craftsmanship upon arrival.',
    },
    solution: {
      id: 'Merancang dan mengimplementasikan pengalaman web bergaya editorial menggunakan Next.js, TypeScript, dan Tailwind CSS dengan fokus pada hirarki tipografi dan performa animasi 60fps.',
      en: 'Designed and built an editorial web experience with Next.js, TypeScript, and Tailwind CSS focused on bold typographic hierarchy and 60fps micro-interactions.',
    },
    features: {
      id: [
        'Tata letak grid editorial dengan tipografi kontras tinggi.',
        'Galeri karya interaktif dengan efek hover dan pratinjau proyek.',
        'Optimasi gambar dan skor Core Web Vitals tinggi di perangkat mobile & desktop.',
      ],
      en: [
        'Editorial grid system with high-contrast display typography.',
        'Interactive work showcase with smooth hover reveals and project previews.',
        'Optimized asset delivery and strong Core Web Vitals across desktop and mobile.',
      ],
    },
    cover: '/images/projects/kairav-studio.png',
    gallery: [
      '/images/projects/kairav-studio.png',
      '/images/projects/imgn-concept.png',
    ],
    urlDisplay: 'kairav.studio',
    liveUrl: 'https://github.com/ilhamkrnwan/kairav.studio',
    repoUrl: 'https://github.com/ilhamkrnwan/kairav.studio',
    tech: [
      { name: 'Next.js', icon: '/skills/nextdotjs.webp', invertDark: true },
      { name: 'TypeScript', icon: '/skills/typescript.webp' },
      { name: 'React', icon: '/skills/react.webp' },
      { name: 'Tailwind CSS', icon: '/skills/tailwindcss.webp' },
      { name: 'Figma', icon: '/skills/figma.webp' },
      { name: 'Vercel', icon: '/skills/vercel.webp', invertDark: true },
    ],
  },
  {
    slug: 'imgn-concept',
    number: '08',
    title: 'IMGN Concept: Commercial Web Catalog',
    role: { id: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    period: { id: 'Mei 2025 — Jul 2026', en: 'May 2025 — Jul 2026' },
    summary: {
      id: 'Aplikasi katalog web komersial full-stack untuk lini produk modifikasi motor dengan pencarian instan, manajemen inventaris dinamis, dan database relasional Supabase PostgreSQL.',
      en: 'Full-stack commercial web catalog for custom motorcycle parts featuring instant search, dynamic inventory management, and a Supabase PostgreSQL relational backend.',
    },
    problem: {
      id: 'Katalog manual berbasis chat dan spreadsheet menyulitkan pelanggan mengecek ketersediaan varian suku cadang dan spesifikasi teknis secara real-time.',
      en: 'Manual chat- and spreadsheet-based product catalogs made it difficult for customers to check part availability, variants, and technical specs in real time.',
    },
    solution: {
      id: 'Membangun IMGN Concept Web Catalog menggunakan Next.js, TypeScript, dan Supabase PostgreSQL dengan Row-Level Security (RLS), filter kategori instan, dan integrasi pemesanan langsung.',
      en: 'Engineered the IMGN Concept Web Catalog with Next.js, TypeScript, and Supabase PostgreSQL featuring Row-Level Security (RLS), instant URL-synced filtering, and direct checkout flows.',
    },
    features: {
      id: [
        'Arsitektur basis data relasional PostgreSQL pada Supabase dengan Row-Level Security (RLS).',
        'Filter kategori dinamis dan sinkronisasi inventaris produk berlatensi rendah (<80ms).',
        'Galeri produk responsif dan alur pemesanan langsung terhubung ke WhatsApp admin.',
      ],
      en: [
        'Relational PostgreSQL database schema on Supabase secured with custom Row-Level Security (RLS).',
        'Instant category filtering and low-latency (<80ms) dynamic inventory synchronization.',
        'Responsive product gallery with direct SKU-linked WhatsApp checkout integration.',
      ],
    },
    cover: '/images/projects/imgn-concept.png',
    gallery: [
      '/images/projects/imgn-concept.png',
      '/images/projects/kairav-studio.png',
      '/images/projects/bootcamp-landing.png',
    ],
    urlDisplay: 'imgnconsept-katalog.vercel.app',
    liveUrl: 'https://imgnconsept-katalog.vercel.app',
    repoUrl: 'https://github.com/Reyyy-05/imgnconsept-katalog',
    tech: [
      { name: 'Next.js', icon: '/skills/nextdotjs.webp', invertDark: true },
      { name: 'React', icon: '/skills/react.webp' },
      { name: 'TypeScript', icon: '/skills/typescript.webp' },
      { name: 'Supabase', icon: '/skills/supabase.webp' },
      { name: 'PostgreSQL', icon: '/skills/postgresql.webp' },
      { name: 'Tailwind CSS', icon: '/skills/tailwindcss.webp' },
    ],
  },
  {
    slug: 'kai-sipkp',
    number: '09',
    title: 'KAI-SIPKP: Enterprise Complaint System',
    role: { id: 'Full-Stack Software Engineer', en: 'Full-Stack Software Engineer' },
    period: { id: 'Sep 2026', en: 'Sep 2026' },
    summary: {
      id: 'Sistem manajemen pengaduan pelanggan enterprise untuk PT KAI (Persero) dengan generator dokumen PDF resmi FR.SM/TI/033.001 otomatis, migrasi Excel, RBAC, dan audit trail.',
      en: 'Enterprise customer complaint management system for PT KAI (Persero) featuring automated FR.SM/TI/033.001 PDF generation, Excel migration, RBAC, and audit trails.',
    },
    problem: {
      id: 'Pencatatan tiket keluhan pelanggan dan penyusunan dokumen pelaporan standar FR.SM/TI/033.001 secara manual menggunakan lembar kerja rawan mengalami duplikasi, keterlambatan eskalasi, dan ketidakkonsistenan format.',
      en: 'Manual tracking of customer complaint tickets and formatting standardized FR.SM/TI/033.001 report documents via spreadsheets was prone to duplication, delayed escalation, and formatting errors.',
    },
    solution: {
      id: 'Merancang platform web enterprise berbasis Next.js, TypeScript, PostgreSQL, Prisma ORM, dan Puppeteer untuk mengotomatisasi siklus tiket pengaduan, kontrol akses berbasis peran (RBAC), impor/ekspor Excel, dan pencetakan PDF presisi.',
      en: 'Engineered an enterprise web platform with Next.js, TypeScript, PostgreSQL, Prisma ORM, and Puppeteer to automate complaint ticket lifecycles, role-based access control (RBAC), Excel migration, and pixel-accurate PDF report generation.',
    },
    features: {
      id: [
        'Generator otomatis laporan PDF resmi standar FR.SM/TI/033.001 menggunakan Puppeteer.',
        'Role-Based Access Control (RBAC) dan pencatatan jejak audit (audit trail) menyeluruh.',
        'Fitur migrasi dan sinkronisasi data massal dari/ke format Microsoft Excel.',
        'Dashboard analitik status penyelesaian tiket pengaduan pelanggan secara real-time.',
      ],
      en: [
        'Automated official FR.SM/TI/033.001 PDF report generation powered by Puppeteer.',
        'Granular Role-Based Access Control (RBAC) and comprehensive administrative audit trails.',
        'Bulk data migration and synchronization workflows for Microsoft Excel spreadsheets.',
        'Real-time analytics dashboard tracking ticket resolution SLA metrics.',
      ],
    },
    cover: '/images/projects/bootcamp-landing.png',
    gallery: [
      '/images/projects/bootcamp-landing.png',
      '/images/projects/imgn-concept.png',
    ],
    urlDisplay: 'kai-sipkp.vercel.app',
    liveUrl: 'https://kai-sipkp.vercel.app',
    repoUrl: 'https://github.com/Reyyy-05/kai-sipkp',
    tech: [
      { name: 'Next.js', icon: '/skills/nextdotjs.webp', invertDark: true },
      { name: 'TypeScript', icon: '/skills/typescript.webp' },
      { name: 'PostgreSQL', icon: '/skills/postgresql.webp' },
      { name: 'Node.js', icon: '/skills/nodedotjs.webp' },
      { name: 'Tailwind CSS', icon: '/skills/tailwindcss.webp' },
      { name: 'Vercel', icon: '/skills/vercel.webp', invertDark: true },
    ],
  },
  {
    slug: 'statprov',
    number: '10',
    title: 'StatProv: Data Provenance Protocol',
    role: { id: 'System Architect & Developer', en: 'System Architect & Developer' },
    period: { id: 'Jun 2026', en: 'Jun 2026' },
    summary: {
      id: 'Prototipe sistem verifikasi integritas dataset statistik publik melalui kalkulasi hash kriptografis SHA-256 client-side, pratinjau CSV/XLSX instan di browser, dan jejak audit.',
      en: 'Cryptographic dataset integrity verification protocol featuring client-side SHA-256 hash anchoring, in-browser CSV/XLSX previewing, and Prisma audit logs.',
    },
    problem: {
      id: 'Dataset statistik publik rawan mengalami modifikasi tidak terdeteksi saat didistribusikan lintas instansi tanpa adanya mekanisme verifikasi kriptografis mandiri.',
      en: 'Public statistical datasets are vulnerable to undetected tampering during inter-agency distribution when lacking independent cryptographic verification.',
    },
    solution: {
      id: 'Membangun portal verifikasi StatProv menggunakan Next.js, Web Crypto API (SubtleCrypto), dan Prisma ORM yang menghitung checksum SHA-256 langsung di memori browser dan mencocokkannya dengan ledger metadata resmi.',
      en: 'Built the StatProv verification portal using Next.js, Web Crypto API (SubtleCrypto), and Prisma ORM to compute SHA-256 checksums directly in browser memory and verify them against an official metadata ledger.',
    },
    features: {
      id: [
        'Kalkulasi checksum SHA-256 di sisi klien menggunakan Web Crypto API tanpa membebani server.',
        'Pratinjau struktur tabel CSV dan XLSX secara instan beserta deteksi baris/kolom.',
        'Validasi wilayah administratif dan pencatatan riwayat audit dataset dengan Prisma ORM.',
      ],
      en: [
        'Zero-upload client-side SHA-256 checksum calculation via the browser Web Crypto API.',
        'Instant in-browser CSV and XLSX table preview with automated row and column inspection.',
        'Administrative region validation and dataset audit history powered by Prisma ORM.',
      ],
    },
    cover: '/images/projects/kairav-studio.png',
    gallery: [
      '/images/projects/kairav-studio.png',
      '/images/projects/bootcamp-landing.png',
    ],
    urlDisplay: 'github.com/Reyyy-05/StatProv',
    repoUrl: 'https://github.com/Reyyy-05/StatProv',
    tech: [
      { name: 'Next.js', icon: '/skills/nextdotjs.webp', invertDark: true },
      { name: 'TypeScript', icon: '/skills/typescript.webp' },
      { name: 'SQLite', icon: '/skills/sqlite.svg' },
      { name: 'Tailwind CSS', icon: '/skills/tailwindcss.webp' },
      { name: 'Git', icon: '/skills/git.webp' },
    ],
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'TypeScript',
    category: { id: 'Bahasa Pemrograman', en: 'Programming Languages' },
    icon: '/skills/typescript.webp',
    color: '#3178C6',
    desc: {
      id: 'Bahasa utama untuk membangun aplikasi web full-stack yang type-safe dengan Next.js dan Node.js.',
      en: 'Primary language for building type-safe full-stack web applications with Next.js and Node.js.',
    },
  },
  {
    name: 'JavaScript',
    category: { id: 'Bahasa Pemrograman', en: 'Programming Languages' },
    icon: '/skills/javascript.webp',
    color: '#F7DF1E',
    desc: {
      id: 'Digunakan untuk pengembangan web interaktif, manipulasi DOM, Canvas/WebGL, dan ekosistem Node.js.',
      en: 'Used across interactive web development, DOM/Canvas scripting, and the Node.js ecosystem.',
    },
  },
  {
    name: 'PHP',
    category: { id: 'Bahasa Pemrograman', en: 'Programming Languages' },
    icon: '/skills/php.svg',
    color: '#777BB4',
    desc: {
      id: 'Digunakan untuk pengembangan aplikasi backend dan platform web bersama ekosistem Laravel.',
      en: 'Used for backend web engineering and full-featured web platforms within the Laravel ecosystem.',
    },
  },
  {
    name: 'Dart',
    category: { id: 'Bahasa Pemrograman', en: 'Programming Languages' },
    icon: '/skills/dart.svg',
    color: '#0175C2',
    desc: {
      id: 'Bahasa pemrograman untuk membangun aplikasi mobile lintas platform bersama Flutter.',
      en: 'Programming language used to build cross-platform mobile applications with Flutter.',
    },
  },
  {
    name: 'Python',
    category: { id: 'Bahasa Pemrograman', en: 'Programming Languages' },
    icon: '/skills/python.webp',
    color: '#3776AB',
    desc: {
      id: 'Digunakan untuk otomasi skrip, pemrosesan data, layanan API FastAPI, dan integrasi IoT.',
      en: 'Used for scripting, data processing, FastAPI backend services, and IoT telemetry pipelines.',
    },
  },
  {
    name: 'C++',
    category: { id: 'Bahasa Pemrograman', en: 'Programming Languages' },
    icon: '/skills/cplusplus.webp',
    color: '#00599C',
    desc: {
      id: 'Digunakan untuk pemrograman firmware mikrokontroler ESP32/Arduino dan algoritma struktur data.',
      en: 'Used for programming ESP32/Arduino microcontroller firmware and core algorithms.',
    },
  },
  {
    name: 'HTML',
    category: { id: 'Frontend', en: 'Frontend' },
    icon: '/skills/html5.webp',
    color: '#E34F26',
    desc: {
      id: 'Fondasi markup semantik dan aksesibilitas (WAI-ARIA) untuk seluruh antarmuka web.',
      en: 'Semantic markup and WAI-ARIA accessibility foundation across all web interfaces.',
    },
  },
  {
    name: 'CSS',
    category: { id: 'Frontend', en: 'Frontend' },
    icon: '/skills/css.webp',
    color: '#663399',
    desc: {
      id: 'Tata letak modern dengan CSS Grid, Container Queries, View Transitions, dan animasi 3D.',
      en: 'Modern styling with CSS Grid, Container Queries, View Transitions, and 3D transforms.',
    },
  },
  {
    name: 'React',
    category: { id: 'Frontend', en: 'Frontend' },
    icon: '/skills/react.webp',
    color: '#61DAFB',
    desc: {
      id: 'Library utama untuk merancang komponen antarmuka pengguna yang deklaratif dan interaktif.',
      en: 'Core library for building declarative, interactive user interface components.',
    },
  },
  {
    name: 'Next.js',
    category: { id: 'Frontend', en: 'Frontend' },
    icon: '/skills/nextdotjs.webp',
    color: 'currentColor',
    invertDark: true,
    desc: {
      id: 'Framework produksi untuk React dengan App Router, Server Actions, dan optimasi performa.',
      en: 'Production React framework with App Router, Server Actions, and full-stack rendering.',
    },
  },
  {
    name: 'Tailwind CSS',
    category: { id: 'Frontend', en: 'Frontend' },
    icon: '/skills/tailwindcss.webp',
    color: '#06B6D4',
    desc: {
      id: 'Sistem desain utility-first untuk membangun UI responsif dengan cepat dan konsisten.',
      en: 'Utility-first styling system for crafting responsive, consistent design systems rapidly.',
    },
  },
  {
    name: 'Bootstrap',
    category: { id: 'Frontend', en: 'Frontend' },
    icon: '/skills/bootstrap.webp',
    color: '#7952B3',
    desc: {
      id: 'Toolkit CSS untuk membangun dashboard admin dan antarmuka web responsif dengan cepat.',
      en: 'CSS toolkit for rapid admin dashboards and responsive web layouts.',
    },
  },
  {
    name: 'Laravel',
    category: { id: 'Backend', en: 'Backend' },
    icon: '/skills/laravel.webp',
    color: '#FF2D20',
    desc: {
      id: 'Framework PHP andalan untuk membangun aplikasi web full-stack, autentikasi, dan REST API.',
      en: 'Go-to PHP framework for full-stack web applications, authentication, and RESTful APIs.',
    },
  },
  {
    name: 'Node.js',
    category: { id: 'Backend', en: 'Backend' },
    icon: '/skills/nodedotjs.webp',
    color: '#5FA04E',
    desc: {
      id: 'Runtime JavaScript sisi server untuk membangun API cepat dan layanan real-time.',
      en: 'Server-side JavaScript runtime for building fast APIs and real-time services.',
    },
  },
  {
    name: 'FastAPI',
    category: { id: 'Backend', en: 'Backend' },
    icon: '/skills/fastapi.webp',
    color: '#009688',
    desc: {
      id: 'Framework Python modern untuk membuat layanan REST API dan pengolahan data berkecepatan tinggi.',
      en: 'Modern Python framework for building high-performance REST APIs and data services.',
    },
  },
  {
    name: 'MySQL',
    category: { id: 'Database', en: 'Database' },
    icon: '/skills/mysql.webp',
    color: '#4479A1',
    desc: {
      id: 'Basis data relasional utama untuk aplikasi berbasis Laravel dan sistem informasi.',
      en: 'Primary relational database for Laravel applications and transactional systems.',
    },
  },
  {
    name: 'PostgreSQL',
    category: { id: 'Database', en: 'Database' },
    icon: '/skills/postgresql.webp',
    color: '#4169E1',
    desc: {
      id: 'Basis data relasional canggih untuk aplikasi skala produksi dan integrasi Supabase.',
      en: 'Advanced relational database used for production web apps and Supabase backends.',
    },
  },
  {
    name: 'Supabase',
    category: { id: 'Database', en: 'Database' },
    icon: '/skills/supabase.webp',
    color: '#3FCF8E',
    desc: {
      id: 'Platform Backend-as-a-Service berbasis Postgres dengan fitur Auth, Realtime, dan Storage.',
      en: 'Postgres-powered Backend-as-a-Service providing Auth, Realtime subscriptions, and Storage.',
    },
  },
  {
    name: 'Firebase',
    category: { id: 'Database', en: 'Database' },
    icon: '/skills/firebase.svg',
    color: '#DD2C00',
    desc: {
      id: 'Digunakan untuk sinkronisasi data real-time antara perangkat IoT ESP32 dan aplikasi Flutter.',
      en: 'Used for real-time data synchronization between ESP32 IoT devices and Flutter mobile apps.',
    },
  },
  {
    name: 'Flutter',
    category: { id: 'IoT & Mobile', en: 'IoT & Mobile' },
    icon: '/skills/flutter.svg',
    color: '#02569B',
    desc: {
      id: 'SDK UI lintas platform untuk membangun aplikasi mobile NIRANA dengan performa native.',
      en: 'Cross-platform UI toolkit used to build the NIRANA mobile application with native performance.',
    },
  },
  {
    name: 'ESP32',
    category: { id: 'IoT & Mobile', en: 'IoT & Mobile' },
    icon: '/skills/espressif.svg',
    color: '#E7352C',
    desc: {
      id: 'Mikrokontroler Wi-Fi & Bluetooth untuk node sensor pintar dan kendali perangkat keras IoT.',
      en: 'Wi-Fi & Bluetooth microcontroller powering smart sensor nodes and IoT hardware control.',
    },
  },
  {
    name: 'Arduino',
    category: { id: 'IoT & Mobile', en: 'IoT & Mobile' },
    icon: '/skills/arduino.svg',
    color: '#00878F',
    desc: {
      id: 'Ekosistem perangkat keras dan IDE untuk prototipe sistem tertanam dan pembacaan sensor.',
      en: 'Hardware ecosystem and IDE for embedded systems prototyping and sensor interfacing.',
    },
  },
  {
    name: 'Git',
    category: { id: 'Tools', en: 'Tools' },
    icon: '/skills/git.webp',
    color: '#F03C2E',
    desc: {
      id: 'Sistem kontrol versi terdistribusi untuk melacak perubahan kode dan kolaborasi tim.',
      en: 'Distributed version control system for tracking source code history and team collaboration.',
    },
  },
  {
    name: 'GitHub',
    category: { id: 'Tools', en: 'Tools' },
    icon: '/skills/github.webp',
    color: 'currentColor',
    invertDark: true,
    desc: {
      id: 'Platform hosting repositori kode, CI/CD Actions, dan kolaborasi open-source.',
      en: 'Platform for repository hosting, CI/CD workflows, code review, and open-source projects.',
    },
  },
  {
    name: 'Vercel',
    category: { id: 'Tools', en: 'Tools' },
    icon: '/skills/vercel.webp',
    color: 'currentColor',
    invertDark: true,
    desc: {
      id: 'Platform cloud untuk deployment aplikasi Next.js dan preview otomatis.',
      en: 'Cloud platform for zero-config Next.js deployments and instant preview environments.',
    },
  },
  {
    name: 'VS Code',
    category: { id: 'Tools', en: 'Tools' },
    icon: '/skills/visualstudiocode.webp',
    color: '#007ACC',
    desc: {
      id: 'Editor kode utama sehari-hari dengan ekstensi pengembangan web, Flutter, dan PlatformIO.',
      en: 'Daily driver code editor configured for full-stack web, Flutter, and embedded development.',
    },
  },
  {
    name: 'Figma',
    category: { id: 'Tools', en: 'Tools' },
    icon: '/skills/figma.webp',
    color: '#F24E1E',
    desc: {
      id: 'Alat desain kolaboratif untuk menyusun wireframe, sistem desain, dan prototipe UI/UX.',
      en: 'Collaborative interface design tool for wireframing, design systems, and UI prototyping.',
    },
  },
  {
    name: 'Postman',
    category: { id: 'Tools', en: 'Tools' },
    icon: '/skills/postman.svg',
    color: '#FF6C37',
    desc: {
      id: 'Digunakan untuk pengujian endpoint REST API, autentikasi token, dan dokumentasi API.',
      en: 'Used for testing REST API endpoints, token authentication, and API payload inspection.',
    },
  },
];
