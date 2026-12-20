export type LearningStyleKey = 'visual' | 'auditori' | 'kinestetik';

export interface QuizOption {
  id: 'A' | 'B' | 'C';
  style: LearningStyleKey;
  text: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: [QuizOption, QuizOption, QuizOption];
}

export interface LearningStyleProfile {
  key: LearningStyleKey;
  name: string;
  tagline: string;
  description: string;
  tips: [string, string, string, string];
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

export interface QuizResultSummary {
  primaryStyle: LearningStyleKey;
  secondaryStyle: LearningStyleKey | null;
  scores: Record<LearningStyleKey, number>;
  percentages: Record<LearningStyleKey, number>;
  totalAnswered: number;
}

export const QUIZ_STORAGE_KEY = 'belajarpas_quiz_progress_v1';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Saat baru dapat materi baru di kelas atau kuliah, cara apa yang bikin kamu paling cepat nyambung?',
    options: [
      {
        id: 'A',
        style: 'visual',
        text: 'Lihat diagram, mind map, atau slide presentasi yang penuh gambar dan bagan.',
      },
      {
        id: 'B',
        style: 'auditori',
        text: 'Dengerin penjelasan guru atau dosen, lalu diskusi tanya-jawab langsung.',
      },
      {
        id: 'C',
        style: 'kinestetik',
        text: 'Langsung coba praktik, kerjakan contoh soal, atau bongkar studi kasusnya.',
      },
    ],
  },
  {
    id: 2,
    question: 'Waktu lagi mencatat materi penting, gaya catatanmu biasanya seperti apa?',
    options: [
      {
        id: 'A',
        style: 'auditori',
        text: 'Cukup catat poin singkat saja, yang penting telinga fokus menyimak penjelasan.',
      },
      {
        id: 'B',
        style: 'kinestetik',
        text: 'Banyak coretan alur langkah, contoh hitungan, atau catatan kecil di pinggir buku.',
      },
      {
        id: 'C',
        style: 'visual',
        text: 'Pakai stabilo warna-warni, kotak penanda, panah, dan tata letak yang rapi.',
      },
    ],
  },
  {
    id: 3,
    question: 'Menjelang ujian atau UAS, strategi belajar andalanmu biasanya yang mana?',
    options: [
      {
        id: 'A',
        style: 'kinestetik',
        text: 'Latihan soal berulang-ulang dan bikin simulasi ujian sendiri pakai timer.',
      },
      {
        id: 'B',
        style: 'visual',
        text: 'Baca ulang ringkasan visual, tabel perbandingan, dan rangkuman satu halaman.',
      },
      {
        id: 'C',
        style: 'auditori',
        text: 'Jelasin ulang materi dengan suara keras atau belajar bareng teman sambil diskusi.',
      },
    ],
  },
  {
    id: 4,
    question: 'Kalau ketemu konsep yang rumit dan bikin bingung, langkah pertamamu apa?',
    options: [
      {
        id: 'A',
        style: 'visual',
        text: 'Cari video animasi, infografik, atau ilustrasi yang menggambarkan alurnya.',
      },
      {
        id: 'B',
        style: 'kinestetik',
        text: 'Cari contoh nyata atau coba utak-atik sendiri sampai ketemu polanya.',
      },
      {
        id: 'C',
        style: 'auditori',
        text: 'Minta teman atau tutor jelasin ulang pakai bahasa sehari-hari.',
      },
    ],
  },
  {
    id: 5,
    question: 'Suasana belajar seperti apa yang bikin kamu paling betah dan fokus?',
    options: [
      {
        id: 'A',
        style: 'auditori',
        text: 'Tempat yang tenang atau ditemani musik instrumental tanpa lirik yang mengganggu.',
      },
      {
        id: 'B',
        style: 'visual',
        text: 'Meja belajar yang rapi, pencahayaan terang, dan bebas dari barang berantakan.',
      },
      {
        id: 'C',
        style: 'kinestetik',
        text: 'Bisa ganti posisi duduk, sesekali berdiri, atau sambil jalan kecil saat menghafal.',
      },
    ],
  },
  {
    id: 6,
    question: 'Bagaimana caramu mengingat istilah, rumus, atau definisi baru supaya tidak gampang lupa?',
    options: [
      {
        id: 'A',
        style: 'kinestetik',
        text: 'Menulis ulang berkali-kali atau langsung pakai rumus itu di beberapa soal berbeda.',
      },
      {
        id: 'B',
        style: 'auditori',
        text: 'Mengucapkan berulang-ulang dengan irama atau bikin singkatan yang enak diucapkan.',
      },
      {
        id: 'C',
        style: 'visual',
        text: 'Membayangkan letak rumus itu di halaman catatan atau mengaitkannya dengan warna.',
      },
    ],
  },
  {
    id: 7,
    question: 'Saat dapat tugas kelompok, peran apa yang paling sering kamu ambil?',
    options: [
      {
        id: 'A',
        style: 'visual',
        text: 'Desain slide presentasi, merapikan layout laporan, atau bikin bagan alur kerja.',
      },
      {
        id: 'B',
        style: 'auditori',
        text: 'Memimpin diskusi ide, jadi moderator, atau bagian presentasi menjelaskan ke audiens.',
      },
      {
        id: 'C',
        style: 'kinestetik',
        text: 'Eksekusi teknis, bikin prototipe, atau langsung menguji hasil kerja tim.',
      },
    ],
  },
  {
    id: 8,
    question: 'Beberapa menit sebelum presentasi atau kuis dadakan, cara review paling ampuh buatmu adalah?',
    options: [
      {
        id: 'A',
        style: 'auditori',
        text: 'Membaca poin utama dengan suara pelan sambil melatih intonasi bicara.',
      },
      {
        id: 'B',
        style: 'kinestetik',
        text: 'Menggerakkan tangan seolah sedang mempraktikkan alur materi atau menulis poin kilat.',
      },
      {
        id: 'C',
        style: 'visual',
        text: 'Melirik sekilas kartu catatan atau mind map untuk mengingat urutan topik.',
      },
    ],
  },
];

export const LEARNING_STYLE_PROFILES: Record<LearningStyleKey, LearningStyleProfile> = {
  visual: {
    key: 'visual',
    name: 'Tipe Visual',
    tagline: 'Cepat tangkap lewat gambar, warna, dan tata letak yang rapi.',
    description:
      'Otak kamu paling optimal memproses informasi saat melihat pola, bagan, diagram, dan struktur yang jelas. Catatan yang rapi dengan kode warna membantu kamu mengingat detail jauh lebih lama dibanding hanya membaca teks panjang.',
    tips: [
      'Ubah catatan teks panjang jadi mind map atau bagan alur satu halaman.',
      'Pakai 3 warna stabilo dengan fungsi jelas: kuning untuk definisi, biru untuk rumus, hijau untuk contoh.',
      'Tonton video pembelajaran yang punya animasi atau ilustrasi visual sebelum membaca buku tebal.',
      'Tempel sticky notes berisi rumus atau poin penting di tempat yang sering kamu lihat.',
    ],
    imageSrc: '/images/style-visual-3d.jpg',
    imageAlt: 'Ilustrasi 3D karakter pelajar tipe visual dengan mind map dan catatan warna-warni',
    imageWidth: 1024,
    imageHeight: 1024,
  },
  auditori: {
    key: 'auditori',
    name: 'Tipe Auditori',
    tagline: 'Paling nyambung lewat penjelasan suara, diskusi, dan cerita.',
    description:
      'Kamu mudah menyerap materi saat mendengarkan penjelasan langsung, berdiskusi, atau mengucapkan ulang konsep dengan bahasamu sendiri. Suara, intonasi, dan alur percakapan jadi kunci utama yang bikin materi menempel di ingatan.',
    tips: [
      'Rekam penjelasan penting atau ringkasan suaramu sendiri, lalu dengarkan ulang saat perjalanan.',
      'Gunakan teknik Feynman: jelaskan materi yang baru kamu pelajari ke teman atau diri sendiri dengan suara keras.',
      'Bikin kelompok belajar kecil untuk saling tanya-jawab dan bertukar sudut pandang.',
      'Ubah hafalan yang kaku jadi ritme, akronim, atau kalimat yang enak diucapkan.',
    ],
    imageSrc: '/images/style-auditori-3d.jpg',
    imageAlt: 'Ilustrasi 3D karakter pelajar tipe auditori dengan headphone dan gelombang suara belajar',
    imageWidth: 1024,
    imageHeight: 1024,
  },
  kinestetik: {
    key: 'kinestetik',
    name: 'Tipe Kinestetik',
    tagline: 'Paling paham kalau langsung praktik, coba soal, dan bergerak.',
    description:
      'Kamu belajar paling cepat lewat pengalaman langsung dan keterlibatan fisik. Duduk diam terlalu lama hanya membaca teori sering bikin fokusmu buyar, tapi begitu kamu mencoba latihan soal atau simulasi, pemahamanmu langsung melesat.',
    tips: [
      'Terapkan teknik Pomodoro 25 menit belajar, lalu 5 menit berdiri atau peregangan ringan.',
      'Langsung kerjakan latihan soal atau studi kasus setelah membaca konsep dasar, jangan tunggu hafal semua.',
      'Gunakan flashcard fisik yang bisa kamu pegang, acak, dan kelompokkan sendiri.',
      'Saat menghafal materi, coba sambil berjalan pelan di kamar atau menulis ulang poin pentingnya.',
    ],
    imageSrc: '/images/style-kinestetik-3d.jpg',
    imageAlt: 'Ilustrasi 3D karakter pelajar tipe kinestetik yang aktif berlatih dan menyusun blok konsep',
    imageWidth: 1024,
    imageHeight: 1024,
  },
};

const STYLE_ORDER: LearningStyleKey[] = ['visual', 'auditori', 'kinestetik'];

export function isLearningStyleKey(value: unknown): value is LearningStyleKey {
  return value === 'visual' || value === 'auditori' || value === 'kinestetik';
}

export function calculateLearningStyle(answers: LearningStyleKey[]): QuizResultSummary {
  const scores: Record<LearningStyleKey, number> = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };

  for (const answer of answers) {
    scores[answer] += 1;
  }

  const totalAnswered = answers.length;

  const percentages: Record<LearningStyleKey, number> = {
    visual: totalAnswered === 0 ? 0 : Math.round((scores.visual / totalAnswered) * 100),
    auditori: totalAnswered === 0 ? 0 : Math.round((scores.auditori / totalAnswered) * 100),
    kinestetik: totalAnswered === 0 ? 0 : Math.round((scores.kinestetik / totalAnswered) * 100),
  };

  const maxScore = Math.max(scores.visual, scores.auditori, scores.kinestetik);
  const topStyles = STYLE_ORDER.filter((style) => scores[style] === maxScore);

  if (topStyles.length === 1) {
    return {
      primaryStyle: topStyles[0],
      secondaryStyle: null,
      scores,
      percentages,
      totalAnswered,
    };
  }

  const tieBreakerWeights: Record<LearningStyleKey, number> = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };

  for (const style of topStyles) {
    if (answers[0] === style) {
      tieBreakerWeights[style] += 2;
    }
    if (answers[2] === style) {
      tieBreakerWeights[style] += 1.5;
    }
  }

  const sortedTop = [...topStyles].sort((a, b) => {
    const diff = tieBreakerWeights[b] - tieBreakerWeights[a];
    if (diff !== 0) {
      return diff;
    }
    return STYLE_ORDER.indexOf(a) - STYLE_ORDER.indexOf(b);
  });

  return {
    primaryStyle: sortedTop[0],
    secondaryStyle: sortedTop[1],
    scores,
    percentages,
    totalAnswered,
  };
}
