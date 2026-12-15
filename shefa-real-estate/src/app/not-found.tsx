import Link from 'next/link'
import { Search, Home, ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-cream px-4">
      <div className="text-center max-w-lg">
        {/* House illustration with 404 */}
        <svg
          className="w-48 h-48 mx-auto mb-8"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* House body */}
          <rect
            x="40"
            y="90"
            width="120"
            height="80"
            rx="4"
            fill="#F0EBE3"
            stroke="#0A1628"
            strokeWidth="3"
          />
          {/* Roof */}
          <path
            d="M30 95L100 40L170 95"
            stroke="#0A1628"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#F8F5F0"
          />
          {/* Chimney */}
          <rect x="130" y="52" width="16" height="30" rx="2" fill="#F0EBE3" stroke="#0A1628" strokeWidth="2" />
          {/* Door */}
          <rect
            x="82"
            y="130"
            width="36"
            height="40"
            rx="18"
            fill="#C9A84C"
            fillOpacity="0.3"
            stroke="#C9A84C"
            strokeWidth="2"
          />
          <circle cx="110" cy="152" r="3" fill="#C9A84C" />
          {/* Left window with 40 */}
          <rect
            x="52"
            y="105"
            width="24"
            height="24"
            rx="3"
            fill="white"
            stroke="#0A1628"
            strokeWidth="2"
          />
          <text
            x="64"
            y="121"
            textAnchor="middle"
            fontFamily="serif"
            fontSize="12"
            fontWeight="bold"
            fill="#C9A84C"
          >
            40
          </text>
          <line x1="64" y1="105" x2="64" y2="129" stroke="#0A1628" strokeWidth="1" opacity="0.3" />
          <line x1="52" y1="117" x2="76" y2="117" stroke="#0A1628" strokeWidth="1" opacity="0.3" />

          {/* Right window with 4 */}
          <rect
            x="124"
            y="105"
            width="24"
            height="24"
            rx="3"
            fill="white"
            stroke="#0A1628"
            strokeWidth="2"
          />
          <text
            x="136"
            y="121"
            textAnchor="middle"
            fontFamily="serif"
            fontSize="14"
            fontWeight="bold"
            fill="#C9A84C"
          >
            4
          </text>
          <line x1="136" y1="105" x2="136" y2="129" stroke="#0A1628" strokeWidth="1" opacity="0.3" />
          <line x1="124" y1="117" x2="148" y2="117" stroke="#0A1628" strokeWidth="1" opacity="0.3" />

          {/* Ground */}
          <line
            x1="20"
            y1="170"
            x2="180"
            y2="170"
            stroke="#0A1628"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Grass */}
          <path d="M30 170 Q35 160 40 170" stroke="#64748B" strokeWidth="1.5" fill="none" />
          <path d="M155 170 Q160 158 165 170" stroke="#64748B" strokeWidth="1.5" fill="none" />
          <path d="M170 170 Q173 163 176 170" stroke="#64748B" strokeWidth="1.5" fill="none" />
        </svg>

        <h1 className="font-display text-4xl text-brand-navy mb-3">Page Not Found</h1>
        <p className="text-brand-slate text-lg mb-8">
          This property doesn&apos;t exist&hellip; yet.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/listings"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-gold text-brand-navy rounded-lg font-semibold hover:bg-brand-gold-400 transition-colors"
          >
            <Search className="w-4 h-4" />
            Browse All Listings
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-brand-navy text-brand-navy rounded-lg font-semibold hover:bg-brand-navy hover:text-white transition-colors"
          >
            <Home className="w-4 h-4" />
            Go to Homepage
          </Link>
        </div>
      </div>
    </div>
  )
}
