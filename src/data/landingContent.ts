export type LearningStyleKey = 'visual' | 'auditori' | 'kinestetik';

export interface HeaderContent {
  brandName: string;
  homeCtaLabel: string;
  homeCtaHref: string;
  quizCtaLabel: string;
  quizCtaHref: string;
}

export interface HeroContent {
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryHref: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

export interface PhonePreviewOption {
  key: LearningStyleKey;
  label: string;
  text: string;
  feedback: string;
}

export interface ProblemsSectionContent {
  title: string;
  subtitle: string;
  items: { title: string; detail: string }[];
  phoneMockup: {
    headerLabel: string;
    stepLabel: string;
    question: string;
    options: PhonePreviewOption[];
  };
}

export interface BenefitItem {
  title: string;
  description: string;
  accent: 'purple' | 'emerald' | 'amber';
}

export interface BenefitsSectionContent {
  title: string;
  items: BenefitItem[];
}

export interface StyleItem {
  key: LearningStyleKey;
  name: string;
  summary: string;
  tagline: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

export interface StylesSectionContent {
  title: string;
  subtitle: string;
  items: StyleItem[];
}

export interface BannerCtaContent {
  title: string;
  subtitle: string;
  ctaLabel: string;
}

export interface DiagramNode {
  stepNumber?: string;
  title: string;
  description: string;
  tone: 'blue' | 'purple' | 'mint' | 'yellow';
}

export interface HowItWorksContent {
  title: string;
  subtitle: string;
  centerImageSrc: string;
  centerImageAlt: string;
  centerImageWidth: number;
  centerImageHeight: number;
  leftNodes: [DiagramNode, DiagramNode];
  rightNodes: [DiagramNode, DiagramNode];
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterContent {
  brandName: string;
  description: string;
  links: FooterLink[];
  ctaLabel: string;
  ctaHref: string;
  copyright: string;
}

export interface LandingContent {
  header: HeaderContent;
  hero: HeroContent;
  problems: ProblemsSectionContent;
  benefits: BenefitsSectionContent;
  styles: StylesSectionContent;
  banner: BannerCtaContent;
  howItWorks: HowItWorksContent;
  footer: FooterContent;
}

export const LANDING_CONTENT: LandingContent = {
  header: {
    brandName: 'BelajarPas',
    homeCtaLabel: 'Mulai Kuis',
    homeCtaHref: '/kuis',
    quizCtaLabel: 'Beranda',
    quizCtaHref: '/',
  },
  hero: {
    headline: 'Temukan Cara Belajarmu!',
    subheadline:
      'Kenali gaya belajar Visual, Auditori, atau Kinestetik lewat 8 soal santai dalam 2 menit.',
    primaryCta: 'Mulai Kuis Sekarang',
    secondaryCta: 'Lihat Cara Kerja',
    secondaryHref: '#cara-kerja',
    imageSrc: '/images/hero-students.jpg',
    imageAlt:
      'Ilustrasi pelajar SMA dan mahasiswa yang bersemangat belajar bersama dengan buku dan catatan',
    imageWidth: 1152,
    imageHeight: 864,
  },
  problems: {
    title: 'Belajar Lama, Kok Susah Masuk?',
    subtitle:
      'Seringnya bukan kurang niat, tapi cara belajarmu belum cocok dengan cara otakmu menangkap materi.',
    items: [
      {
        title: 'Baca Catatan Berulang Kali, Tetap Cepat Lupa',
        detail:
          'Sudah baca berulang kali, tapi materi langsung buyar saat ujian.',
      },
      {
        title: 'Ikut Cara Belajar Teman, Malah Tambah Bingung',
        detail:
          'Ikut gaya belajar teman justru bikin kamu makin sulit fokus.',
      },
      {
        title: 'Mepet Ujian, Bingung Harus Mulai dari Mana',
        detail:
          'Materi menumpuk dan kamu bingung harus mulai belajar dari mana.',
      },
    ],
    phoneMockup: {
      headerLabel: 'Pratinjau Kuis',
      stepLabel: 'Soal 3 dari 8',
      question: 'Besok ada ulangan atau UTS dengan materi padat. Apa yang pertama kamu lakukan?',
      options: [
        {
          key: 'visual',
          label: 'A',
          text: 'Membuat mind map atau menandai catatan dengan warna.',
          feedback: 'Ciri khas Visual: kamu lebih cepat paham lewat peta konsep dan warna.',
        },
        {
          key: 'auditori',
          label: 'B',
          text: 'Membaca dengan suara pelan atau diskusi bareng teman.',
          feedback: 'Ciri khas Auditori: informasi lebih mudah menempel saat didengar atau diucapkan.',
        },
        {
          key: 'kinestetik',
          label: 'C',
          text: 'Langsung mengerjakan latihan soal atau praktik materinya.',
          feedback: 'Ciri khas Kinestetik: kamu belajar paling efektif lewat aksi dan praktik langsung.',
        },
      ],
    },
  },
  benefits: {
    title: 'Apa yang Kamu Dapat?',
    items: [
      {
        title: 'Peta Skor Lengkap',
        description:
          'Lihat porsi Visual, Auditori, dan Kinestetik milikmu secara jelas.',
        accent: 'purple',
      },
      {
        title: '4 Tips Siap Pakai',
        description:
          'Strategi ringkas yang langsung bisa kamu pakai untuk tugas dan ujian.',
        accent: 'emerald',
      },
      {
        title: 'Cepat Tanpa Login',
        description:
          'Selesai dalam 2 menit tanpa bikin akun atau isi formulir panjang.',
        accent: 'amber',
      },
    ],
  },
  styles: {
    title: 'Kenali 3 Gaya Belajar Utama',
    subtitle:
      'Setiap orang punya kombinasi unik, tapi biasanya ada satu gaya dominan yang bikin belajar terasa jauh lebih ringan.',
    items: [
      {
        key: 'visual',
        name: 'Visual',
        tagline: 'Paham lewat gambar, warna, dan tata letak',
        summary:
          'Kamu mudah mengingat materi saat melihat diagram, grafik, ilustrasi, atau catatan rapi dengan kode warna.',
        imageSrc: '/images/style-visual-3d.jpg',
        imageAlt: 'Ilustrasi 3D gaya belajar Visual dengan kacamata, grafik, dan catatan berwarna',
        imageWidth: 1024,
        imageHeight: 1024,
      },
      {
        key: 'auditori',
        name: 'Auditori',
        tagline: 'Paham lewat suara, diskusi, dan ritme',
        summary:
          'Kamu lebih cepat menangkap penjelasan lewat ceramah, podcast, diskusi kelompok, atau menjelaskan ulang dengan suaramu sendiri.',
        imageSrc: '/images/style-auditori-3d.jpg',
        imageAlt: 'Ilustrasi 3D gaya belajar Auditori dengan headphone dan gelombang suara',
        imageWidth: 1024,
        imageHeight: 1024,
      },
      {
        key: 'kinestetik',
        name: 'Kinestetik',
        tagline: 'Paham lewat gerak, sentuhan, dan praktik',
        summary:
          'Kamu belajar paling baik saat mencoba langsung, melakukan simulasi, atau bergerak sambil menghafal materi.',
        imageSrc: '/images/style-kinestetik-3d.jpg',
        imageAlt: 'Ilustrasi 3D gaya belajar Kinestetik dengan tangan menyusun balok praktik',
        imageWidth: 1024,
        imageHeight: 1024,
      },
    ],
  },
  banner: {
    title: 'Sudah Siap Tahu Gaya Belajarmu?',
    subtitle: 'Cuma butuh 2 menit untuk menjawab 8 soal singkat dan dapat tips belajar yang pas buatmu.',
    ctaLabel: 'Mulai Kuis Sekarang',
  },
  howItWorks: {
    title: 'Cara Kerja BelajarPas',
    subtitle: 'Empat langkah sederhana dari mulai kuis sampai menerapkan strategi belajar harianmu.',
    centerImageSrc: '/images/lightbulb-puzzle.jpg',
    centerImageAlt: 'Ilustrasi bola lampu dan kepingan puzzle sebagai simbol menemukan cara belajar yang tepat',
    centerImageWidth: 1024,
    centerImageHeight: 1024,
    leftNodes: [
      {
        stepNumber: '1',
        title: 'Jawab 8 Soal Santai',
        description: 'Pilih reaksi yang paling sesuai dengan kebiasaan belajarmu.',
        tone: 'blue',
      },
      {
        stepNumber: '2',
        title: 'Isi Nama & Email',
        description: 'Masukkan nama dan email untuk melihat hasilmu.',
        tone: 'purple',
      },
    ],
    rightNodes: [
      {
        stepNumber: '3',
        title: 'Lihat Gaya Dominanmu',
        description: 'Cek persentase gaya belajar dominanmu secara instan.',
        tone: 'mint',
      },
      {
        stepNumber: '4',
        title: 'Terapkan Tips Praktis',
        description: 'Terapkan tips belajar praktis untuk tugas dan ujian.',
        tone: 'yellow',
      },
    ],
  },
  footer: {
    brandName: 'BelajarPas',
    description:
      'Kuis gaya belajar singkat untuk membantu siswa SMA dan mahasiswa Indonesia belajar lebih efektif.',
    links: [
      { label: 'Masalah', href: '#masalah' },
      { label: 'Manfaat', href: '#manfaat' },
      { label: 'Gaya Belajar', href: '#gaya-belajar' },
      { label: 'Cara Kerja', href: '#cara-kerja' },
    ],
    ctaLabel: 'Mulai Kuis Sekarang',
    ctaHref: '/kuis',
    copyright: '© 2026 BelajarPas. Semua hak dilindungi.',
  },
};
