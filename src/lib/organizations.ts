import type { LucideIcon } from 'lucide-react';
import { Landmark, Mountain, Futbol, Palette, BookOpen, Heart } from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';

export type Organization = {
  id: string;
  name: string;
  description: string;
  Icon: LucideIcon;
  tags: string[];
  image: {
    url: string;
    hint: string;
  };
};

const getImage = (id: string) => {
  const imageData = PlaceHolderImages.find(img => img.id === id);
  return {
    url: imageData?.imageUrl || '',
    hint: imageData?.imageHint || '',
  }
}

export const organizations: Organization[] = [
  {
    id: 'bem-dpm',
    name: 'BEM & DPM',
    description: "Develop leadership and organizational skills by getting involved in student governance. Represent the student body and make a real impact on campus life.",
    Icon: Landmark,
    tags: ['leadership', 'governance', 'social', 'advocacy', 'management'],
    image: getImage('org-bem-dpm'),
  },
  {
    id: 'pencinta-alam',
    name: 'Pencinta Alam',
    description: "Explore the great outdoors! If you love hiking, camping, and conservation, this is the place for you. Join us for thrilling adventures and environmental activities.",
    Icon: Mountain,
    tags: ['outdoor', 'adventure', 'nature', 'environment', 'teamwork'],
    image: getImage('org-pencinta-alam'),
  },
  {
    id: 'futsal',
    name: 'Futsal Club',
    description: "Join the fastest game on campus! Whether you're a seasoned player or a beginner, our futsal club is all about teamwork, skill, and having fun on the court.",
    Icon: Futbol,
    tags: ['sports', 'teamwork', 'fitness', 'competition', 'social'],
    image: getImage('org-futsal'),
  },
  {
    id: 'kesenian',
    name: 'Kesenian',
    description: "Unleash your creativity! From music and dance to theatre and visual arts, the Arts Club is a vibrant community for all creative minds to express themselves.",
    Icon: Palette,
    tags: ['art', 'creativity', 'performance', 'music', 'culture'],
    image: getImage('org-kesenian'),
  },
  {
    id: 'rohis',
    name: 'Rohis (Islamic Spirituality)',
    description: "Deepen your faith and connect with a supportive community. Rohis offers religious studies, social activities, and a peaceful space for spiritual growth.",
    Icon: BookOpen,
    tags: ['religious', 'spirituality', 'community', 'islamic', 'social'],
    image: getImage('org-rohis'),
  },
  {
    id: 'rokris',
    name: 'Rokris (Christian Spirituality)',
    description: "Strengthen your spiritual journey within a warm and welcoming Christian fellowship. Join us for worship, bible study, and community outreach events.",
    Icon: Heart,
    tags: ['religious', 'spirituality', 'community', 'christian', 'social'],
    image: getImage('org-rokris'),
  },
];
