import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import { ExternalLink, MapPin } from "lucide-react";

import type { Waypoint } from "../types/heritage";

const DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

const PANDURANGA_CENTER: [number, number] = [11.5648, 108.9386];

function MapFlyTo({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, 13, { duration: 1.5 });
  }, [center, map]);
  return null;
}

interface HeritageMapProps {
  waypoints?: Waypoint[];
  activeStation: number;
  onSelectStation: (id: number) => void;
}

export default function HeritageMap({
  waypoints = [],
  activeStation,
  onSelectStation,
}: HeritageMapProps) {
  const validWaypoints = waypoints.filter(
    (w): w is Waypoint & { coords: [number, number] } =>
      Array.isArray(w.coords) &&
      w.coords.length === 2 &&
      Number.isFinite(w.coords[0]) &&
      Number.isFinite(w.coords[1])
  );
  const currentStation =
    validWaypoints.find((s) => s.id === activeStation) || validWaypoints[0];
  const centerPosition: [number, number] = currentStation
    ? [currentStation.coords[0], currentStation.coords[1]]
    : PANDURANGA_CENTER;

  return (
    <div className="relative w-full h-[450px] lg:h-[580px] rounded-xl overflow-hidden shadow-xl z-10">
      <MapContainer
        center={centerPosition}
        zoom={12}
        scrollWheelZoom={false}
        className="w-full h-full z-10"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapFlyTo center={centerPosition} />

        {validWaypoints.map((station) => (
          <Marker
            key={station.id}
            position={[station.coords[0], station.coords[1]]}
            eventHandlers={{
              click: () => onSelectStation(station.id),
            }}
          >
            <Popup>
              <div className="p-1.5 min-w-[210px] space-y-1.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] uppercase font-bold text-primary px-1.5 py-0.5 rounded bg-primary/10">
                    {station.badge || `Trạm 0${station.id}`} • {station.district}
                  </span>
                  {station.id === 8 && (
                    <span className="text-[9px] uppercase font-bold text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded">
                      Nhà cổ Baoh Dana
                    </span>
                  )}
                </div>
                <h5 className="font-bold text-sm text-stone-900 leading-snug">{station.title}</h5>
                <p className="text-xs text-stone-600 leading-relaxed">{station.rules}</p>
                <div className="flex items-center gap-1 text-[11px] font-mono text-stone-500 pt-1 border-t border-stone-200/80">
                  <MapPin className="w-3 h-3 text-stone-400 shrink-0" />
                  <span>{station.coords[0].toFixed(6)}, {station.coords[1].toFixed(6)}</span>
                </div>
                {station.googleMapsUrl && (
                  <a
                    href={station.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#000000" }}
                    className="inline-flex items-center justify-center gap-1.5 w-full py-1.5 px-3 rounded-lg bg-stone-100 hover:bg-stone-200 !text-black text-[11px] font-bold border border-stone-300 shadow-2xs transition-colors no-underline"
                  >
                    <span style={{ color: "#000000" }} className="!text-black font-bold">Mở Google Maps chỉ đường</span>
                    <ExternalLink className="w-3 h-3 !text-black shrink-0" style={{ color: "#000000" }} />
                  </a>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
