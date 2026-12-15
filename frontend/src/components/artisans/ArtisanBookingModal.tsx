import { useState, useEffect, useId, useRef } from "react";
import { X, Check } from "lucide-react";
import { toast } from "../ui/sonner";
import type { Artisan } from "../../types/heritage";
import type { BookingFormData } from "./types";

interface ArtisanBookingModalProps {
  artisan: Artisan;
  initialExperienceType?: string;
  onClose: () => void;
}

const DEFAULT_EXPERIENCES = [
  { value: "Tham quan & Trải nghiệm thực tế", label: "Tham quan & Trải nghiệm" },
  { value: "Học nghề chuyên sâu", label: "Học nghề cùng nghệ nhân" },
  { value: "Đặt chế tác tác phẩm riêng", label: "Trao đổi đặt chế tác riêng" },
];

export default function ArtisanBookingModal({
  artisan,
  initialExperienceType = "Tham quan & Trải nghiệm thực tế",
  onClose,
}: ArtisanBookingModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const onCloseRef = useRef(onClose);
  const titleId = useId();

  const [formData, setFormData] = useState<BookingFormData>({
    name: "",
    phone: "",
    visitDate: "",
    guestsCount: "2 người",
    experienceType: initialExperienceType,
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const handleClose = () => {
      // Ignore stale async `close` events queued during React StrictMode cleanup before remount reopened the dialog
      if (dialog.open) return;
      dialog.returnValue = "";
      onCloseRef.current();
    };
    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers without native <dialog closedby="any">
    let removeFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const handlePointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const handlePointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", handlePointerDown);
      dialog.addEventListener("pointerup", handlePointerUp);
      removeFallback = () => {
        dialog.removeEventListener("pointerdown", handlePointerDown);
        dialog.removeEventListener("pointerup", handlePointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      removeFallback?.();
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  const handleRequestClose = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    } else {
      onCloseRef.current();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      toast.error("Vui lòng điền họ tên và số điện thoại liên hệ!");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Đăng ký lịch hẹn thành công!", {
        description: `Đã kết nối lịch hẹn với ${artisan.name} tại ${artisan.village}. Đại diện văn hóa sẽ xác nhận qua số ${formData.phone}.`,
      });
      handleRequestClose();
    }, 500);
  };

  const isCustomExperience =
    Boolean(formData.experienceType) &&
    !DEFAULT_EXPERIENCES.some((exp) => exp.value === formData.experienceType);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      data-testid="artisan-booking-dialog"
      {...({ closedby: "any" } as Record<string, string>)}
      className="artisan-booking-dialog w-[calc(100%-1.5rem)] sm:w-full max-w-lg max-h-[90dvh] m-auto p-0 rounded-3xl bg-surface text-on-surface border border-outline-variant/40 shadow-2xl overflow-hidden"
    >
      <div className="overflow-y-auto p-6 relative">
        <form method="dialog">
          <button
            type="submit"
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface-container-highest text-on-surface hover:bg-primary hover:text-white transition-all flex items-center justify-center shadow-xs cursor-pointer"
            aria-label="Đóng cửa sổ"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        <span className="font-label-sm text-[11px] font-bold uppercase tracking-wider text-secondary block mb-1">
          Gặp Gỡ Nghệ Nhân Bản Địa
        </span>
        <h1 id={titleId} className="font-serif text-xl font-bold text-on-surface">
          Đặt Hẹn Ghé Thăm Xưởng
        </h1>
        <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
          Bạn đang lên lịch gặp gỡ{" "}
          <span className="font-bold text-on-surface">{artisan.name}</span> tại{" "}
          {artisan.village}.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label className="text-xs font-semibold text-on-surface block mb-1">
              Họ và tên của bạn <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              required
              autoFocus
              value={formData.name}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="Ví dụ: Trần Thị Mai"
              className="w-full px-3 py-2 text-xs rounded-xl bg-surface-container-lowest border border-outline-variant/40 focus:outline-none focus:border-primary text-on-surface"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-on-surface block mb-1">
                Số điện thoại liên hệ <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, phone: e.target.value }))
                }
                placeholder="09xx xxx xxx"
                className="w-full px-3 py-2 text-xs rounded-xl bg-surface-container-lowest border border-outline-variant/40 focus:outline-none focus:border-primary text-on-surface"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-on-surface block mb-1">
                Ngày dự kiến ghé thăm
              </label>
              <input
                type="date"
                value={formData.visitDate}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, visitDate: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs rounded-xl bg-surface-container-lowest border border-outline-variant/40 focus:outline-none focus:border-primary text-on-surface"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-on-surface block mb-1">
                Số lượng khách
              </label>
              <select
                value={formData.guestsCount}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    guestsCount: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 text-xs rounded-xl bg-surface-container-lowest border border-outline-variant/40 focus:outline-none focus:border-primary text-on-surface"
              >
                <option value="1 người">1 người (Cá nhân)</option>
                <option value="2 người">2 người (Cặp đôi/Bạn bè)</option>
                <option value="3 - 5 người">3 - 5 người (Gia đình)</option>
                <option value="Đoàn trên 6 người">Đoàn trên 6 người</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-on-surface block mb-1">
                Loại hình trải nghiệm
              </label>
              <select
                value={formData.experienceType}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    experienceType: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 text-xs rounded-xl bg-surface-container-lowest border border-outline-variant/40 focus:outline-none focus:border-primary text-on-surface"
              >
                {isCustomExperience && (
                  <option value={formData.experienceType}>
                    {formData.experienceType}
                  </option>
                )}
                {DEFAULT_EXPERIENCES.map((exp) => (
                  <option key={exp.value} value={exp.value}>
                    {exp.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-on-surface block mb-1">
              Yêu cầu đặc biệt
            </label>
            <textarea
              rows={2}
              value={formData.notes}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, notes: e.target.value }))
              }
              placeholder="Ví dụ: Cần người phiên dịch, kết hợp ăn trưa canh Um Bơk..."
              className="w-full px-3 py-2 text-xs rounded-xl bg-surface-container-lowest border border-outline-variant/40 focus:outline-none focus:border-primary text-on-surface resize-none"
            />
          </div>

          <div className="pt-2 flex items-center gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-2.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-xs disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? (
                <span>Đang xác nhận...</span>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Xác nhận đặt lịch hẹn</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleRequestClose}
              className="px-4 py-2.5 rounded-xl bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high transition-all cursor-pointer"
            >
              Hủy
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
