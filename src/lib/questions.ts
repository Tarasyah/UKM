export type Question = {
  id: number;
  text: string;
  options: {
    text: string;
    tags: string[];
  }[];
};

export const questions: Question[] = [
  {
    id: 1,
    text: 'Saat menghadapi masalah kelompok, kamu cenderung:',
    options: [
      { text: 'Mengambil alih dan mengatur solusi', tags: ['leadership', 'management'] },
      { text: 'Mencari ide-ide kreatif dan tidak biasa', tags: ['creativity', 'art'] },
      { text: 'Mendorong kerja sama tim dan mendengarkan semua orang', tags: ['teamwork', 'social'] },
      { text: 'Mencari tempat tenang untuk merenung', tags: ['spirituality', 'introversion'] },
    ],
  },
  {
    id: 2,
    text: 'Akhir pekan idealmu melibatkan:',
    options: [
      { text: 'Mendaki atau menjelajahi jalur alam baru', tags: ['outdoor', 'adventure', 'nature'] },
      { text: 'Bermain olahraga kompetitif bersama teman', tags: ['sports', 'competition', 'fitness'] },
      { text: 'Menghadiri konser atau pameran seni', tags: ['art', 'music', 'culture'] },
      { text: 'Menjadi sukarelawan untuk tujuan yang kamu yakini', tags: ['advocacy', 'community', 'social'] },
    ],
  },
  {
    id: 3,
    text: 'Kamu merasa paling bersemangat saat:',
    options: [
      { text: 'Aktif secara fisik dan menggerakkan tubuh', tags: ['fitness', 'sports'] },
      { text: 'Menciptakan sesuatu yang baru dengan tangan atau pikiran', tags: ['creativity', 'art'] },
      { text: 'Dalam percakapan yang mendalam dan bermakna dengan orang lain', tags: ['community', 'spirituality'] },
      { text: 'Memimpin proyek menuju hasil yang sukses', tags: ['leadership', 'management'] },
    ],
  },
  {
    id: 4,
    text: 'Tantangan seperti apa yang paling membuatmu bersemangat?',
    options: [
      { text: 'Tantangan fisik, seperti mendaki puncak', tags: ['adventure', 'outdoor', 'fitness'] },
      { text: 'Tantangan intelektual, seperti debat', tags: ['advocacy', 'governance'] },
      { text: 'Tantangan kreatif, seperti mementaskan drama', tags: ['performance', 'art', 'creativity'] },
      { text: 'Tantangan tim, seperti memenangkan turnamen', tags: ['teamwork', 'competition', 'sports'] },
    ],
  },
  {
    id: 5,
    text: "Kamu lebih suka menghabiskan sore hari:",
    options: [
      { text: 'Di perpustakaan atau kelompok belajar yang tenang', tags: ['spirituality', 'religious'] },
      { text: 'Di pusat kegiatan mahasiswa yang ramai bertemu orang baru', tags: ['social', 'community'] },
      { text: 'Di studio, berlatih alat musik atau melukis', tags: ['music', 'art', 'creativity'] },
      { text: 'Di lapangan, berlatih untuk pertandingan', tags: ['sports', 'fitness'] },
    ],
  },
  {
    id: 6,
    text: '"Membuat perbedaan" bagimu berarti:',
    options: [
      { text: 'Melindungi lingkungan untuk generasi mendatang', tags: ['environment', 'nature', 'advocacy'] },
      { text: 'Mewakili dan membantu sesama mahasiswa', tags: ['governance', 'leadership', 'advocacy'] },
      { text: 'Membawa kegembiraan bagi orang lain melalui pertunjukan atau seni', tags: ['performance', 'art', 'culture'] },
      { text: 'Membangun komunitas iman yang kuat dan suportif', tags: ['community', 'religious', 'spirituality'] },
    ],
  },
  {
    id: 7,
    text: "Cara belajarmu yang paling disukai?",
    options: [
      { text: 'Melalui pengalaman langsung dan tindakan', tags: ['outdoor', 'sports', 'adventure'] },
      { text: 'Melalui diskusi, debat, dan perencanaan', tags: ['governance', 'leadership', 'social'] },
      { text: 'Melalui ekspresi kreatif dan eksperimen', tags: ['art', 'creativity', 'performance'] },
      { text: 'Melalui belajar, berdoa, dan refleksi', tags: ['religious', 'spirituality'] },
    ],
  },
  {
    id: 8,
    text: 'Kamu paling nyaman:',
    options: [
      { text: 'Di tengah keramaian yang energik', tags: ['social', 'performance'] },
      { text: 'Dengan sekelompok kecil teman dekat', tags: ['community', 'teamwork'] },
      { text: 'Sendirian dengan pikiran dan idemu', tags: ['creativity', 'spirituality'] },
      { text: 'Di tempat terbuka, dikelilingi oleh alam', tags: ['nature', 'outdoor'] },
    ],
  },
  {
    id: 9,
    text: 'Saat memilih aktivitas, kamu memprioritaskan:',
    options: [
      { text: 'Peluang untuk pertumbuhan pribadi dan kepemimpinan', tags: ['leadership', 'management'] },
      { text: 'Kesempatan untuk aktif secara fisik', tags: ['fitness', 'sports'] },
      { text: 'Hubungan dengan tujuan yang lebih tinggi atau iman', tags: ['religious', 'spirituality'] },
      { text: 'Sensasi petualangan dan menjelajahi tempat-tempat baru', tags: ['adventure', 'outdoor'] },
    ],
  },
  {
    id: 10,
    text: 'Acara yang sukses bagimu adalah acara di mana:',
    options: [
      { text: 'Semua orang bekerja sama dengan mulus sebagai sebuah tim', tags: ['teamwork', 'social'] },
      { text: 'Sebuah rencana yang kompleks dieksekusi dengan sempurna', tags: ['management', 'governance'] },
      { text: 'Penonton terharu dan terinspirasi', tags: ['performance', 'art', 'culture'] },
      { text: 'Kamu merasakan persekutuan dan hubungan yang kuat', tags: ['community', 'spirituality'] },
    ],
  },
];
