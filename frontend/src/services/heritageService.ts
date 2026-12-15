import type { Artisan, Testimonial, Tour, Waypoint } from "../types/heritage";
import type {
  BlogArticle,
  BlogCategory,
  BlogDetailArticle,
  CraftCategory,
  CraftProduct,
  DigitalInscription,
  DigitalSite,
  GalleryPhoto,
  Model3DItem,
  TourGuideStation,
} from "../types/content";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

export interface PublicSettingsResponse {
  site_info?: {
    siteName?: string;
    tagline?: string;
    description?: string;
    contactEmail?: string;
    contactPhone?: string;
    address?: string;
  } | null;
  seo_defaults?: {
    metaTitle?: string;
    metaDescription?: string;
    ogImage?: string | null;
    keywords?: string;
  } | null;
  social_links?: {
    facebook?: string;
    youtube?: string;
    zalo?: string;
    instagram?: string;
  } | null;
  hero_image?: string | null;
  home_carousel?: Array<{
    id: number;
    title: string;
    subtitle?: string;
    image: string | null;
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
    image: string | null;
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

function safeParseArray<T>(val: unknown): T[] {
  if (Array.isArray(val)) return val as T[];
  if (typeof val === "string") {
    try {
      const parsed = JSON.parse(val);
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      return [];
    }
  }
  return [];
}

/**
 * 1. Điểm di sản (Waypoints / 8 trạm thuyết minh) — đọc 100% từ PostgreSQL
 */
export async function getWaypoints(): Promise<Waypoint[]> {
  try {
    const res = await fetch(`${API_BASE}/waypoints`);
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data;
    }
  } catch {
    // DB/API chưa sẵn sàng -> trả mảng rỗng an toàn, không dùng dữ liệu cứng
  }
  return [];
}

export async function getTourStations(): Promise<TourGuideStation[]> {
  try {
    const res = await fetch(`${API_BASE}/waypoints`);
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data.map((w: Record<string, unknown>, idx: number) => ({
        id: (w.slug as string) || (w.id as string | number) || idx + 1,
        slug: (w.slug as string) || "",
        order: Number(w.order ?? w.orderIndex ?? idx + 1),
        title: (w.title as string) || "",
        shortName: (w.shortName as string) || "",
        ancientName: (w.ancientName as string) || "",
        district: (w.district as string) || "",
        sub: (w.sub as string) || "",
        tagline: (w.tagline as string) || "",
        summary: (w.summary as string) || "",
        paragraphs: safeParseArray<string>(w.paragraphs),
        coords: Array.isArray(w.coords) && w.coords.length === 2
          ? [Number(w.coords[0]), Number(w.coords[1])]
          : [11.6033, 108.9482],
        openHours: (w.openHours as string) || "",
        distance: (w.distance as string) || "",
        rules: (w.rules as string) || "",
        image: (w.image as string | null) ?? null,
        badge: (w.badge as string) || "",
        badgeClass: (w.badgeClass as string) || "bg-primary text-white",
        highlights: safeParseArray<string>(w.highlights),
        googleMapsUrl: (w.googleMapsUrl as string | undefined) || undefined,
      }));
    }
  } catch {
    // Trả mảng rỗng an toàn
  }
  return [];
}

/**
 * 2. Đánh giá khách hàng (Testimonials) — đọc 100% từ PostgreSQL
 */
export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const res = await fetch(`${API_BASE}/testimonials`);
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data;
    }
  } catch {
    // Trả mảng rỗng an toàn
  }
  return [];
}

/**
 * 3. Hành trình Tour — đọc 100% từ PostgreSQL
 */
export async function getTours(): Promise<Tour[]> {
  try {
    const res = await fetch(`${API_BASE}/tours`);
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data;
    }
  } catch {
    // Trả mảng rỗng an toàn
  }
  return [];
}

export async function getTourBySlug(slug: string): Promise<Tour | null> {
  try {
    const res = await fetch(`${API_BASE}/tours/${encodeURIComponent(slug)}`);
    if (!res.ok) return null;
    const json = await res.json();
    if (json.success && json.data) {
      return json.data;
    }
  } catch {
    // Trả null an toàn
  }
  return null;
}

/**
 * 4. Nghệ nhân Chăm (Artisans) — đọc 100% từ PostgreSQL
 */
export async function getArtisans(): Promise<Artisan[]> {
  try {
    const res = await fetch(`${API_BASE}/craft/artisans?limit=100`);
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data.map((a: Record<string, unknown>) => ({
        id: Number(a.id),
        name: (a.name as string) || "",
        slug: (a.slug as string) || "",
        title: (a.title as string) || "",
        experience: (a.experience as string) || "",
        village: (a.village as string) || "",
        specialty: (a.specialty as string) || "",
        yearsOfDedication: Number(a.years_of_dedication ?? a.yearsOfDedication ?? 0),
        achievements: safeParseArray<string>(a.achievements),
        workshopLocation: (a.workshop_location as string) || (a.workshopLocation as string) || "",
        quote: (a.quote as string) || "",
        bio: (a.bio as string) || "",
        storyTitle: (a.story_title as string | null) ?? (a.storyTitle as string | null) ?? null,
        storyContent: (a.story_content as string | null) ?? (a.storyContent as string | null) ?? null,
        schedule: (a.schedule as string) || "",
        image: (a.avatar_image as string | null) ?? (a.image as string | null) ?? null,
        handsImage: (a.hands_image as string | null) ?? (a.handsImage as string | null) ?? null,
        productImage: (a.product_image as string | null) ?? (a.productImage as string | null) ?? null,
        productName: (a.product_name as string) || (a.productName as string) || "",
        featuredProductIds: safeParseArray<string>(a.featured_product_ids ?? a.featuredProductIds),
        badgeClass: (a.badge_class as string) || (a.badgeClass as string) || "bg-primary text-on-primary",
      }));
    }
  } catch {
    // Trả mảng rỗng an toàn
  }
  return [];
}

/**
 * 5. Tác phẩm làng nghề & Danh mục (Craft Products & Categories) — đọc 100% từ PostgreSQL
 */
export async function getCraftProducts(params?: {
  category?: string;
  artisanId?: number | string;
  search?: string;
  limit?: number;
}): Promise<CraftProduct[]> {
  try {
    const query = new URLSearchParams();
    if (params?.category && params.category !== "all") query.set("category", params.category);
    if (params?.artisanId) query.set("artisanId", String(params.artisanId));
    if (params?.search) query.set("search", params.search);
    query.set("limit", String(params?.limit || 100));

    const res = await fetch(`${API_BASE}/craft/products?${query.toString()}`);
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data.map((p: Record<string, unknown>) => ({
        id: String(p.id),
        name: (p.name as string) || "",
        slug: (p.slug as string) || "",
        category: (p.category_id as string) || (p.category as string) || "",
        categoryLabel: (p.category_label as string) || (p.category_id as string) || "",
        village: (p.village as string) || "",
        artisanId: p.artisan_id !== null && p.artisan_id !== undefined ? Number(p.artisan_id) : null,
        artisanName: (p.artisan_name as string) || "Nghệ nhân Chăm",
        artisanTitle: (p.artisan_title as string) || "",
        artisanAvatar: (p.artisan_avatar as string | null) ?? null,
        priceEstimate: (p.price_estimate as string) || "Liên hệ",
        rawPrice: p.raw_price ? Number(p.raw_price) : undefined,
        materials: safeParseArray<string>(p.materials),
        dimensions: (p.dimensions as string) || "",
        craftingTime: (p.crafting_time as string) || "",
        badge: (p.badge as string) || "Thủ công",
        badgeType: (p.badge_type as string) || "traditional",
        summary: (p.summary as string) || "",
        description: (p.description as string) || (p.summary as string) || "",
        culturalMeaning: (p.cultural_meaning as string) || "",
        craftingSteps: safeParseArray<{ step: number; title: string; description: string }>(p.crafting_steps),
        images: safeParseArray<string | null>(p.images),
        isFeatured: Boolean(p.is_featured),
        preservationStatus: (p.preservation_status as string) || "",
      }));
    }
  } catch {
    // Trả mảng rỗng an toàn
  }
  return [];
}

export async function getCraftCategories(): Promise<CraftCategory[]> {
  try {
    const res = await fetch(`${API_BASE}/craft/categories`);
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data.map((c: Record<string, unknown>) => ({
        id: String(c.id),
        label: (c.label as string) || String(c.id),
        village: (c.village as string) || "",
        description: (c.description as string) || "",
        count: Number(c.product_count ?? c.count ?? 0),
      }));
    }
  } catch {
    // Trả mảng rỗng an toàn
  }
  return [];
}

/**
 * 6. Bài viết & Danh mục bài viết (Blog) — đọc 100% từ PostgreSQL
 */
export async function getPublishedPosts(limit = 50): Promise<BlogArticle[]> {
  try {
    const res = await fetch(`${API_BASE}/posts?limit=${limit}`);
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data.map((item: Record<string, unknown>) => ({
        id: String(item.id),
        title: (item.title as string) || "",
        mainCategory: ((item.mainCategory as string) || "van-hoa") as "tin-tuc" | "lich-su" | "van-hoa",
        category: (item.category as string) || "craft",
        badge: (item.badge as string) || "Khảo Cứu Di Sản",
        badgeClass: (item.badgeClass as string) || "bg-primary/10 text-primary border-primary/20",
        fieldLocation: (item.fieldLocation as string) || "Panduranga",
        readTime: (item.readTime as string) || "5 phút đọc",
        author: (item.authorName as string) || "Dana Community",
        desc: (item.excerpt as string) || (item.title as string) || "",
        image: (item.coverImage as string | null) ?? null,
        slug: (item.slug as string) || "",
      }));
    }
  } catch {
    // Trả mảng rỗng an toàn
  }
  return [];
}

export async function getBlogCategories(): Promise<BlogCategory[]> {
  try {
    const res = await fetch(`${API_BASE}/posts/categories`);
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data;
    }
  } catch {
    // Trả mảng rỗng an toàn
  }
  return [];
}

export async function getPublishedPostBySlug(slug: string): Promise<BlogDetailArticle | null> {
  try {
    const res = await fetch(`${API_BASE}/posts/detail/${encodeURIComponent(slug)}`);
    if (!res.ok) return null;
    const resData = await res.json();
    if (!resData.success || !resData.data) return null;

    const raw = resData.data;
    const chapters = raw.content
      ? String(raw.content)
          .split("\n\n## ")
          .map((section: string, idx: number) => {
            const lines = section.split("\n\n");
            const heading =
              idx === 0 && !section.startsWith("## ")
                ? "Tổng quan nghiên cứu di sản"
                : lines[0].replace("## ", "").trim();
            const textLines = idx === 0 && !section.startsWith("## ") ? lines : lines.slice(1);
            return {
              id: `chuong-${idx + 1}`,
              number: `0${idx + 1}`,
              categoryTag: raw.category || "Khảo cứu thực địa",
              title: heading,
              content: textLines,
            };
          })
      : [];

    return {
      id: String(raw.id),
      slug: raw.slug,
      title: raw.title,
      subtitle: raw.excerpt || "",
      mainCategory: raw.mainCategory || "van-hoa",
      categoryLabel:
        raw.mainCategory === "tin-tuc"
          ? "Tin tức & Sự kiện"
          : raw.mainCategory === "lich-su"
            ? "Tiến trình Lịch sử"
            : "Văn hóa & Nghệ thuật",
      code: "PNDR-" + String(raw.id || "0000").slice(-4),
      badge: raw.badge || "Khảo Cứu Di Sản",
      badgeClass: raw.badgeClass || "bg-primary/10 text-primary border-primary/20",
      readTime: raw.readTime || "5 phút đọc",
      date: new Date(raw.publishedAt || raw.createdAt || Date.now()).toLocaleDateString("vi-VN"),
      author: raw.authorName || "Dana Community",
      authorRole: "Nghiên cứu viên Di sản Champa",
      authorInitials: String(raw.authorName || "DN").slice(0, 2).toUpperCase(),
      fieldLocation: raw.fieldLocation || "Panduranga",
      coverImage: raw.coverImage || null,
      coverCaption: raw.title,
      coverSource: "Kho tư liệu khảo cứu Panduranga",
      galleryImages: Array.isArray(raw.galleryImages) ? raw.galleryImages : [],
      audioTitle: "Thanh âm kèn Saranai & Lễ hội",
      audioDuration: "03:45",
      chapters,
      keyTakeaways: [
        `Địa điểm khảo cứu thực tế: ${raw.fieldLocation || "Panduranga"}.`,
        "Di sản đặc thù lưu giữ tri thức bản địa người Chăm.",
      ],
      relatedSlugs: [],
    };
  } catch {
    return null;
  }
}

/**
 * 7. Thư viện Ảnh (Culture Gallery, Community Marquee, Life Carousel) — đọc 100% từ PostgreSQL
 */
export async function getGalleryPhotos(params?: {
  placement?: string;
  category?: string;
  search?: string;
}): Promise<GalleryPhoto[]> {
  try {
    const query = new URLSearchParams();
    if (params?.placement) query.set("placement", params.placement);
    if (params?.category && params.category !== "all") query.set("category", params.category);
    if (params?.search) query.set("search", params.search);
    const qs = query.toString() ? `?${query.toString()}` : "";
    const res = await fetch(`${API_BASE}/gallery${qs}`);
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      return json.data;
    }
  } catch {
    // Trả mảng rỗng an toàn
  }
  return [];
}

/**
 * 8. Số hóa Di sản (Sites, 3D Models, Inscriptions) — đọc 100% từ PostgreSQL
 */
export async function getDigitalSites(): Promise<DigitalSite[]> {
  try {
    const res = await fetch(`${API_BASE}/digital-heritage/sites`);
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) return json.data;
  } catch {
    // Trả mảng rỗng an toàn
  }
  return [];
}

export async function getDigitalModels(): Promise<Model3DItem[]> {
  try {
    const res = await fetch(`${API_BASE}/digital-heritage/models`);
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) return json.data;
  } catch {
    // Trả mảng rỗng an toàn
  }
  return [];
}

export async function getDigitalInscriptions(): Promise<DigitalInscription[]> {
  try {
    const res = await fetch(`${API_BASE}/digital-heritage/inscriptions`);
    if (!res.ok) return [];
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) return json.data;
  } catch {
    // Trả mảng rỗng an toàn
  }
  return [];
}

/**
 * 9. Cấu hình Website công khai (Site Settings) — đọc 100% từ PostgreSQL
 */
export async function getPublicSettings(): Promise<PublicSettingsResponse | null> {
  try {
    const res = await fetch(`${API_BASE}/settings/public`);
    if (!res.ok) return null;
    const json = await res.json();
    if (json.success && json.data) {
      return json.data;
    }
  } catch {
    // Trả null an toàn
  }
  return null;
}
