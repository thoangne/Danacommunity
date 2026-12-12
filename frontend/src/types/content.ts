// =========================================================================
// Shared Content Types (100% DB-driven entities)
// =========================================================================

export type BlogMainCategoryType = "all" | "tin-tuc" | "lich-su" | "van-hoa";

export interface BlogCategory {
  id: string;
  label: string;
  description?: string;
  mainCategory?: string;
  count: number;
}

export interface BlogMainCategoryItem {
  id: BlogMainCategoryType;
  label: string;
  desc: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  mainCategory: "tin-tuc" | "lich-su" | "van-hoa";
  category: string;
  badge: string;
  badgeClass: string;
  fieldLocation: string;
  readTime: string;
  author: string;
  desc: string;
  image: string | null;
  slug: string;
}

export interface BlogChapter {
  id: string;
  number: string;
  categoryTag: string;
  title: string;
  content: string[];
  quote?: {
    text: string;
    author: string;
    source?: string;
  };
  highlightBox?: {
    type: "quote" | "comparison" | "archival" | "fact";
    title: string;
    description: string;
    details?: string[];
  };
  gallery?: {
    image: string | null;
    caption: string;
    alt: string;
  }[];
}

export interface BlogDetailArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  mainCategory: "tin-tuc" | "lich-su" | "van-hoa";
  categoryLabel: string;
  code: string;
  badge: string;
  badgeClass: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  authorInitials: string;
  fieldLocation: string;
  coverImage: string | null;
  coverCaption: string;
  coverSource: string;
  galleryImages?: (string | null)[];
  audioTitle: string;
  audioDuration: string;
  epigraphyQuote?: {
    chamText?: string;
    translation: string;
    source: string;
  };
  chapters: BlogChapter[];
  keyTakeaways: string[];
  relatedSlugs: string[];
}

export interface CraftCategory {
  id: string;
  label: string;
  village?: string;
  description?: string;
  count: number;
}

export interface CraftProduct {
  id: string;
  name: string;
  slug: string;
  category: string;
  categoryLabel: string;
  village: string;
  artisanId: number | null;
  artisanName: string;
  artisanTitle: string;
  artisanAvatar: string | null;
  priceEstimate: string;
  rawPrice?: number;
  materials: string[];
  dimensions: string;
  craftingTime: string;
  badge: string;
  badgeType: "exclusive" | "traditional" | "unesco" | "ocop" | string;
  summary: string;
  description: string;
  culturalMeaning: string;
  craftingSteps: {
    step: number;
    title: string;
    description: string;
  }[];
  images: (string | null)[];
  isFeatured: boolean;
  preservationStatus: string;
}

export interface GalleryPhoto {
  id: string;
  slug?: string;
  title: string;
  subtitle?: string;
  placement?: "culture_gallery" | "community_marquee" | "life_carousel" | string;
  category: string;
  badge?: string;
  badgeClass?: string;
  imageUrl: string | null;
  author: string;
  location: string;
  year: string;
  description: string;
  curatorNote?: string;
  tags: string[];
  rowGroup?: number;
  displayOrder?: number;
  isActive?: boolean;
}

export interface DigitalSite {
  id: string;
  slug?: string;
  name: string;
  ancientName: string;
  century: string;
  district: string;
  coords: [number, number];
  preservationStatus: string;
  scanResolution: string;
  model3DUrl?: string;
  image: string | null;
  description: string;
  artifactsCount: number;
  displayOrder?: number;
  isActive?: boolean;
}

export interface Model3DItem {
  id: string;
  slug?: string;
  title: string;
  category: "monument" | "ceramic" | "sculpture" | string;
  material: string;
  period: string;
  origin: string;
  polygonCount: string;
  previewImage: string | null;
  modelUrl?: string | null;
  description: string;
  highlights: string[];
  displayOrder?: number;
  isActive?: boolean;
}

export interface DigitalInscription {
  id: string;
  code: string;
  title: string;
  language: string;
  material: string;
  foundLocation: string;
  preservationPlace: string;
  transliterationSnippet: string;
  vietnameseMeaning: string;
  image: string | null;
  displayOrder?: number;
  isActive?: boolean;
}

export interface TourGuideStation {
  id: string | number;
  slug?: string;
  order: number;
  title: string;
  shortName?: string;
  ancientName: string;
  district: string;
  sub?: string;
  tagline: string;
  summary: string;
  paragraphs: string[];
  coords: [number, number];
  openHours: string;
  distance: string;
  rules: string;
  image: string | null;
  badge: string;
  badgeClass: string;
  highlights: string[];
  googleMapsUrl?: string;
}
