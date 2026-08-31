export type PastelTheme = 'sage' | 'rose' | 'cerulean' | 'sand' | 'lavender';

export interface CurriculumWeek {
  week: number;
  title: string;
  focus: string;
  description: string;
  practicalWork: string;
}

export interface EducationClass {
  id: string;
  code: string;
  badgeNumber: string;
  title: string;
  titleEn: string;
  subtitle: string;
  shortDesc: string;
  fullDesc: string;
  theme: PastelTheme;
  bgColor: string;
  hoverBgColor: string;
  accentColor: string;
  textColor: string;
  badgeTextColor: string;
  tag: string;
  level: '입문 (Beginner)' | '중급 (Intermediate)' | '심화/마스터 (Advanced)';
  duration: string; // e.g. "8주 (주 1회, 3시간)"
  schedule: string; // e.g. "매주 토요일 14:00 - 17:00"
  targetAudience: string;
  tuition: number; // in KRW
  tuitionDisplay: string;
  capacity: number;
  remainingSeats: number;
  instructor: {
    name: string;
    role: string;
    bio: string;
    avatar: string;
  };
  thumbnail: string;
  highlights: string[];
  equipmentProvided: string[];
  curriculum: CurriculumWeek[];
}

export interface ArtworkDetails {
  year: string;
  camera: string;
  lens: string;
  filmOrSensor: string;
  location: string;
  dimensions: string;
  edition: string;
}

export interface ExhibitionItem {
  id: string;
  title: string;
  titleEn: string;
  artist: string;
  artistEn: string;
  artistBio?: string;
  period: string;
  location: string;
  status: 'current' | 'upcoming' | 'archive' | 'graduate';
  statusLabel: string;
  category: 'Fine Art' | 'Documentary' | 'Spatial & Architecture' | 'Portraiture' | 'Experimental';
  coverImage: string;
  aspectRatio: 'aspect-[4/5]' | 'aspect-[1/1]' | 'aspect-[16/10]' | 'aspect-[3/4]';
  artistStatement: string;
  curatorNote: string;
  details: ArtworkDetails;
  exhibitionRoom: string;
  entryFee: string;
  galleryHours: string;
}

export interface ConsultingOption {
  id: string;
  name: string;
  description: string;
  pricePerSession: number;
  iconName: string;
}

export interface ConsultingPackage {
  id: string;
  code: string;
  badgeNumber: string;
  title: string;
  titleEn: string;
  subtitle: string;
  description: string;
  theme: PastelTheme;
  bgColor: string;
  hoverBgColor: string;
  accentColor: string;
  badgeTextColor: string;
  idealFor: string[];
  deliverables: string[];
  baseSessions: number;
  basePrice: number;
  basePriceDisplay: string;
  leadTime: string;
}

export interface FilmRecipe {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  palette: string[];
  toneParameters: {
    temperature: string;
    tint: string;
    contrast: string;
    highlights: string;
    shadows: string;
    filmGrain: string;
  };
  sampleImage: string;
  moodTag: string;
}

export interface SpaceFacility {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  image: string;
  details: string[];
}
