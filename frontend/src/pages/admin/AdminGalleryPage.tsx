import { useState, useEffect, useCallback } from "react";
import {
  Camera,
  Plus,
  Search,
  Edit,
  Trash2,
  Loader2,
  X,
  Image as ImageIcon,
  CheckCircle2,
  EyeOff,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "../../context/AuthContext";
import AdminLayout from "../../components/admin/AdminLayout";
import MediaPickerModal from "../../components/admin/MediaPickerModal";
import SafeImage from "../../components/ui/SafeImage";
import type { GalleryPhoto } from "../../types/content";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

const PLACEMENT_OPTIONS = [
  { value: "culture_gallery", label: "Kho ảnh Văn hóa (Trang Số hóa)" },
  { value: "community_marquee", label: "Dải ảnh Cộng đồng (Marquee)" },
  { value: "life_carousel", label: "Carousel Nhịp sống Palei" },
];

const CATEGORY_OPTIONS = [
  { value: "kalan", label: "Kiến trúc Đền Tháp" },
  { value: "artisan", label: "Làng nghề & Nghệ nhân" },
  { value: "festival", label: "Lễ hội & Nghi lễ" },
  { value: "artifact", label: "Hiện vật & Cổ vật" },
  { value: "community", label: "Cộng đồng & Đời sống" },
];

interface GalleryFormState {
  title: string;
  subtitle: string;
  placement: string;
  category: string;
  badge: string;
  badgeClass: string;
  imageUrl: string | null;
  author: string;
  location: string;
  year: string;
  description: string;
  curatorNote: string;
  tags: string;
  rowGroup: number;
  displayOrder: number;
  isActive: boolean;
}

const EMPTY_FORM: GalleryFormState = {
  title: "",
  subtitle: "",
  placement: "culture_gallery",
  category: "kalan",
  badge: "",
  badgeClass: "bg-primary/10 text-primary",
  imageUrl: null,
  author: "",
  location: "",
  year: new Date().getFullYear().toString(),
  description: "",
  curatorNote: "",
  tags: "",
  rowGroup: 1,
  displayOrder: 0,
  isActive: true,
};

export default function AdminGalleryPage() {
  const { token, user } = useAuth();
  const canDelete =
    user?.role === "admin" ||
    user?.role === "super_admin" ||
    user?.email === "admin@champaweb.vn" ||
    user?.email === "admin@danacommunity.vn";

  const [items, setItems] = useState<GalleryPhoto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [placementFilter, setPlacementFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [missingImageOnly, setMissingImageOnly] = useState(false);
  const [search, setSearch] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<GalleryPhoto | null>(null);
  const [formData, setFormData] = useState<GalleryFormState>(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);

  const fetchItems = useCallback(async () => {
    setIsLoading(true);
    try {
      const qs = new URLSearchParams();
      if (placementFilter !== "all") qs.set("placement", placementFilter);
      if (categoryFilter !== "all") qs.set("category", categoryFilter);
      if (search.trim()) qs.set("search", search.trim());

      const res = await fetch(`${API_BASE}/admin/gallery?${qs.toString()}`, {
        headers: { Authorization: `Bearer ${token || ""}` },
      });
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setItems(json.data);
      } else {
        setItems([]);
      }
    } catch {
      toast.error("Không thể tải danh sách thư viện ảnh.");
      setItems([]);
    } finally {
      setIsLoading(false);
    }
  }, [placementFilter, categoryFilter, search, token]);

  useEffect(() => {
    void fetchItems();
  }, [fetchItems]);

  const displayedItems = missingImageOnly
    ? items.filter((item) => !item.imageUrl)
    : items;

  const missingImageCount = items.filter((item) => !item.imageUrl).length;

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      ...EMPTY_FORM,
      placement: placementFilter !== "all" ? placementFilter : "culture_gallery",
      category: categoryFilter !== "all" ? categoryFilter : "kalan",
      displayOrder: items.length + 1,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item: GalleryPhoto) => {
    setEditingItem(item);
    setFormData({
      title: item.title || "",
      subtitle: item.subtitle || "",
      placement: item.placement || "culture_gallery",
      category: item.category || "kalan",
      badge: item.badge || "",
      badgeClass: item.badgeClass || "bg-primary/10 text-primary",
      imageUrl: item.imageUrl ?? null,
      author: item.author || "",
      location: item.location || "",
      year: item.year || "",
      description: item.description || "",
      curatorNote: item.curatorNote || "",
      tags: Array.isArray(item.tags) ? item.tags.join(", ") : "",
      rowGroup: item.rowGroup ?? 1,
      displayOrder: item.displayOrder ?? 0,
      isActive: item.isActive !== false,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error("Vui lòng nhập tiêu đề ảnh.");
      return;
    }

    setIsSubmitting(true);
    try {
      const url = editingItem
        ? `${API_BASE}/admin/gallery/${editingItem.id}`
        : `${API_BASE}/admin/gallery`;
      const method = editingItem ? "PUT" : "POST";

      const payload = {
        ...formData,
        imageUrl: formData.imageUrl && formData.imageUrl.trim() ? formData.imageUrl.trim() : null,
        tags: formData.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token || ""}`,
        },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (res.ok && json.success) {
        toast.success(
          editingItem
            ? "Đã cập nhật ảnh di sản thành công."
            : "Đã thêm ảnh mới vào cơ sở dữ liệu."
        );
        setIsModalOpen(false);
        void fetchItems();
      } else {
        toast.error(json.message || "Không thể lưu dữ liệu ảnh.");
      }
    } catch {
      toast.error("Lỗi kết nối máy chủ khi lưu ảnh.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (item: GalleryPhoto) => {
    if (!window.confirm(`Bạn chắc chắn muốn xóa mục ảnh "${item.title}"?`)) return;

    try {
      const res = await fetch(`${API_BASE}/admin/gallery/${item.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token || ""}` },
      });
      const json = await res.json();
      if (res.ok && json.success) {
        toast.success("Đã xóa mục ảnh khỏi cơ sở dữ liệu.");
        void fetchItems();
      } else {
        toast.error(json.message || "Không thể xóa mục ảnh.");
      }
    } catch {
      toast.error("Lỗi kết nối khi xóa ảnh.");
    }
  };

  const getPlacementLabel = (val: string) =>
    PLACEMENT_OPTIONS.find((p) => p.value === val)?.label || val;

  const getCategoryLabel = (val: string) =>
    CATEGORY_OPTIONS.find((c) => c.value === val)?.label || val;

  return (
    <AdminLayout>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#24231F]">
            Thư viện Ảnh Di sản
          </h1>
          <p className="text-xs sm:text-sm text-[#77716A] mt-1">
            Quản lý tập trung toàn bộ ảnh trưng bày trên Trang chủ &amp; Phân hệ Số hóa Di sản (Database-driven).
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#8F4E00] hover:bg-[#7A4200] text-white text-xs font-bold shadow-xs transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm ảnh mới</span>
        </button>
      </div>
      {/* Stats & Missing Image Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded-2xl bg-white border border-[#DEDAD2] shadow-2xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#77716A]">
            Tổng số mục ảnh
          </span>
          <div className="font-serif text-2xl font-bold text-[#24231F] mt-1">
            {items.length}
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-[#DEDAD2] shadow-2xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
            Đã có ảnh thật
          </span>
          <div className="font-serif text-2xl font-bold text-emerald-700 mt-1">
            {items.length - missingImageCount}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMissingImageOnly((prev) => !prev)}
          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            missingImageOnly
              ? "bg-amber-50 border-amber-500 ring-2 ring-amber-200"
              : "bg-white border-[#DEDAD2] hover:border-amber-400"
          }`}
        >
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Đang trống ảnh (null) — Bấm để lọc</span>
          </span>
          <div className="font-serif text-2xl font-bold text-amber-800 mt-1">
            {missingImageCount}
          </div>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="p-4 rounded-2xl bg-white border border-[#DEDAD2] mb-6 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo tiêu đề, địa điểm, tác giả..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#FAF9F6] border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={placementFilter}
            onChange={(e) => setPlacementFilter(e.target.value)}
            className="text-xs px-3 py-2 rounded-xl bg-[#FAF9F6] border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
          >
            <option value="all">Tất cả vị trí hiển thị</option>
            {PLACEMENT_OPTIONS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="text-xs px-3 py-2 rounded-xl bg-[#FAF9F6] border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
          >
            <option value="all">Tất cả chủ đề</option>
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Gallery Grid */}
      {isLoading ? (
        <div className="py-16 flex flex-col items-center justify-center gap-3 text-stone-500">
          <Loader2 className="w-6 h-6 animate-spin text-[#8F4E00]" />
          <span className="text-xs">Đang tải dữ liệu thư viện ảnh...</span>
        </div>
      ) : displayedItems.length === 0 ? (
        <div className="py-16 text-center rounded-2xl bg-white border border-dashed border-[#DEDAD2]">
          <Camera className="w-10 h-10 text-stone-300 mx-auto mb-3" />
          <p className="font-serif text-base font-semibold text-[#24231F]">
            Chưa có mục ảnh nào phù hợp
          </p>
          <p className="text-xs text-stone-500 mt-1">
            Nhấn &ldquo;Thêm ảnh mới&rdquo; để khởi tạo dữ liệu trong PostgreSQL.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {displayedItems.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-[#DEDAD2] overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col"
            >
              <div className="relative h-48 bg-[#F4F2ED]">
                <SafeImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-bold">
                    {getPlacementLabel(item.placement || "culture_gallery").split(" (")[0]}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white/90 text-[#8F4E00] text-[10px] font-bold">
                    {getCategoryLabel(item.category)}
                  </span>
                </div>
                <div className="absolute top-2.5 right-2.5">
                  {item.isActive ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold">
                      <CheckCircle2 className="w-3 h-3" /> Hiển thị
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stone-600 text-white text-[10px] font-bold">
                      <EyeOff className="w-3 h-3" /> Đang ẩn
                    </span>
                  )}
                </div>
                {!item.imageUrl && (
                  <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1 rounded-lg bg-amber-100/95 border border-amber-300 text-amber-900 text-[10px] font-semibold">
                    Đường dẫn ảnh đang là null — bấm Sửa để gắn ảnh thật
                  </div>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-serif text-sm font-bold text-[#24231F] line-clamp-1">
                    {item.title}
                  </h3>
                  {item.location && (
                    <p className="text-[11px] text-[#8F4E00] font-medium mt-0.5">
                      {item.location} {item.year ? `• ${item.year}` : ""}
                    </p>
                  )}
                  <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                    {item.description || item.subtitle || "Chưa có mô tả chi tiết."}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#DEDAD2]/70 flex items-center justify-between text-[11px]">
                  <span className="text-stone-400 font-mono">
                    Hàng {item.rowGroup ?? 1} • Thứ tự #{item.displayOrder ?? 0}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FAF4EF] text-[#8F4E00] hover:bg-[#8F4E00] hover:text-white font-semibold transition-colors cursor-pointer"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>Sửa</span>
                    </button>
                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        title="Xóa ảnh"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-[#DEDAD2] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 z-10 px-6 py-4 bg-[#FAF9F6] border-b border-[#DEDAD2] flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold text-[#24231F]">
                {editingItem ? "Cập nhật Ảnh Di sản" : "Thêm Ảnh Di sản Mới"}
              </h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-stone-200 text-stone-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Image Picker Preview */}
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#DEDAD2] space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#24231F]">
                    Hình ảnh thực tế (cho phép để trống / null)
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsMediaPickerOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8F4E00] text-white text-xs font-semibold hover:bg-[#7A4200] cursor-pointer"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Chọn từ Thư viện Media</span>
                    </button>
                    {formData.imageUrl && (
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, imageUrl: null }))}
                        className="px-2.5 py-1.5 rounded-lg border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50 cursor-pointer"
                      >
                        Xóa ảnh (null)
                      </button>
                    )}
                  </div>
                </div>

                <div className="h-44 rounded-xl overflow-hidden border border-[#DEDAD2] bg-white">
                  <SafeImage
                    src={formData.imageUrl}
                    alt={formData.title || "Xem trước ảnh"}
                    className="w-full h-full object-cover"
                  />
                </div>

                <input
                  type="text"
                  value={formData.imageUrl || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      imageUrl: e.target.value.trim() ? e.target.value : null,
                    }))
                  }
                  placeholder="/images/dana-life/... hoặc URL ảnh (để trống = null)"
                  className="w-full px-3 py-2 text-xs rounded-lg bg-white border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-[#24231F] block mb-1">
                    Tiêu đề ảnh *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#24231F] block mb-1">
                    Vị trí hiển thị
                  </label>
                  <select
                    value={formData.placement}
                    onChange={(e) => setFormData({ ...formData, placement: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
                  >
                    {PLACEMENT_OPTIONS.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#24231F] block mb-1">
                    Chủ đề
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#24231F] block mb-1">
                    Phụ đề ngắn
                  </label>
                  <input
                    type="text"
                    value={formData.subtitle}
                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#24231F] block mb-1">
                    Nhãn nổi bật (Badge)
                  </label>
                  <input
                    type="text"
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    placeholder="VD: Di sản Quốc gia, UNESCO..."
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#24231F] block mb-1">
                    Địa điểm chụp
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#24231F] block mb-1">
                    Tác giả / Nguồn ảnh
                  </label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#24231F] block mb-1">
                    Năm ghi nhận
                  </label>
                  <input
                    type="text"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs font-bold text-[#24231F] block mb-1">
                      Nhóm hàng (1-2)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={4}
                      value={formData.rowGroup}
                      onChange={(e) =>
                        setFormData({ ...formData, rowGroup: Number(e.target.value) || 1 })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-[#24231F] block mb-1">
                      Thứ tự hiển thị
                    </label>
                    <input
                      type="number"
                      value={formData.displayOrder}
                      onChange={(e) =>
                        setFormData({ ...formData, displayOrder: Number(e.target.value) || 0 })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-[#24231F] block mb-1">
                    Mô tả nội dung
                  </label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-[#24231F] block mb-1">
                    Ghi chú giám tuyển (Curator Note)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.curatorNote}
                    onChange={(e) => setFormData({ ...formData, curatorNote: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-[#24231F] block mb-1">
                    Thẻ từ khóa (phân cách bởi dấu phẩy)
                  </label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    placeholder="Tháp Chăm, Panduranga, Bàu Trúc..."
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center gap-2 pt-1">
                  <input
                    id="gallery-active"
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="w-4 h-4 accent-[#8F4E00]"
                  />
                  <label htmlFor="gallery-active" className="text-xs font-semibold text-[#24231F]">
                    Hiển thị công khai trên website
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DEDAD2] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#DEDAD2] text-xs font-semibold text-stone-700 hover:bg-stone-100 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#8F4E00] hover:bg-[#7A4200] text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingItem ? "Lưu thay đổi" : "Tạo ảnh mới"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <MediaPickerModal
        isOpen={isMediaPickerOpen}
        onClose={() => setIsMediaPickerOpen(false)}
        onSelect={(url) => {
          setFormData((prev) => ({ ...prev, imageUrl: url }));
          setIsMediaPickerOpen(false);
        }}
        title="Chọn hình ảnh di sản từ Thư viện Media"
      />
    </AdminLayout>
  );
}
