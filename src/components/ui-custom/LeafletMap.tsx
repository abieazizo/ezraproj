"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface LeafletMapProps {
  lat: number;
  lng: number;
  zoom?: number;
  markerLabel?: string;
  className?: string;
}

const goldIcon = L.divIcon({
  className: "",
  html: `<div style="width:32px;height:32px;display:flex;align-items:center;justify-content:center;">
    <svg width="28" height="36" viewBox="0 0 28 36" fill="none">
      <path d="M14 0C6.268 0 0 6.268 0 14c0 10.5 14 22 14 22s14-11.5 14-22C28 6.268 21.732 0 14 0z" fill="#C9A84C"/>
      <circle cx="14" cy="14" r="6" fill="white"/>
    </svg>
  </div>`,
  iconSize: [32, 36],
  iconAnchor: [16, 36],
  popupAnchor: [0, -36],
});

export default function LeafletMap({
  lat,
  lng,
  zoom = 15,
  markerLabel,
  className = "",
}: LeafletMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const map = L.map(mapRef.current, {
      scrollWheelZoom: false,
    }).setView([lat, lng], zoom);

    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
      maxZoom: 19,
    }).addTo(map);

    const marker = L.marker([lat, lng], { icon: goldIcon }).addTo(map);
    if (markerLabel) {
      marker.bindPopup(
        `<div style="font-family:Inter,sans-serif;padding:4px 2px;min-width:140px;text-align:center;">
          <strong style="color:#0A1628;font-size:13px;">${markerLabel}</strong>
        </div>`
      );
    }

    mapInstance.current = map;

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, [lat, lng, zoom, markerLabel]);

  return <div ref={mapRef} className={`w-full ${className}`} />;
}
