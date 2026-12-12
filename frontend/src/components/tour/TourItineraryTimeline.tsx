export interface ItineraryItem {
  stage?: string;
  time: string;
  title: string;
  desc: string;
}

interface TourItineraryTimelineProps {
  items?: ItineraryItem[];
}

export default function TourItineraryTimeline({
  items = [],
}: TourItineraryTimelineProps) {
  if (items.length === 0) {
    return (
      <p className="text-xs text-on-surface-variant italic">
        Lịch trình chi tiết đang được cập nhật từ cơ sở dữ liệu.
      </p>
    );
  }

  return (
    <div className="space-y-2.5 text-xs">
      {items.map((step, idx) => (
        <div
          key={`${step.time}-${idx}`}
          className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-start gap-3"
        >
          <span className="px-2 py-1 rounded bg-primary text-white font-mono font-bold text-[11px] shrink-0">
            {step.time || `0${idx + 1}`}
          </span>
          <div>
            <span className="font-bold text-on-surface block">
              {step.title}
            </span>
            <span className="text-[11px] text-on-surface-variant">
              {step.desc}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
