"use client";

import Link from "next/link";
import { MapPin, ExternalLink } from "lucide-react";

const OFFICE_LAT = 25.1865;
const OFFICE_LNG = 55.2621;
const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${OFFICE_LAT},${OFFICE_LNG}`;

export default function ContactMap() {
  return (
    <div className="relative h-[280px] rounded-xl overflow-hidden bg-brand-navy-800 group">
      {/* Styled map background */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 600 280"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(201,168,76,0.08)"
              strokeWidth="0.5"
            />
          </pattern>
          <radialGradient id="glow" cx="50%" cy="50%" r="40%">
            <stop offset="0%" stopColor="rgba(201,168,76,0.15)" />
            <stop offset="100%" stopColor="rgba(201,168,76,0)" />
          </radialGradient>
        </defs>
        <rect width="600" height="280" fill="#0F2040" />
        <rect width="600" height="280" fill="url(#grid)" />
        <ellipse cx="300" cy="140" rx="200" ry="120" fill="url(#glow)" />

        {/* Road lines */}
        <line x1="0" y1="140" x2="600" y2="140" stroke="rgba(201,168,76,0.12)" strokeWidth="2" />
        <line x1="300" y1="0" x2="300" y2="280" stroke="rgba(201,168,76,0.12)" strokeWidth="2" />
        <line x1="0" y1="90" x2="600" y2="90" stroke="rgba(201,168,76,0.06)" strokeWidth="1" />
        <line x1="0" y1="190" x2="600" y2="190" stroke="rgba(201,168,76,0.06)" strokeWidth="1" />
        <line x1="150" y1="0" x2="150" y2="280" stroke="rgba(201,168,76,0.06)" strokeWidth="1" />
        <line x1="450" y1="0" x2="450" y2="280" stroke="rgba(201,168,76,0.06)" strokeWidth="1" />

        {/* Diagonal roads */}
        <line x1="100" y1="0" x2="400" y2="280" stroke="rgba(201,168,76,0.05)" strokeWidth="1" />
        <line x1="500" y1="0" x2="200" y2="280" stroke="rgba(201,168,76,0.05)" strokeWidth="1" />

        {/* Building blocks */}
        <rect x="160" y="100" width="60" height="30" rx="2" fill="rgba(201,168,76,0.06)" />
        <rect x="380" y="100" width="50" height="25" rx="2" fill="rgba(201,168,76,0.06)" />
        <rect x="160" y="155" width="45" height="25" rx="2" fill="rgba(201,168,76,0.06)" />
        <rect x="395" y="155" width="55" height="20" rx="2" fill="rgba(201,168,76,0.06)" />
        <rect x="230" y="60" width="40" height="20" rx="2" fill="rgba(201,168,76,0.05)" />
        <rect x="330" y="200" width="50" height="22" rx="2" fill="rgba(201,168,76,0.05)" />
      </svg>

      {/* Animated pin */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full z-10">
        <div className="relative">
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-2 bg-black/20 rounded-full blur-sm" />
          <div className="animate-float">
            <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center shadow-gold">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-brand-gold mx-auto -mt-0.5" />
          </div>
        </div>
      </div>

      {/* Location label */}
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-brand-navy via-brand-navy/80 to-transparent pt-12 pb-4 px-4 text-center">
        <p className="text-white font-semibold text-sm">
          Bay Square, Business Bay
        </p>
        <p className="text-white/60 text-xs mt-0.5">Dubai, UAE</p>
      </div>

      {/* Hover overlay with link */}
      <Link
        href={GOOGLE_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 z-20 flex items-center justify-center bg-brand-navy/0 group-hover:bg-brand-navy/40 transition-colors duration-300"
      >
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center gap-2 px-5 py-2.5 bg-brand-gold text-white rounded-lg text-sm font-semibold shadow-gold">
          <ExternalLink className="w-4 h-4" />
          Open in Google Maps
        </span>
      </Link>
    </div>
  );
}
