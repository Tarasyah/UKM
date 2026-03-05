import type { LucideIcon } from 'lucide-react';
import { Landmark, Mountain, Goal, Palette, BookOpen, Heart } from 'lucide-react';

export type Organization = {
  id: string;
  name: string;
  description: string;
  Icon: LucideIcon;
  tags: string[];
  color: string;
};

export const organizations: Organization[] = [
  {
    id: 'bem-dpm',
    name: 'BEM & DPM',
    description: "Kembangkan kepemimpinan dan keterampilan organisasi dengan terlibat dalam pemerintahan mahasiswa. Wakili suara mahasiswa dan buat dampak nyata pada kehidupan kampus.",
    Icon: Landmark,
    tags: ['leadership', 'governance', 'social', 'advocacy', 'management'],
    color: 'emerald',
  },
  {
    id: 'pencinta-alam',
    name: 'Pecinta Alam',
    description: "Jelajahi alam bebas! Jika kamu suka mendaki, berkemah, dan konservasi, ini adalah tempat untukmu. Bergabunglah dengan kami untuk petualangan seru dan kegiatan lingkungan.",
    Icon: Mountain,
    tags: ['outdoor', 'adventure', 'nature', 'environment', 'teamwork'],
    color: 'amber',
  },
  {
    id: 'futsal',
    name: 'Klub Futsal',
    description: "Bergabunglah dengan permainan tercepat di kampus! Baik kamu pemain berpengalaman atau pemula, klub futsal kami mengutamakan kerja tim, keterampilan, dan bersenang-senang di lapangan.",
    Icon: Goal,
    tags: ['sports', 'teamwork', 'fitness', 'competition', 'social'],
    color: 'rose',
  },
  {
    id: 'kesenian',
    name: 'Klub Kesenian',
    description: "Bebaskan kreativitasmu! Dari musik dan tari hingga teater dan seni rupa, Klub Kesenian adalah komunitas yang dinamis bagi semua pikiran kreatif untuk mengekspresikan diri.",
    Icon: Palette,
    tags: ['art', 'creativity', 'performance', 'music', 'culture'],
    color: 'violet',
  },
  {
    id: 'rohis',
    name: 'Rohis (Kerohanian Islam)',
    description: "Perdalam imanmu dan terhubung dengan komunitas yang suportif. Rohis menawarkan kajian keagamaan, kegiatan sosial, dan ruang yang damai untuk pertumbuhan spiritual.",
    Icon: BookOpen,
    tags: ['religious', 'spirituality', 'community', 'islamic', 'social'],
    color: 'sky',
  },
  {
    id: 'rokris',
    name: 'Rokris (Kerohanian Kristen)',
    description: "Perkuat perjalanan spiritualmu dalam persekutuan Kristen yang hangat dan ramah. Bergabunglah dengan kami untuk ibadah, pendalaman Alkitab, dan acara penjangkauan masyarakat.",
    Icon: Heart,
    tags: ['religious', 'spirituality', 'community', 'christian', 'social'],
    color: 'lime',
  },
];
