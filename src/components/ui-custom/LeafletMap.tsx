"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface LeafletMapProps {
  lat: number;
  lng: number;
  zoom?: number;
  className?: string;
  markerLabel?: string;
  markers?: Array<{
    lat: number;
    lng: number;
    label: string;
    id?: string;
  }>;
  onMarkerClick?: (id: string) => void;
}

export default function LeafletMap({
  lat,
  lng,
  zoom = 15,
  className,
  markerLabel,
  markers,
  onMarkerClick,
}: LeafletMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    let isMounted = true;

    const initMap = async () => {
      const L = (await import("leaflet")).default;
      // @ts-expect-error CSS import for leaflet styles
      await import("leaflet/dist/leaflet.css");

      if (!isMounted || !mapRef.current) return;

      const map = L.map(mapRef.current, {
        scrollWheelZoom: false,
      }).setView([lat, lng], zoom);

      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          maxZoom: 19,
        }
      ).addTo(map);

      const goldIcon = L.divIcon({
        className: "custom-marker",
        html: `<div style="
          width: 32px; height: 32px;
          background: #C9A84C;
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          display: flex; align-items: center; justify-content: center;
        ">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
      });

      if (markers && markers.length > 0) {
        markers.forEach((m) => {
          const marker = L.marker([m.lat, m.lng], { icon: goldIcon }).addTo(
            map
          );
          if (m.label) {
            marker.bindPopup(
              `<div style="font-family: Inter, sans-serif; font-size: 13px; font-weight: 600; color: #0A1628;">${m.label}</div>`
            );
          }
          if (m.id && onMarkerClick) {
            marker.on("click", () => onMarkerClick(m.id!));
          }
        });
      } else {
        const marker = L.marker([lat, lng], { icon: goldIcon }).addTo(map);
        if (markerLabel) {
          marker
            .bindPopup(
              `<div style="font-family: Inter, sans-serif; font-size: 13px; font-weight: 600; color: #0A1628;">${markerLabel}</div>`
            )
            .openPopup();
        }
      }

      mapInstanceRef.current = map;

      setTimeout(() => map.invalidateSize(), 100);
    };

    initMap();

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [lat, lng, zoom, markerLabel, markers, onMarkerClick]);

  return (
    <div
      ref={mapRef}
      className={cn("w-full h-[350px] rounded-xl z-0", className)}
    />
  );
}
