import { useState, useEffect, useCallback } from "react";
import {
  Landmark,
  Box,
  ScrollText,
  Plus,
  Search,
  Edit,
  Trash2,
  Loader2,
  X,
  Image as ImageIcon,
  CheckCircle2,
  EyeOff,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "../../context/AuthContext";
import AdminLayout from "../../components/admin/AdminLayout";
import MediaPickerModal from "../../components/admin/MediaPickerModal";
import SafeImage from "../../components/ui/SafeImage";
import type {
  DigitalSite,
  Model3DItem,
  DigitalInscription,
} from "../../types/content";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

type ActiveTab = "sites" | "models" | "inscriptions";

export default function AdminDigitalHeritagePage() {
  const { token, user } = useAuth();
  const canDelete =
    user?.role === "admin" ||
    user?.role === "super_admin" ||
    user?.email === "admin@champaweb.vn" ||
    user?.email === "admin@danacommunity.vn";

  const [activeTab, setActiveTab] = useState<ActiveTab>("sites");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const [sites, setSites] = useState<DigitalSite[]>([]);
  const [models, setModels] = useState<Model3DItem[]>([]);
  const [inscriptions, setInscriptions] = useState<DigitalInscription[]>([]);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);

  // Forms per tab
  const [siteForm, setSiteForm] = useState({
    name: "",
    ancientName: "",
    century: "",
    district: "",
    lat: "11.6033",
    lng: "108.9482",
    preservationStatus: "Đang bảo tồn tốt",
    scanResolution: "LiDAR 3D",
    model3DUrl: "",
    image: null as string | null,
    description: "",
    artifactsCount: 0,
    displayOrder: 0,
    isActive: true,
  });

  const [modelForm, setModelForm] = useState({
    title: "",
    category: "monument",
    material: "",
    period: "",
    origin: "",
    polygonCount: "",
    previewImage: null as string | null,
    modelUrl: "",
    description: "",
    highlights: "",
    displayOrder: 0,
    isActive: true,
  });

  const [inscriptionForm, setInscriptionForm] = useState({
    code: "",
    title: "",
    language: "Chăm Cổ",
    material: "",
    foundLocation: "",
    preservationPlace: "",
    transliterationSnippet: "",
    vietnameseMeaning: "",
    image: null as string | null,
    displayOrder: 0,
    isActive: true,
  });

  const fetchTabData = useCallback(async () => {
    setIsLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token || ""}` };
      const qs = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : "";

      if (activeTab === "sites") {
        const res = await fetch(`${API_BASE}/admin/digital-heritage/sites${qs}`, { headers });
        const json = await res.json();
        setSites(json.success && Array.isArray(json.data) ? json.data : []);
      } else if (activeTab === "models") {
        const res = await fetch(`${API_BASE}/admin/digital-heritage/models`, { headers });
        const json = await res.json();
        setModels(json.success && Array.isArray(json.data) ? json.data : []);
      } else {
        const res = await fetch(`${API_BASE}/admin/digital-heritage/inscriptions${qs}`, {
          headers,
        });
        const json = await res.json();
        setInscriptions(json.success && Array.isArray(json.data) ? json.data : []);
      }
    } catch {
      toast.error("Không thể tải dữ liệu Số hóa Di sản.");
    } finally {
      setIsLoading(false);
    }
  }, [activeTab, search, token]);

  useEffect(() => {
    void fetchTabData();
  }, [fetchTabData]);

  const openCreateModal = () => {
    setEditingId(null);
    if (activeTab === "sites") {
      setSiteForm({
        name: "",
        ancientName: "",
        century: "Thế kỷ XIII",
        district: "Ninh Phước, Ninh Thuận",
        lat: "11.6033",
        lng: "108.9482",
        preservationStatus: "Đang bảo tồn tốt",
        scanResolution: "LiDAR 3D",
        model3DUrl: "",
        image: null,
        description: "",
        artifactsCount: 0,
        displayOrder: sites.length + 1,
        isActive: true,
      });
    } else if (activeTab === "models") {
      setModelForm({
        title: "",
        category: "monument",
        material: "Sa thạch / Gạch nung",
        period: "Thế kỷ XIII",
        origin: "Panduranga",
        polygonCount: "",
        previewImage: null,
        modelUrl: "",
        description: "",
        highlights: "",
        displayOrder: models.length + 1,
        isActive: true,
      });
    } else {
      setInscriptionForm({
        code: "",
        title: "",
        language: "Chăm Cổ",
        material: "Đá sa thạch",
        foundLocation: "",
        preservationPlace: "",
        transliterationSnippet: "",
        vietnameseMeaning: "",
        image: null,
        displayOrder: inscriptions.length + 1,
        isActive: true,
      });
    }
    setIsModalOpen(true);
  };

  const openEditSite = (item: DigitalSite) => {
    setEditingId(item.id);
    setSiteForm({
      name: item.name,
      ancientName: item.ancientName || "",
      century: item.century || "",
      district: item.district || "",
      lat: String(item.coords?.[0] ?? 11.6033),
      lng: String(item.coords?.[1] ?? 108.9482),
      preservationStatus: item.preservationStatus || "Đang bảo tồn tốt",
      scanResolution: item.scanResolution || "",
      model3DUrl: item.model3DUrl || "",
      image: item.image ?? null,
      description: item.description || "",
      artifactsCount: item.artifactsCount || 0,
      displayOrder: item.displayOrder || 0,
      isActive: item.isActive !== false,
    });
    setIsModalOpen(true);
  };

  const openEditModel = (item: Model3DItem) => {
    setEditingId(item.id);
    setModelForm({
      title: item.title,
      category: item.category || "monument",
      material: item.material || "",
      period: item.period || "",
      origin: item.origin || "",
      polygonCount: item.polygonCount || "",
      previewImage: item.previewImage ?? null,
      modelUrl: item.modelUrl || "",
      description: item.description || "",
      highlights: Array.isArray(item.highlights) ? item.highlights.join("\n") : "",
      displayOrder: item.displayOrder || 0,
      isActive: item.isActive !== false,
    });
    setIsModalOpen(true);
  };

  const openEditInscription = (item: DigitalInscription) => {
    setEditingId(item.id);
    setInscriptionForm({
      code: item.code,
      title: item.title,
      language: item.language || "Chăm Cổ",
      material: item.material || "",
      foundLocation: item.foundLocation || "",
      preservationPlace: item.preservationPlace || "",
      transliterationSnippet: item.transliterationSnippet || "",
      vietnameseMeaning: item.vietnameseMeaning || "",
      image: item.image ?? null,
      displayOrder: item.displayOrder || 0,
      isActive: item.isActive !== false,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const endpoint =
        activeTab === "sites"
          ? "sites"
          : activeTab === "models"
            ? "models"
            : "inscriptions";
      const url = editingId
        ? `${API_BASE}/admin/digital-heritage/${endpoint}/${editingId}`
        : `${API_BASE}/admin/digital-heritage/${endpoint}`;
      const method = editingId ? "PUT" : "POST";

      let payload: Record<string, unknown> = {};
      if (activeTab === "sites") {
        payload = {
          name: siteForm.name,
          ancientName: siteForm.ancientName,
          century: siteForm.century,
          district: siteForm.district,
          coords: [Number(siteForm.lat) || 11.6033, Number(siteForm.lng) || 108.9482],
          preservationStatus: siteForm.preservationStatus,
          scanResolution: siteForm.scanResolution,
          model3DUrl: siteForm.model3DUrl || null,
          image: siteForm.image && siteForm.image.trim() ? siteForm.image.trim() : null,
          description: siteForm.description,
          artifactsCount: Number(siteForm.artifactsCount) || 0,
          displayOrder: Number(siteForm.displayOrder) || 0,
          isActive: siteForm.isActive,
        };
      } else if (activeTab === "models") {
        payload = {
          title: modelForm.title,
          category: modelForm.category,
          material: modelForm.material,
          period: modelForm.period,
          origin: modelForm.origin,
          polygonCount: modelForm.polygonCount,
          previewImage:
            modelForm.previewImage && modelForm.previewImage.trim()
              ? modelForm.previewImage.trim()
              : null,
          modelUrl: modelForm.modelUrl || null,
          description: modelForm.description,
          highlights: modelForm.highlights
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
          displayOrder: Number(modelForm.displayOrder) || 0,
          isActive: modelForm.isActive,
        };
      } else {
        payload = {
          code: inscriptionForm.code,
          title: inscriptionForm.title,
          language: inscriptionForm.language,
          material: inscriptionForm.material,
          foundLocation: inscriptionForm.foundLocation,
          preservationPlace: inscriptionForm.preservationPlace,
          transliterationSnippet: inscriptionForm.transliterationSnippet,
          vietnameseMeaning: inscriptionForm.vietnameseMeaning,
          image:
            inscriptionForm.image && inscriptionForm.image.trim()
              ? inscriptionForm.image.trim()
              : null,
          displayOrder: Number(inscriptionForm.displayOrder) || 0,
          isActive: inscriptionForm.isActive,
        };
      }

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
        toast.success(editingId ? "Đã cập nhật thành công." : "Đã thêm dữ liệu mới thành công.");
        setIsModalOpen(false);
        void fetchTabData();
      } else {
        toast.error(json.message || "Không thể lưu dữ liệu.");
      }
    } catch {
      toast.error("Lỗi kết nối máy chủ.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Xác nhận xóa "${title}" khỏi cơ sở dữ liệu?`)) return;
    try {
      const endpoint =
        activeTab === "sites"
          ? "sites"
          : activeTab === "models"
            ? "models"
            : "inscriptions";
      const res = await fetch(`${API_BASE}/admin/digital-heritage/${endpoint}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token || ""}` },
      });
      const json = await res.json();
      if (res.ok && json.success) {
        toast.success("Đã xóa thành công.");
        void fetchTabData();
      } else {
        toast.error(json.message || "Không thể xóa mục này.");
      }
    } catch {
      toast.error("Lỗi kết nối khi xóa.");
    }
  };

  const filteredModels = search.trim()
    ? models.filter(
        (m) =>
          m.title.toLowerCase().includes(search.toLowerCase()) ||
          m.origin.toLowerCase().includes(search.toLowerCase())
      )
    : models;

  const currentImage =
    activeTab === "sites"
      ? siteForm.image
      : activeTab === "models"
        ? modelForm.previewImage
        : inscriptionForm.image;

  const setCurrentImage = (val: string | null) => {
    if (activeTab === "sites") setSiteForm((prev) => ({ ...prev, image: val }));
    else if (activeTab === "models") setModelForm((prev) => ({ ...prev, previewImage: val }));
    else setInscriptionForm((prev) => ({ ...prev, image: val }));
  };

  return (
    <AdminLayout>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#24231F]">
            Số hóa Di sản Champa
          </h1>
          <p className="text-xs sm:text-sm text-[#77716A] mt-1">
            Quản trị Điểm di sản số hóa, Mô hình 3D &amp; Tư liệu Văn bia cổ lưu trữ trong PostgreSQL.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#8F4E00] hover:bg-[#7A4200] text-white text-xs font-bold shadow-xs transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>
            {activeTab === "sites"
              ? "Thêm Điểm di sản"
              : activeTab === "models"
                ? "Thêm Mô hình 3D"
                : "Thêm Văn bia cổ"}
          </span>
        </button>
      </div>
      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <button
          type="button"
          onClick={() => setActiveTab("sites")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === "sites"
              ? "bg-[#8F4E00] text-white shadow-xs"
              : "bg-white border border-[#DEDAD2] text-[#4A4742] hover:bg-[#FAF4EF]"
          }`}
        >
          <Landmark className="w-4 h-4" />
          <span>Điểm Di sản ({sites.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("models")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === "models"
              ? "bg-[#8F4E00] text-white shadow-xs"
              : "bg-white border border-[#DEDAD2] text-[#4A4742] hover:bg-[#FAF4EF]"
          }`}
        >
          <Box className="w-4 h-4" />
          <span>Mô hình 3D ({models.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("inscriptions")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === "inscriptions"
              ? "bg-[#8F4E00] text-white shadow-xs"
              : "bg-white border border-[#DEDAD2] text-[#4A4742] hover:bg-[#FAF4EF]"
          }`}
        >
          <ScrollText className="w-4 h-4" />
          <span>Văn bia Cổ ({inscriptions.length})</span>
        </button>
      </div>

      {/* Search */}
      <div className="p-4 rounded-2xl bg-white border border-[#DEDAD2] mb-6">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm kiếm trong mục đang chọn..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#FAF9F6] border border-[#DEDAD2] focus:outline-none focus:border-[#8F4E00]"
          />
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="py-16 flex flex-col items-center justify-center gap-3 text-stone-500">
          <Loader2 className="w-6 h-6 animate-spin text-[#8F4E00]" />
          <span className="text-xs">Đang nạp dữ liệu từ cơ sở dữ liệu...</span>
        </div>
      ) : activeTab === "sites" ? (
        sites.length === 0 ? (
          <div className="py-14 text-center rounded-2xl bg-white border border-dashed border-[#DEDAD2] text-xs text-stone-500">
            Chưa có điểm di sản số hóa nào trong cơ sở dữ liệu.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {sites.map((site) => (
              <div
                key={site.id}
                className="rounded-2xl bg-white border border-[#DEDAD2] overflow-hidden shadow-2xs flex flex-col"
              >
                <div className="relative h-44 bg-[#F4F2ED]">
                  <SafeImage
                    src={site.image}
                    alt={site.name}
                    fallbackIcon="landmark"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-bold">
                    {site.century || "Champa"}
                  </span>
                  <span className="absolute top-2.5 right-2.5">
                    {site.isActive !== false ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3" /> Hiển thị
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stone-600 text-white text-[10px] font-bold">
                        <EyeOff className="w-3 h-3" /> Ẩn
                      </span>
                    )}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-sm font-bold text-[#24231F]">{site.name}</h3>
                    <p className="text-[11px] text-[#8F4E00] font-medium">
                      {site.ancientName} • {site.district}
                    </p>
                    <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                      {site.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#DEDAD2]/70 flex items-center justify-between text-[11px]">
                    <span className="text-stone-500">{site.preservationStatus}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditSite(site)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FAF4EF] text-[#8F4E00] hover:bg-[#8F4E00] hover:text-white font-semibold cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Sửa</span>
                      </button>
                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => handleDelete(site.id, site.name)}
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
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
        )
      ) : activeTab === "models" ? (
        filteredModels.length === 0 ? (
          <div className="py-14 text-center rounded-2xl bg-white border border-dashed border-[#DEDAD2] text-xs text-stone-500">
            Chưa có mô hình 3D nào trong cơ sở dữ liệu.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredModels.map((model) => (
              <div
                key={model.id}
                className="rounded-2xl bg-white border border-[#DEDAD2] overflow-hidden shadow-2xs flex flex-col"
              >
                <div className="relative h-44 bg-[#F4F2ED]">
                  <SafeImage
                    src={model.previewImage}
                    alt={model.title}
                    fallbackIcon="landmark"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-bold uppercase">
                    {model.category}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-sm font-bold text-[#24231F]">{model.title}</h3>
                    <p className="text-[11px] text-[#8F4E00] font-medium">
                      {model.material} • {model.period}
                    </p>
                    <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                      {model.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#DEDAD2]/70 flex items-center justify-between text-[11px]">
                    <span className="text-stone-500 font-mono">{model.polygonCount || "3D"}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModel(model)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FAF4EF] text-[#8F4E00] hover:bg-[#8F4E00] hover:text-white font-semibold cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Sửa</span>
                      </button>
                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => handleDelete(model.id, model.title)}
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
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
        )
      ) : inscriptions.length === 0 ? (
        <div className="py-14 text-center rounded-2xl bg-white border border-dashed border-[#DEDAD2] text-xs text-stone-500">
          Chưa có văn bia cổ nào trong cơ sở dữ liệu.
        </div>
      ) : (
        <div className="space-y-4">
          {inscriptions.map((ins) => (
            <div
              key={ins.id}
              className="p-4 rounded-2xl bg-white border border-[#DEDAD2] shadow-2xs flex flex-col md:flex-row gap-4 items-start"
            >
              <div className="w-full md:w-48 h-36 rounded-xl overflow-hidden bg-[#F4F2ED] shrink-0">
                <SafeImage
                  src={ins.image}
                  alt={ins.title}
                  fallbackIcon="landmark"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-[#8F4E00]/10 text-[#8F4E00] font-mono text-[11px] font-bold">
                    {ins.code}
                  </span>
                  <span className="text-[11px] text-stone-500">{ins.language}</span>
                  <span className="text-[11px] text-stone-500">• {ins.material}</span>
                </div>
                <h3 className="font-serif text-base font-bold text-[#24231F]">{ins.title}</h3>
                <p className="text-xs text-stone-600 italic line-clamp-2">
                  “{ins.transliterationSnippet}”
                </p>
                <p className="text-xs text-stone-500 line-clamp-2">{ins.vietnameseMeaning}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => openEditInscription(ins)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF4EF] text-[#8F4E00] hover:bg-[#8F4E00] hover:text-white text-xs font-semibold cursor-pointer"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Sửa</span>
                </button>
                {canDelete && (
                  <button
                    type="button"
                    onClick={() => handleDelete(ins.id, `${ins.code} - ${ins.title}`)}
                    className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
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
                {editingId ? "Cập nhật dữ liệu" : "Thêm mới"}{" "}
                {activeTab === "sites"
                  ? "Điểm Di sản"
                  : activeTab === "models"
                    ? "Mô hình 3D"
                    : "Văn bia Cổ"}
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
              {/* Shared Image Picker (nullable) */}
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#DEDAD2] space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#24231F]">
                    Hình ảnh đại diện (cho phép null)
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsMediaPickerOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8F4E00] text-white text-xs font-semibold hover:bg-[#7A4200] cursor-pointer"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Chọn Media</span>
                    </button>
                    {currentImage && (
                      <button
                        type="button"
                        onClick={() => setCurrentImage(null)}
                        className="px-2.5 py-1.5 rounded-lg border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50 cursor-pointer"
                      >
                        Xóa ảnh (null)
                      </button>
                    )}
                  </div>
                </div>
                <div className="h-36 rounded-xl overflow-hidden border border-[#DEDAD2] bg-white">
                  <SafeImage
                    src={currentImage}
                    alt="Xem trước"
                    fallbackIcon="landmark"
                    className="w-full h-full object-cover"
                  />
                </div>
                <input
                  type="text"
                  value={currentImage || ""}
                  onChange={(e) =>
                    setCurrentImage(e.target.value.trim() ? e.target.value : null)
                  }
                  placeholder="/images/... hoặc để trống (null)"
                  className="w-full px-3 py-2 text-xs rounded-lg bg-white border border-[#DEDAD2]"
                />
              </div>

              {activeTab === "sites" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold block mb-1">Tên điểm di sản *</label>
                    <input
                      type="text"
                      required
                      value={siteForm.name}
                      onChange={(e) => setSiteForm({ ...siteForm, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Tên cổ Champa</label>
                    <input
                      type="text"
                      value={siteForm.ancientName}
                      onChange={(e) => setSiteForm({ ...siteForm, ancientName: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Niên đại / Thế kỷ</label>
                    <input
                      type="text"
                      value={siteForm.century}
                      onChange={(e) => setSiteForm({ ...siteForm, century: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Địa phương</label>
                    <input
                      type="text"
                      value={siteForm.district}
                      onChange={(e) => setSiteForm({ ...siteForm, district: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Trạng thái bảo tồn</label>
                    <input
                      type="text"
                      value={siteForm.preservationStatus}
                      onChange={(e) =>
                        setSiteForm({ ...siteForm, preservationStatus: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Vĩ độ (Lat)</label>
                    <input
                      type="text"
                      value={siteForm.lat}
                      onChange={(e) => setSiteForm({ ...siteForm, lat: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Kinh độ (Lng)</label>
                    <input
                      type="text"
                      value={siteForm.lng}
                      onChange={(e) => setSiteForm({ ...siteForm, lng: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold block mb-1">Mô tả di sản</label>
                    <textarea
                      rows={3}
                      value={siteForm.description}
                      onChange={(e) => setSiteForm({ ...siteForm, description: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div className="sm:col-span-2 flex items-center gap-2">
                    <input
                      id="site-active"
                      type="checkbox"
                      checked={siteForm.isActive}
                      onChange={(e) => setSiteForm({ ...siteForm, isActive: e.target.checked })}
                      className="w-4 h-4 accent-[#8F4E00]"
                    />
                    <label htmlFor="site-active" className="text-xs font-semibold">
                      Hiển thị công khai
                    </label>
                  </div>
                </div>
              )}

              {activeTab === "models" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold block mb-1">Tên mô hình 3D *</label>
                    <input
                      type="text"
                      required
                      value={modelForm.title}
                      onChange={(e) => setModelForm({ ...modelForm, title: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Loại mô hình</label>
                    <select
                      value={modelForm.category}
                      onChange={(e) => setModelForm({ ...modelForm, category: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    >
                      <option value="monument">Đền Tháp (Monument)</option>
                      <option value="sculpture">Điêu khắc (Sculpture)</option>
                      <option value="artifact">Hiện vật (Artifact)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Chất liệu</label>
                    <input
                      type="text"
                      value={modelForm.material}
                      onChange={(e) => setModelForm({ ...modelForm, material: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Niên đại</label>
                    <input
                      type="text"
                      value={modelForm.period}
                      onChange={(e) => setModelForm({ ...modelForm, period: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Nguồn gốc</label>
                    <input
                      type="text"
                      value={modelForm.origin}
                      onChange={(e) => setModelForm({ ...modelForm, origin: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Độ phân giải / Polygon</label>
                    <input
                      type="text"
                      value={modelForm.polygonCount}
                      onChange={(e) => setModelForm({ ...modelForm, polygonCount: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">URL file 3D (.glb/.gltf)</label>
                    <input
                      type="text"
                      value={modelForm.modelUrl}
                      onChange={(e) => setModelForm({ ...modelForm, modelUrl: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold block mb-1">Mô tả chi tiết</label>
                    <textarea
                      rows={2}
                      value={modelForm.description}
                      onChange={(e) => setModelForm({ ...modelForm, description: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold block mb-1">
                      Điểm nổi bật (mỗi dòng 1 ý)
                    </label>
                    <textarea
                      rows={3}
                      value={modelForm.highlights}
                      onChange={(e) => setModelForm({ ...modelForm, highlights: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div className="sm:col-span-2 flex items-center gap-2">
                    <input
                      id="model-active"
                      type="checkbox"
                      checked={modelForm.isActive}
                      onChange={(e) => setModelForm({ ...modelForm, isActive: e.target.checked })}
                      className="w-4 h-4 accent-[#8F4E00]"
                    />
                    <label htmlFor="model-active" className="text-xs font-semibold">
                      Hiển thị công khai
                    </label>
                  </div>
                </div>
              )}

              {activeTab === "inscriptions" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold block mb-1">Mã bia ký (Code) *</label>
                    <input
                      type="text"
                      required
                      value={inscriptionForm.code}
                      onChange={(e) =>
                        setInscriptionForm({ ...inscriptionForm, code: e.target.value })
                      }
                      placeholder="VD: C.12, C.204..."
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Ngôn ngữ</label>
                    <input
                      type="text"
                      value={inscriptionForm.language}
                      onChange={(e) =>
                        setInscriptionForm({ ...inscriptionForm, language: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold block mb-1">Tên văn bia *</label>
                    <input
                      type="text"
                      required
                      value={inscriptionForm.title}
                      onChange={(e) =>
                        setInscriptionForm({ ...inscriptionForm, title: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Chất liệu</label>
                    <input
                      type="text"
                      value={inscriptionForm.material}
                      onChange={(e) =>
                        setInscriptionForm({ ...inscriptionForm, material: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold block mb-1">Nơi phát hiện</label>
                    <input
                      type="text"
                      value={inscriptionForm.foundLocation}
                      onChange={(e) =>
                        setInscriptionForm({ ...inscriptionForm, foundLocation: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold block mb-1">Nơi bảo tồn hiện nay</label>
                    <input
                      type="text"
                      value={inscriptionForm.preservationPlace}
                      onChange={(e) =>
                        setInscriptionForm({
                          ...inscriptionForm,
                          preservationPlace: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold block mb-1">Trích đoạn phiên âm cổ</label>
                    <textarea
                      rows={2}
                      value={inscriptionForm.transliterationSnippet}
                      onChange={(e) =>
                        setInscriptionForm({
                          ...inscriptionForm,
                          transliterationSnippet: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2] font-mono"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold block mb-1">Dịch nghĩa tiếng Việt</label>
                    <textarea
                      rows={3}
                      value={inscriptionForm.vietnameseMeaning}
                      onChange={(e) =>
                        setInscriptionForm({
                          ...inscriptionForm,
                          vietnameseMeaning: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-[#DEDAD2]"
                    />
                  </div>
                  <div className="sm:col-span-2 flex items-center gap-2">
                    <input
                      id="ins-active"
                      type="checkbox"
                      checked={inscriptionForm.isActive}
                      onChange={(e) =>
                        setInscriptionForm({ ...inscriptionForm, isActive: e.target.checked })
                      }
                      className="w-4 h-4 accent-[#8F4E00]"
                    />
                    <label htmlFor="ins-active" className="text-xs font-semibold">
                      Hiển thị công khai
                    </label>
                  </div>
                </div>
              )}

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
                  <span>{editingId ? "Lưu thay đổi" : "Tạo mới"}</span>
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
          setCurrentImage(url);
          setIsMediaPickerOpen(false);
        }}
        title="Chọn hình ảnh từ Thư viện Media"
      />
    </AdminLayout>
  );
}
