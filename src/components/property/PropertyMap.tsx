"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const goldIcon = new L.DivIcon({
  html: `<div style="
    width: 32px; height: 32px;
    background: #C9A84C;
    border: 3px solid #fff;
    border-radius: 50% 50% 50% 0;
    transform: rotate(-45deg);
    box-shadow: 0 2px 8px rgba(10,22,40,0.3);
  "><div style="
    width: 10px; height: 10px;
    background: #fff;
    border-radius: 50%;
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
  "></div></div>`,
  className: "",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

interface PropertyMapProps {
  lat: number;
  lng: number;
  zoom?: number;
  title: string;
  address: string;
}

export default function PropertyMap({ lat, lng, zoom = 15, title, address }: PropertyMapProps) {
  useEffect(() => {
    window.dispatchEvent(new Event("resize"));
  }, []);

  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 h-[400px]">
      <MapContainer
        center={[lat, lng]}
        zoom={zoom}
        scrollWheelZoom={false}
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lng]} icon={goldIcon}>
          <Popup>
            <div className="text-center">
              <p className="font-semibold text-sm">{title}</p>
              <p className="text-xs text-gray-500">{address}</p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
