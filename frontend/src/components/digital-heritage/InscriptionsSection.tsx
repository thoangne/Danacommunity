import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { getDigitalInscriptions } from "../../services/heritageService";
import type { DigitalInscription } from "../../types/content";
import InscriptionCard from "./InscriptionCard";

export default function InscriptionsSection() {
  const [inscriptions, setInscriptions] = useState<DigitalInscription[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    getDigitalInscriptions()
      .then((data) => {
        if (isMounted) setInscriptions(data);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="w-full max-w-7xl mx-auto px-margin-mobile xl:px-margin py-space-xl animate-in fade-in duration-200">
      <div className="flex flex-col gap-space-lg">
        <div className="flex flex-col gap-space-xs max-w-2xl">
          <span className="font-label-sm text-xs uppercase tracking-widest text-primary font-bold">
            Kho Lưu Trữ Ký Tự Khảo Cổ
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-on-surface font-semibold">
            Bản Dập & Giải Mã Văn Bia Cổ Sa Thạch
          </h2>
          <p className="text-sm text-on-surface-variant">
            Số hóa ảnh độ phân giải cao và giải mã các dòng minh văn Sanskrit - Chăm cổ ngàn năm.
          </p>
        </div>

        {isLoading ? (
          <div className="py-12 flex items-center justify-center gap-2 text-on-surface-variant">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
            <span className="text-sm">Đang tải dữ liệu văn bia cổ...</span>
          </div>
        ) : inscriptions.length === 0 ? (
          <div className="py-14 text-center bg-surface-container-low/50 rounded-3xl border border-dashed border-outline-variant/60">
            <p className="font-serif text-lg text-on-surface">Chưa có dữ liệu văn bia cổ trong cơ sở dữ liệu</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {inscriptions.map((ins) => (
              <InscriptionCard key={ins.id} inscription={ins} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
