'use client'

import Link from 'next/link'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><circle cx="12" cy="12" r="5" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}
function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" />
    </svg>
  )
}
function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" />
    </svg>
  )
}
function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  )
}

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Team', href: '/about#team' },
  { label: 'Careers', href: '/contact' },
  { label: 'Blog', href: '/blog' },
  { label: 'Market Reports', href: '/blog' },
  { label: 'Area Guides', href: '/listings' },
  { label: 'Contact', href: '/contact' },
]

const propertyLinks = [
  { label: 'Apartments for Sale', href: '/listings?deal=sale&type=apartment' },
  { label: 'Villas for Sale', href: '/listings?deal=sale&type=villa' },
  { label: 'Penthouses', href: '/listings?type=penthouse' },
  { label: 'Townhouses', href: '/listings?type=townhouse' },
  { label: 'Commercial', href: '/listings?type=office' },
  { label: 'Land Plots', href: '/listings?type=land' },
  { label: 'Featured Listings', href: '/listings?featured=true' },
  { label: 'New Listings', href: '/listings?sortBy=newest' },
]

const socialLinks = [
  { icon: InstagramIcon, href: '#', label: 'Instagram' },
  { icon: FacebookIcon, href: '#', label: 'Facebook' },
  { icon: LinkedinIcon, href: '#', label: 'LinkedIn' },
  { icon: YoutubeIcon, href: '#', label: 'YouTube' },
  { icon: TwitterIcon, href: '#', label: 'Twitter' },
]

export function Footer() {
  return (
    <footer className="bg-brand-navy">
      {/* Newsletter Strip */}
      <div className="bg-brand-navy-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-10 md:flex-row md:justify-between lg:px-8">
          <div className="text-center md:text-left">
            <h3 className="font-display text-xl font-bold text-white">
              Stay Ahead of the Market
            </h3>
            <p className="mt-1 text-sm text-white/60">
              Get exclusive listings and market insights delivered weekly
            </p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-md gap-2"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="h-12 flex-1 rounded-lg border border-white/10 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
            />
            <button
              type="submit"
              className="h-12 whitespace-nowrap rounded-lg bg-brand-gold px-6 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-gold-400"
            >
              Subscribe
            </button>
          </form>
          <p className="text-xs text-white/40 md:hidden">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Logo & About */}
          <div>
            <Link href="/" className="inline-block">
              <span className="font-display text-2xl font-bold text-white">
                SHEFA
              </span>
              <span className="my-0.5 block h-[2px] w-10 bg-brand-gold" />
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.35em] text-white/70">
                Real Estate
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/50">
              A premium real estate agency dedicated to connecting discerning
              clients with exceptional properties across the UAE. Trust,
              expertise, and results define everything we do.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-white/50 transition-colors hover:bg-white/5 hover:text-brand-gold"
                >
                  <social.icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Properties */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Properties
            </h4>
            <ul className="space-y-2.5">
              {propertyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-white/50">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
                <span>
                  Office 1205, The Prism Tower,
                  <br />
                  Business Bay, Dubai, UAE
                </span>
              </li>
              <li>
                <a
                  href="tel:+97141234567"
                  className="flex items-center gap-3 text-sm text-white/50 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-gold" />
                  +971 4 123 4567
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@shefa.ae"
                  className="flex items-center gap-3 text-sm text-white/50 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-gold" />
                  info@shefa.ae
                </a>
              </li>
              <li className="flex gap-3 text-sm text-white/50">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
                <span>
                  Mon–Fri: 9AM–7PM
                  <br />
                  Sat: 10AM–5PM
                </span>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Business+Bay+Dubai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex text-sm text-brand-gold transition-colors hover:text-brand-gold-400"
                >
                  Get Directions →
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-brand-gold/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 py-6 text-xs text-white/40 sm:flex-row sm:justify-between lg:px-8">
          <p>&copy; 2025 Shefa Real Estate. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <span className="text-white/20">·</span>
            <Link href="#" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
            <span className="text-white/20">·</span>
            <Link href="#" className="transition-colors hover:text-white">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
