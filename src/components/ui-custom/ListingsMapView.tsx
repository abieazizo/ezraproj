"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Property } from "@/types";
import PropertyCard from "./PropertyCard";
import { formatPrice } from "@/lib/utils";

interface ListingsMapViewProps {
  properties: Property[];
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

const activeIcon = L.divIcon({
  className: "",
  html: `<div style="width:36px;height:40px;display:flex;align-items:center;justify-content:center;">
    <svg width="32" height="40" viewBox="0 0 28 36" fill="none">
      <path d="M14 0C6.268 0 0 6.268 0 14c0 10.5 14 22 14 22s14-11.5 14-22C28 6.268 21.732 0 14 0z" fill="#0A1628"/>
      <circle cx="14" cy="14" r="6" fill="#C9A84C"/>
    </svg>
  </div>`,
  iconSize: [36, 40],
  iconAnchor: [18, 40],
  popupAnchor: [0, -40],
});

export default function ListingsMapView({ properties }: ListingsMapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const map = L.map(mapRef.current).setView([25.2048, 55.2708], 12);

    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
      maxZoom: 19,
    }).addTo(map);

    mapInstance.current = map;

    const markers = markersRef.current;
    return () => {
      map.remove();
      mapInstance.current = null;
      markers.clear();
    };
  }, []);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current.clear();

    properties.forEach((p) => {
      const marker = L.marker([p.location.lat, p.location.lng], { icon: goldIcon }).addTo(map);
      marker.bindPopup(
        `<div style="font-family:Inter,sans-serif;min-width:160px;text-align:center;padding:4px;">
          <strong style="color:#0A1628;font-size:13px;">${p.title}</strong><br/>
          <span style="color:#C9A84C;font-weight:600;font-size:14px;">${formatPrice(p.price, p.currency, p.priceUnit)}</span>
        </div>`
      );
      marker.on("click", () => {
        setSelectedId(p.id);
      });
      markersRef.current.set(p.id, marker);
    });

    if (properties.length > 0) {
      const group = L.featureGroup(Array.from(markersRef.current.values()));
      map.fitBounds(group.getBounds().pad(0.1));
    }
  }, [properties]);

  useEffect(() => {
    markersRef.current.forEach((marker, id) => {
      marker.setIcon(id === selectedId ? activeIcon : goldIcon);
    });

    if (selectedId) {
      const marker = markersRef.current.get(selectedId);
      if (marker && mapInstance.current) {
        mapInstance.current.panTo(marker.getLatLng(), { animate: true });
      }
      const el = document.getElementById(`map-card-${selectedId}`);
      if (el && listRef.current) {
        listRef.current.scrollTo({ top: el.offsetTop - listRef.current.offsetTop - 8, behavior: "smooth" });
      }
    }
  }, [selectedId]);

  return (
    <div className="flex flex-col lg:flex-row gap-0 h-[calc(100vh-280px)] min-h-[500px] rounded-xl overflow-hidden border border-gray-200">
      <div
        ref={listRef}
        className="lg:w-[40%] overflow-y-auto bg-white p-4 space-y-4 order-2 lg:order-1 max-h-[300px] lg:max-h-none"
      >
        {properties.map((p) => (
          <div
            key={p.id}
            id={`map-card-${p.id}`}
            className={`cursor-pointer rounded-xl transition-all duration-200 ${
              selectedId === p.id ? "ring-2 ring-brand-gold" : ""
            }`}
            onClick={() => setSelectedId(p.id)}
          >
            <PropertyCard property={p} variant="compact" />
          </div>
        ))}
        {properties.length === 0 && (
          <p className="text-center text-brand-slate py-8 text-sm">
            No properties to show on the map.
          </p>
        )}
      </div>
      <div ref={mapRef} className="lg:w-[60%] h-[300px] lg:h-full order-1 lg:order-2" />
    </div>
  );
}
