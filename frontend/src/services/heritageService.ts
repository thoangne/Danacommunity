import {
  ARTISANS,
  DESTINATION_OPTIONS,
  EXPERIENCE_OPTIONS,
  MANIFESTO_METRICS,
  MANIFESTO_STATS,
  TESTIMONIALS,
  TOURS,
  TRAVELER_OPTIONS,
  WAYPOINTS,
} from "../data/champaData";
import type { Artisan, Testimonial, Tour, Waypoint } from "../types/heritage";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

export interface PublicSettingsResponse {
  site_info?: {
    siteName?: string;
    tagline?: string;
    description?: string;
    contactEmail?: string;
    contactPhone?: string;
    address?: string;
  };
  home_carousel?: Array<{
    id: number;
    title: string;
    subtitle?: string;
    image: string;
    link?: string;
    order?: number;
    isActive?: boolean;
  }>;
  booking_options?: {
    destinations: string[];
    experiences: string[];
    travelers: string[];
  };
  manifesto_metrics?: Array<{
    icon: string;
    value: string;
    title: string;
    desc: string;
    colorClass: string;
  }>;
  manifesto_stats?: Array<{
    value: string;
    label: string;
    className: string;
  }>;
  about_dana_photos?: Array<{
    id: string;
    viewLabel: string;
    title: string;
    image: string;
    caption: string;
    detail: string;
  }>;
  about_dana_ancient_citations?: Array<{
    source: string;
    chamText: string;
    translation: string;
    meaning: string;
    badge: string;
  }>;
  about_dana_prominent_figures?: Array<{
    group: string;
    names: string;
    desc: string;
  }>;
}

/**
 * Lấy danh sách trạm di sản (Waypoints/Stations)
 * Tự động dự phòng an toàn (Zero Regression fallback) về WAYPOINTS gốc nếu API chưa sẵn sàng.
 */
export async function getWaypoints(): Promise<Waypoint[]> {
  try {
    const res = await fetch(`${API_BASE}/waypoints`);
    if (!res.ok) throw new Error("HTTP Error");
    const json = await res.json();
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data;
    }
  } catch {
    // Dự phòng âm thầm
  }
  return WAYPOINTS;
}

/**
 * Lấy danh sách đánh giá khách hàng (Testimonials)
 * Dự phòng an toàn về TESTIMONIALS gốc.
 */
export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const res = await fetch(`${API_BASE}/testimonials`);
    if (!res.ok) throw new Error("HTTP Error");
    const json = await res.json();
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data;
    }
  } catch {
    // Dự phòng âm thầm
  }
  return TESTIMONIALS;
}

/**
 * Lấy danh sách hành trình tour (Tours)
 * Dự phòng an toàn về TOURS gốc.
 */
export async function getTours(): Promise<Tour[]> {
  try {
    const res = await fetch(`${API_BASE}/tours`);
    if (!res.ok) throw new Error("HTTP Error");
    const json = await res.json();
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data;
    }
  } catch {
    // Dự phòng âm thầm
  }
  return TOURS;
}

/**
 * Lấy danh sách nghệ nhân Chăm (Artisans)
 * Dự phòng an toàn về ARTISANS gốc.
 */
export async function getArtisans(): Promise<Artisan[]> {
  try {
    const res = await fetch(`${API_BASE}/craft/artisans`);
    if (!res.ok) throw new Error("HTTP Error");
    const json = await res.json();
    if (json.success && Array.isArray(json.data) && json.data.length > 0) {
      return json.data.map((a: Record<string, unknown>) => ({
        id: a.id,
        name: a.name,
        slug: a.slug,
        title: a.title,
        experience: a.experience,
        village: a.village,
        specialty: a.specialty,
        yearsOfDedication: a.years_of_dedication || a.yearsOfDedication,
        achievements: typeof a.achievements === "string" ? JSON.parse(a.achievements) : a.achievements || [],
        workshopLocation: a.workshop_location || a.workshopLocation,
        quote: a.quote,
        bio: a.bio,
        schedule: a.schedule,
        image: a.avatar_image || a.image,
        handsImage: a.hands_image || a.handsImage,
        productImage: a.product_image || a.productImage,
        productName: a.product_name || a.productName,
        featuredProductIds: typeof a.featured_product_ids === "string" ? JSON.parse(a.featured_product_ids) : a.featured_product_ids || a.featuredProductIds || [],
        badgeClass: a.badge_class || a.badgeClass || "bg-primary text-on-primary",
      }));
    }
  } catch {
    // Dự phòng âm thầm
  }
  return ARTISANS;
}

/**
 * Lấy cấu hình website và các tuỳ chọn linh hoạt từ CMS
 */
export async function getPublicSettings(): Promise<PublicSettingsResponse | null> {
  try {
    const res = await fetch(`${API_BASE}/settings/public`);
    if (!res.ok) throw new Error("HTTP Error");
    const json = await res.json();
    if (json.success && json.data) {
      return json.data;
    }
  } catch {
    // Dự phòng âm thầm
  }
  return {
    booking_options: {
      destinations: DESTINATION_OPTIONS,
      experiences: EXPERIENCE_OPTIONS,
      travelers: TRAVELER_OPTIONS,
    },
    manifesto_metrics: MANIFESTO_METRICS,
    manifesto_stats: MANIFESTO_STATS,
  };
}
