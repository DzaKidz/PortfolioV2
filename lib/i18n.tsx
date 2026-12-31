"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "id" | "en";

interface ExpItem {
  date: string;
  title: string;
  org: string;
  desc: string;
}

export interface Dict {
  nav: {
    home: string;
    work: string;
    about: string;
    contact: string;
    hire: string;
    menu: string;
    mainLabel: string;
    langLabel: string;
  };
  home: {
    hello: string;
    titleA: string;
    titleB: string;
    skySub: string;
    hint: string;
    deckOpen: string;
    deckCta: string;
    marquee: string[];
    bioLead1: string;
    bioRest1: string;
    bioP2a: string;
    bioLead2: string;
    bioP2b: string;
    bioCta: string;
    workA: string;
    workB: string;
    workNote: string;
    openCase: string;
    practiceA: string;
    practiceB: string;
    practiceNote: string;
    tri: Array<{ label: string; title: string; desc: string }>;
    playNote: string;
    play: Array<{ title: string; desc: string }>;
    bandTitle: string;
    bandText: string;
    bandCta: string;
    ctaKicker: string;
    ctaA: string;
    ctaB: string;
    ctaText: string;
    ctaPrimary: string;
    ctaGhost: string;
  };
  portfolio: {
    kicker: string;
    titleA: string;
    titleB: string;
    desc: string;
    filters: string[];
    collabText: string;
    collabA: string;
    collabB: string;
    collabCta: string;
    seeDetail: string;
    detail: string;
    preview: string;
    aboutProject: string;
    tools: string;
    live: string;
    repo: string;
    close: string;
    expand: string;
    galleryLabel: string;
    filterLabel: string;
    gridLabel: string;
    lightboxLabel: string;
    prevLabel: string;
    nextLabel: string;
    slideLabel: string;
  };
  about: {
    kicker: string;
    titleA: string;
    desc: string;
    profile: string;
    profileTitle: string;
    bio: string[];
    toolsLabel: string;
    toolsTitle: string;
    softLabel: string;
    softTitle: string;
    soft: string[];
    expLabel: string;
    expTitle: string;
    eduLabel: string;
    eduTitle: string;
    location: string;
    status: string;
    statusValue: string;
    sendCta: string;
    downloadCta: string;
    experiences: ExpItem[];
    educations: ExpItem[];
  };
  contact: {
    kicker: string;
    titleA: string;
    titleB: string;
    desc: string;
    infoTitle: string;
    infoTextA: string;
    infoTextB: string;
    findMe: string;
    formTitle: string;
    formSub: string;
    nameLabel: string;
    namePh: string;
    emailLabel: string;
    emailPh: string;
    subjectLabel: string;
    subjectPh: string;
    messageLabel: string;
    messagePh: string;
    send: string;
    successTitle: string;
    successText: string;
    successNote: string;
    successLink: string;
    successMail: string;
    resetCta: string;
    errName: string;
    errEmail: string;
    errSubject: string;
    errMessage: string;
    faqTitle: string;
    faq: Array<{ q: string; a: string }>;
  };
  footer: {
    desc: string;
    nav: string;
    social: string;
  };
}

const id: Dict = {
  nav: {
    home: "Beranda",
    work: "Karya",
    about: "Tentang",
    contact: "Kontak",
    hire: "Ajak kerja sama",
    menu: "Buka menu",
    mainLabel: "Navigasi utama",
    langLabel: "Pilih bahasa",
  },
  home: {
    hello: "Halo, saya Ahmad Dzaky.",
    titleA: "Frontend",
    titleB: "Developer",
    skySub: "Saya membuat website, mendesain poster, dan mengedit video.",
    hint: "Coba geser mataharinya.",
    deckOpen: "Terbuka untuk proyek",
    deckCta: "Ajak kerja sama",
    marquee: [
      "Desain",
      "Motion",
      "Video",
      "Kode",
      "Jawa Tengah, ID",
      "Terbuka untuk proyek",
    ],
    bioLead1: "Saya Ahmad Dzaky,",
    bioRest1: " web developer yang fokus pada frontend. Di Mazseh, saya mengerjakan antarmuka layanan rental mobil.",
    bioP2a: "Sejak 2022, saya mengerjakan ",
    bioLead2: "desain grafis dan animasi",
    bioP2b: ", termasuk poster acara dan video pembuka.",
    bioCta: "Kenali saya",
    workA: "Karya",
    workB: "pilihan",
    workNote: "Tiga karya yang paling mewakili cara saya bekerja: satu antarmuka web, satu poster kampanye, dan satu bumper acara. Pilih namanya untuk melihat pratinjau.",
    openCase: "Lihat detail karya",
    practiceA: "Cara saya",
    practiceB: "bekerja",
    practiceNote: "Begini cara saya mengerjakan poster, video, dan website.",
    tri: [
      {
        label: "Desain",
        title: "Menyusun poster",
        desc: "Saya mulai dari tulisan yang perlu terbaca lebih dulu, lalu memilih ukuran huruf dan warna latarnya.",
      },
      {
        label: "Detail",
        title: "Mengatur gerak",
        desc: "Saat membuat bumper, saya mencocokkan waktu munculnya teks dengan irama suara.",
      },
      {
        label: "Kode",
        title: "Menguji halaman",
        desc: "Saya buka halaman di beberapa ukuran layar untuk mengecek apakah teksnya nyaman dibaca dan tombolnya mudah dijangkau.",
      },
    ],
    playNote: "Di sini saya mencoba warna, susunan huruf, dan gerakan kecil di web.",
    play: [
      {
        title: "Animasi judul",
        desc: "Kapan huruf terakhir harus berhenti supaya judulnya sempat terbaca?",
      },
      {
        title: "Generator grid poster",
        desc: "Saya mencoba beberapa posisi judul di atas kisi 12 kolom.",
      },
      {
        title: "Lab grade dan grain",
        desc: "Saya mencoba warna biru kehijauan dan jingga, lalu menambahkan tekstur film.",
      },
      {
        title: "Gerakan kecil di web",
        desc: "Saya mencoba beberapa cara agar tombol terasa merespons saat ditekan.",
      },
    ],
    bandTitle: "Awalnya, saya belajar multimedia.",
    bandText: "Waktu ingin memajang karya sendiri di internet, saya mulai belajar cara membuat website.",
    bandCta: "Selengkapnya tentang saya",
    ctaKicker: "Kontak",
    ctaA: "Ada proyek",
    ctaB: "yang mau dibahas?",
    ctaText: "Ceritakan sedikit tentang proyekmu dan kapan kamu membutuhkannya.",
    ctaPrimary: "Ajak kerja sama",
    ctaGhost: "Lihat arsip",
  },
  portfolio: {
    kicker: "Portofolio",
    titleA: "Galeri",
    titleB: "karya",
    desc: "Pilih jenis karya yang ingin kamu lihat. Buka salah satunya untuk membaca cerita di baliknya.",
    filters: [
      "Semua",
      "Desain Grafis",
      "Motion Design",
      "Video Editing",
      "Frontend Web",
    ],
    collabText: "Ingin membuat hal serupa?",
    collabA: "Mau",
    collabB: "kerja sama?",
    collabCta: "Mulai diskusi",
    seeDetail: "Lihat detail",
    detail: "Detail",
    preview: "Pratinjau",
    aboutProject: "Tentang proyek",
    tools: "Tools dan software",
    live: "Live preview",
    repo: "Repo GitHub",
    close: "Tutup",
    expand: "Lihat penuh",
    galleryLabel: "Galeri",
    filterLabel: "Filter karya",
    gridLabel: "Daftar karya",
    lightboxLabel: "Tampilan penuh karya",
    prevLabel: "Gambar sebelumnya",
    nextLabel: "Gambar berikutnya",
    slideLabel: "Slide",
  },
  about: {
    kicker: "Tentang saya",
    titleA: "Kenali",
    desc: "Web developer dengan fokus frontend, desain grafis, dan motion.",
    profile: "Profil profesional",
    profileTitle: "Halo, saya Ahmad Dzaky",
    bio: [
      "Saya web developer dengan fokus frontend. Di proyek rental mobil Mazseh, saya bekerja bersama tim untuk membangun antarmuka web.",
      "Di poster, saya memikirkan tulisan mana yang terbaca lebih dulu. Di web, pertanyaannya bertambah. Setelah membaca, orang mau klik apa?",
      "Selain membuat website, saya mengerjakan identitas visual, animasi untuk media sosial, dan video iklan. Saya terbuka untuk pekerjaan lepas maupun posisi web developer.",
    ],
    toolsLabel: "Tools dan software",
    toolsTitle: "Perangkat kreatif dan frontend",
    softLabel: "Kekuatan dan karakter",
    softTitle: "Keahlian non-teknis",
    soft: [
      "Storytelling visual",
      "Pacing dan ritme video",
      "Sense of color dan tipografi",
      "Kolaborasi tim kreatif",
      "Problem solving visual",
      "Ketepatan deadline",
      "Adaptasi cepat",
    ],
    expLabel: "Pengalaman",
    expTitle: "Riwayat kerja visual",
    eduLabel: "Pendidikan",
    eduTitle: "Riwayat pendidikan",
    location: "Lokasi",
    status: "Status",
    statusValue: "Terbuka untuk proyek kreatif",
    sendCta: "Kirim pesan",
    downloadCta: "Minta CV lewat email",
    experiences: [
      {
        date: "Jan 2024 - sekarang",
        title: "Motion Designer & Video Editor",
        org: "Studio Kreatif Visual",
        desc: "Memproduksi animasi promosi produk 2D dan 3D, editing video promosi komersial untuk brand, serta aset visual grafis media sosial.",
      },
      {
        date: "Jun 2023 - Des 2023",
        title: "Graphic Designer & Frontend Enthusiast (Freelance)",
        org: "Berbagai klien dan brand UMKM",
        desc: "Identitas visual (logo dan brand kit), poster pameran, video teaser promosi, serta website portofolio interaktif berbasis HTML/CSS/JS dan React.",
      },
      {
        date: "Feb 2023 - Mei 2023",
        title: "Creative Visual Intern",
        org: "Media Digital Kreatif",
        desc: "Aset grafis harian, motion bumper logo, dan editing video pendek (Reels/TikTok) untuk promosi digital.",
      },
    ],
    educations: [
      {
        date: "2022 - 2025",
        title: "Jurusan Multimedia",
        org: "MAN 1 Karanganyar",
        desc: "Fokus pada multimedia dan komunikasi visual. Aktif di divisi desain grafis dan multimedia sekolah.",
      },
      {
        date: "2025 - sekarang",
        title: "S1 Sistem Informasi",
        org: "Universitas Bina Sarana Informatika",
        desc: "Melanjutkan studi di sistem informasi, sementara desain dan multimedia tetap jadi praktik harian.",
      },
    ],
  },
  contact: {
    kicker: "Kontak",
    titleA: "Yuk,",
    titleB: "ngobrol.",
    desc: "Ceritakan apa yang ingin kamu buat. Kalau sudah punya contoh atau tenggat waktu, sertakan juga, ya.",
    infoTitle: "Hubungi langsung",
    infoTextA:
      "Kamu bisa menghubungi saya lewat WhatsApp atau email. Biasanya saya membalas dalam ",
    infoTextB: "24 jam",
    findMe: "Temukan saya di",
    formTitle: "Kirim pesan",
    formSub:
      "Isi formulir, lalu kirim lewat WhatsApp. Pesan belum terkirim sampai kamu menekan kirim di WhatsApp.",
    nameLabel: "Nama lengkap",
    namePh: "Nama kamu atau nama usaha",
    emailLabel: "Alamat email",
    emailPh: "email@example.com",
    subjectLabel: "Subjek / jenis kebutuhan",
    subjectPh: "Misalnya, website rental mobil",
    messageLabel: "Detail pesan / kebutuhan",
    messagePh:
      "Halo Ahmad, saya ingin membahas...",
    send: "Kirim lewat WhatsApp",
    successTitle: "WhatsApp dibuka",
    successText:
      "Pesan sudah disiapkan di WhatsApp. Tekan kirim di sana supaya saya menerimanya.",
    successNote:
      "Tab tidak terbuka? Buka tautannya lewat tombol di bawah.",
    successLink: "Buka WhatsApp",
    successMail: "Kirim lewat email",
    resetCta: "Tulis pesan lain",
    errName: "Nama minimal 2 karakter.",
    errEmail: "Masukkan alamat email yang valid.",
    errSubject: "Subjek minimal 3 karakter.",
    errMessage: "Pesan minimal 10 karakter.",
    faqTitle: "Pertanyaan umum",
    faq: [
      {
        q: "Berapa estimasi waktu pengerjaan?",
        a: "Tergantung ruang lingkup. Desain grafis atau poster 2-4 hari, video editing dan motion reels 4-7 hari, web frontend 1-2 minggu.",
      },
      {
        q: "Bagaimana proses revisi karya?",
        a: "Bertahap: eksplorasi konsep dan moodboard, draft pertama, lalu 2-3 putaran revisi.",
      },
      {
        q: "Format file akhir apa saja yang diberikan?",
        a: "File siap pakai (MP4 4K/FHD, PNG/JPG/SVG, PDF) dan source file (AI, PSD, AE, PR, atau repository kode frontend) sesuai kesepakatan.",
      },
    ],
  },
  footer: {
    desc: "Graphic designer, motion designer, dan video editor yang juga mengerjakan antarmuka frontend web.",
    nav: "Navigasi",
    social: "Sosial media",
  },
};

const en: Dict = {
  nav: {
    home: "Home",
    work: "Work",
    about: "About",
    contact: "Contact",
    hire: "Start a project",
    menu: "Open menu",
    mainLabel: "Main navigation",
    langLabel: "Choose language",
  },
  home: {
    hello: "Hi, I’m Ahmad Dzaky.",
    titleA: "Frontend",
    titleB: "Developer",
    skySub: "I build websites. When I’m away from the code, I’m usually designing a poster or editing a video.",
    hint: "Try dragging the sun.",
    deckOpen: "Open for projects",
    deckCta: "Start a project",
    marquee: [
      "Design",
      "Motion",
      "Video",
      "Code",
      "Central Java, ID",
      "Open for projects",
    ],
    bioLead1: "I’m Ahmad Dzaky,",
    bioRest1: " a web developer focused on frontend. I worked on the interface for Mazseh, a car rental service.",
    bioP2a: "Since 2022 I’ve also worked in ",
    bioLead2: "graphic and motion design",
    bioP2b: ", from event posters to video bumpers.",
    bioCta: "More about me",
    workA: "Selected",
    workB: "work",
    workNote: "Three pieces that show how I work: a web interface, a campaign poster and an event bumper. Pick a name to preview it.",
    openCase: "View project",
    practiceA: "How I",
    practiceB: "work",
    practiceNote: "My process depends on what I’m making.",
    tri: [
      {
        label: "Design",
        title: "Frames with intent",
        desc: "Posters, brand kits and layouts built on grid discipline. Type, colour and composition decided before anything moves.",
      },
      {
        label: "Detail",
        title: "Motion is the message",
        desc: "Bumpers, kinetic type and graded reels: pacing, easing and sound treated as design materials.",
      },
      {
        label: "Code",
        title: "Finish it in the browser",
        desc: "The work doesn't stop at export. Interfaces prototyped and shipped as responsive web pages.",
      },
    ],
    playNote: "Here’s where I try out colors, type layouts and small interactions.",
    play: [
      {
        title: "Kinetic type studies",
        desc: "Rhythm and easing drills for title cards.",
      },
      {
        title: "Poster grid generator",
        desc: "12-column experiments and duotone palettes.",
      },
      {
        title: "Grade and grain lab",
        desc: "Teal-orange stills and film-grain overlays.",
      },
      {
        title: "Micro-interaction shelf",
        desc: "Buttons, toggles and loaders in the browser.",
      },
    ],
    bandTitle: "I started out in multimedia.",
    bandText: "I started with posters and video editing. I learned frontend development so I could build a website to show my work.",
    bandCta: "More about me",
    ctaKicker: "Contact",
    ctaA: "Have a project",
    ctaB: "in mind?",
    ctaText: "Tell me a bit about the project and when you need it.",
    ctaPrimary: "Start a project",
    ctaGhost: "Browse the archive",
  },
  portfolio: {
    kicker: "Portfolio",
    titleA: "My",
    titleB: "work",
    desc: "Choose a category, then open a project to see how I made it.",
    filters: [
      "All",
      "Graphic Design",
      "Motion Design",
      "Video Editing",
      "Frontend Web",
    ],
    collabText: "Have a creative idea or a visual production need?",
    collabA: "Let's",
    collabB: "talk",
    collabCta: "Start a discussion",
    seeDetail: "View detail",
    detail: "Detail",
    preview: "Preview",
    aboutProject: "About the project",
    tools: "Tools and software",
    live: "Live preview",
    repo: "GitHub repo",
    close: "Close",
    expand: "View full",
    galleryLabel: "Gallery",
    filterLabel: "Work filter",
    gridLabel: "Work list",
    lightboxLabel: "Full-size view",
    prevLabel: "Previous image",
    nextLabel: "Next image",
    slideLabel: "Slide",
  },
  about: {
    kicker: "About",
    titleA: "Meet",
    desc: "Web developer focused on frontend, graphic design and motion.",
    profile: "Professional profile",
    profileTitle: "Hi, I'm Ahmad Dzaky",
    bio: [
      "I’m a web developer focused on frontend. I worked with a team to build the interface for Mazseh, a car rental platform.",
      "When I design a poster, I think about what someone will read first. On the web, I have a second question. Where will they click next?",
      "I design visual identities, animate social posts and edit commercials. I’m available for freelance projects and web development roles.",
    ],
    toolsLabel: "Tools and software",
    toolsTitle: "Creative and frontend toolkit",
    softLabel: "Strengths and character",
    softTitle: "Non-technical skills",
    soft: [
      "Visual storytelling",
      "Pacing and video rhythm",
      "Sense of color and typography",
      "Creative team collaboration",
      "Visual problem solving",
      "Deadline reliability",
      "Fast adaptation",
    ],
    expLabel: "Experience",
    expTitle: "Visual work history",
    eduLabel: "Education",
    eduTitle: "Education history",
    location: "Location",
    status: "Status",
    statusValue: "Open for creative projects",
    sendCta: "Send a message",
    downloadCta: "Request CV by email",
    experiences: [
      {
        date: "Jan 2024 - present",
        title: "Motion Designer & Video Editor",
        org: "Visual Creative Studio",
        desc: "Producing 2D and 3D product animations, commercial promo edits for brands, and social media graphic assets.",
      },
      {
        date: "Jun 2023 - Dec 2023",
        title: "Graphic Designer & Frontend Enthusiast (Freelance)",
        org: "Various SME clients and brands",
        desc: "Visual identity work (logos and brand kits), exhibition posters, promo video teasers, and interactive portfolio sites built with HTML/CSS/JS and React.",
      },
      {
        date: "Feb 2023 - May 2023",
        title: "Creative Visual Intern",
        org: "Creative Digital Media",
        desc: "Daily graphic assets, logo motion bumpers, and short-form video edits (Reels/TikTok) for digital promotion.",
      },
    ],
    educations: [
      {
        date: "2022 - 2025",
        title: "Multimedia Major",
        org: "MAN 1 Karanganyar",
        desc: "Focused on multimedia and visual communication. Active in the school's graphic design and multimedia division.",
      },
      {
        date: "2025 - present",
        title: "BSc Information Systems",
        org: "Universitas Bina Sarana Informatika",
        desc: "Continuing in information systems while design and multimedia remain daily practice.",
      },
    ],
  },
  contact: {
    kicker: "Contact",
    titleA: "Let's",
    titleB: "connect",
    desc: "Tell me what you’d like to make. A reference or a deadline helps, too.",
    infoTitle: "Reach me directly",
    infoTextA:
      "I'm open to new creative briefs, agency or brand collaboration, and job offers. I usually reply within ",
    infoTextB: "24 hours",
    findMe: "Find me on",
    formTitle: "Send a message",
    formSub:
      "Fill in the form, then send it through WhatsApp. Nothing is sent until you press send in WhatsApp.",
    nameLabel: "Full name",
    namePh: "Your name / brand",
    emailLabel: "Email address",
    emailPh: "email@example.com",
    subjectLabel: "Subject / type of need",
    subjectPh: "Motion graphics / design / web project",
    messageLabel: "Message details",
    messagePh:
      "Hi Ahmad, we need design / motion / video / frontend web work for...",
    send: "Send via WhatsApp",
    successTitle: "WhatsApp opened",
    successText:
      "The message is ready in WhatsApp. Press send there so I receive it.",
    successNote: "Tab didn't open? Use the buttons below.",
    successLink: "Open WhatsApp",
    successMail: "Send via email",
    resetCta: "Write another message",
    errName: "Name needs at least 2 characters.",
    errEmail: "Please enter a valid email address.",
    errSubject: "Subject needs at least 3 characters.",
    errMessage: "Message needs at least 10 characters.",
    faqTitle: "Frequently asked",
    faq: [
      {
        q: "How long does a project take?",
        a: "Depends on scope. Graphic design or posters 2-4 days, video editing and motion reels 4-7 days, frontend web 1-2 weeks.",
      },
      {
        q: "How do revisions work?",
        a: "In stages: concept and moodboard exploration, first draft, then 2-3 revision rounds.",
      },
      {
        q: "What final files do I receive?",
        a: "Ready-to-use files (MP4 4K/FHD, PNG/JPG/SVG, PDF) and source files (AI, PSD, AE, PR, or the frontend code repository) as agreed.",
      },
    ],
  },
  footer: {
    desc: "Graphic designer, motion designer and video editor also working on frontend web interfaces.",
    nav: "Navigation",
    social: "Social media",
  },
};

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
}

const LangContext = createContext<LangContextValue>({
  lang: "id",
  setLang: () => {},
  t: id,
});

const STORAGE_KEY = "lang";

function readStoredLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "id" || stored === "en") return stored;
  } catch {
    /* localStorage can be blocked; fall through to default */
  }
  return "id";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "id";
    return readStoredLang();
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* localStorage can be blocked; the UI still switches for this session */
    }
    document.documentElement.lang = l;
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t: lang === "id" ? id : en }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LangContext);
}
