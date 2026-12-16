"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const GOLD_PIN_SVG = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36" width="24" height="36"><path d="M12 0C5.372 0 0 5.372 0 12c0 9 12 24 12 24s12-15 12-24C24 5.372 18.628 0 12 0z" fill="#C9A84C"/><circle cx="12" cy="11" r="4.5" fill="#ffffff"/></svg>`);

const goldIcon = new L.Icon({
  iconUrl: `data:image/svg+xml,${GOLD_PIN_SVG}`,
  iconSize: [30, 45],
  iconAnchor: [15, 45],
  popupAnchor: [0, -42],
});

interface LeafletMapProps {
  lat: number;
  lng: number;
  zoom?: number;
  title?: string;
  popupContent?: string;
  className?: string;
}

export default function LeafletMap({
  lat,
  lng,
  zoom = 15,
  title,
  popupContent,
  className,
}: LeafletMapProps) {
  useEffect(() => {
    // Fix Leaflet's default icon path issues in bundlers
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: `data:image/svg+xml,${GOLD_PIN_SVG}`,
      iconUrl: `data:image/svg+xml,${GOLD_PIN_SVG}`,
      shadowUrl: "",
    });
  }, []);

  return (
    <div className={className}>
      <MapContainer
        center={[lat, lng]}
        zoom={zoom}
        scrollWheelZoom={false}
        className="h-full w-full rounded-xl z-0"
        style={{ minHeight: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lng]} icon={goldIcon}>
          {(title || popupContent) && (
            <Popup>
              {title && (
                <strong className="block text-brand-navy text-sm">
                  {title}
                </strong>
              )}
              {popupContent && (
                <span className="text-brand-slate text-xs">{popupContent}</span>
              )}
            </Popup>
          )}
        </Marker>
      </MapContainer>
    </div>
  );
}
