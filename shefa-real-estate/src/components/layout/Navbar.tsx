'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu,
  Heart,
  ChevronDown,
  X,
  Star,
  Flame,
  Map,
  BarChart3,
  Building,
  TreePine,
  Castle,
  Landmark,
  Phone,
  MessageCircle,
  Building2,
  Home,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useScrolled } from '@/hooks/useScrolled'
import { useWishlist } from '@/hooks/useWishlist'
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet'

const navLinks = [
  { label: 'Buy', href: '/buy' },
  { label: 'Rent', href: '/rent' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

const propertyTypes = [
  { label: 'Apartments', href: '/listings?type=apartment', icon: Building },
  { label: 'Villas', href: '/listings?type=villa', icon: Home },
  { label: 'Penthouses', href: '/listings?type=penthouse', icon: Landmark },
  { label: 'Townhouses', href: '/listings?type=townhouse', icon: Castle },
  { label: 'Off-Plan', href: '/listings?badge=new', icon: Building2 },
  { label: 'Land', href: '/listings?type=land', icon: TreePine },
]

const quickActions = [
  { label: 'Featured Listings', href: '/listings?featured=true', icon: Star },
  { label: 'Hot Deals', href: '/listings?badge=hot-deal', icon: Flame },
  { label: 'Map Search', href: '/listings?view=map', icon: Map },
  { label: 'Market Report', href: '/blog', icon: BarChart3 },
]

function Logo({ scrolled }: { scrolled: boolean }) {
  return (
    <Link href="/" className="flex flex-col items-start">
      <span
        className={cn(
          'font-display text-2xl font-bold leading-none tracking-tight transition-colors duration-300',
          scrolled ? 'text-brand-navy' : 'text-white'
        )}
      >
        SHEFA
      </span>
      <span className="my-0.5 block h-[2px] w-10 bg-brand-gold" />
      <span
        className={cn(
          'font-sans text-[10px] font-medium uppercase tracking-[0.35em] transition-colors duration-300',
          scrolled ? 'text-brand-navy/70' : 'text-white/70'
        )}
      >
        Real Estate
      </span>
    </Link>
  )
}

export function Navbar() {
  const scrolled = useScrolled()
  const pathname = usePathname()
  const { count } = useWishlist()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobilePropertyOpen, setMobilePropertyOpen] = useState(false)

  const isHeroPage = pathname === '/' || pathname === '/buy' || pathname === '/rent'
  const showTransparent = isHeroPage && !scrolled

  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-50 transition-all duration-300',
        showTransparent
          ? 'bg-transparent'
          : 'bg-white shadow-[0_2px_24px_rgba(10,22,40,0.10)]'
      )}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <Logo scrolled={!showTransparent} />

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {/* Properties dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              className={cn(
                'flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300',
                showTransparent
                  ? 'text-white/80 hover:text-white'
                  : 'text-brand-navy/80 hover:text-brand-navy'
              )}
            >
              Properties
              <ChevronDown
                className={cn(
                  'h-4 w-4 transition-transform duration-200',
                  dropdownOpen && 'rotate-180'
                )}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 top-full -translate-x-1/2 pt-2"
                >
                  <div className="grid w-[520px] grid-cols-2 gap-6 rounded-xl bg-white p-6 shadow-[0_20px_60px_rgba(10,22,40,0.15)]">
                    <div>
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-slate">
                        By Type
                      </p>
                      <div className="space-y-1">
                        {propertyTypes.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-brand-navy transition-colors hover:bg-brand-cream hover:text-brand-gold"
                          >
                            <item.icon className="h-4 w-4 text-brand-gold" />
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-slate">
                        Quick Actions
                      </p>
                      <div className="space-y-1">
                        {quickActions.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-brand-navy transition-colors hover:bg-brand-cream hover:text-brand-gold"
                          >
                            <item.icon className="h-4 w-4 text-brand-gold" />
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300',
                pathname === link.href
                  ? showTransparent
                    ? 'text-brand-gold'
                    : 'text-brand-gold'
                  : showTransparent
                    ? 'text-white/80 hover:text-white'
                    : 'text-brand-navy/80 hover:text-brand-navy'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Wishlist */}
          <Link
            href="/wishlist"
            className={cn(
              'relative flex h-10 w-10 items-center justify-center rounded-full transition-colors',
              showTransparent
                ? 'text-white/80 hover:bg-white/10 hover:text-white'
                : 'text-brand-navy/70 hover:bg-brand-cream hover:text-brand-navy'
            )}
          >
            <Heart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gold text-[10px] font-bold text-brand-navy">
                {count}
              </span>
            )}
          </Link>

          {/* CTA button - Desktop */}
          <Link
            href="/sell"
            className={cn(
              'hidden h-10 items-center rounded-lg px-5 text-sm font-semibold transition-all duration-300 lg:flex',
              showTransparent
                ? 'border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-navy'
                : 'bg-brand-gold text-brand-navy hover:bg-brand-gold-400'
            )}
          >
            List Your Property
          </Link>

          {/* Mobile hamburger */}
          <Sheet>
            <SheetTrigger asChild>
              <button
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-lg lg:hidden',
                  showTransparent ? 'text-white' : 'text-brand-navy'
                )}
              >
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] overflow-y-auto bg-white p-0">
              <SheetHeader className="border-b border-brand-cream-200 p-6">
                <SheetTitle className="text-left">
                  <Logo scrolled={true} />
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-col p-4">
                {/* Properties accordion */}
                <div>
                  <button
                    onClick={() => setMobilePropertyOpen(!mobilePropertyOpen)}
                    className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-brand-navy hover:bg-brand-cream"
                  >
                    Properties
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform',
                        mobilePropertyOpen && 'rotate-180'
                      )}
                    />
                  </button>
                  <AnimatePresence>
                    {mobilePropertyOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-0.5 pb-2 pl-4">
                          <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand-slate">
                            By Type
                          </p>
                          {propertyTypes.map((item) => (
                            <SheetClose key={item.label} asChild>
                              <Link
                                href={item.href}
                                className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-brand-navy/80 hover:bg-brand-cream hover:text-brand-gold"
                              >
                                <item.icon className="h-4 w-4 text-brand-gold" />
                                {item.label}
                              </Link>
                            </SheetClose>
                          ))}
                          <p className="px-4 pb-1 pt-3 text-xs font-semibold uppercase tracking-wider text-brand-slate">
                            Quick Actions
                          </p>
                          {quickActions.map((item) => (
                            <SheetClose key={item.label} asChild>
                              <Link
                                href={item.href}
                                className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-brand-navy/80 hover:bg-brand-cream hover:text-brand-gold"
                              >
                                <item.icon className="h-4 w-4 text-brand-gold" />
                                {item.label}
                              </Link>
                            </SheetClose>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Other links */}
                {navLinks.map((link) => (
                  <SheetClose key={link.href} asChild>
                    <Link
                      href={link.href}
                      className={cn(
                        'rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-brand-cream',
                        pathname === link.href ? 'text-brand-gold' : 'text-brand-navy'
                      )}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}

                {/* Mobile CTA */}
                <div className="mt-4 border-t border-brand-cream-200 pt-4">
                  <SheetClose asChild>
                    <Link
                      href="/sell"
                      className="flex h-12 items-center justify-center rounded-lg bg-brand-gold text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-gold-400"
                    >
                      List Your Property
                    </Link>
                  </SheetClose>
                </div>

                {/* Mobile contact */}
                <div className="mt-4 space-y-3 border-t border-brand-cream-200 pt-4">
                  <a
                    href="tel:+97141234567"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-brand-navy/70"
                  >
                    <Phone className="h-4 w-4 text-brand-gold" />
                    +971 4 123 4567
                  </a>
                  <a
                    href="https://wa.me/971501234567?text=Hello%2C%20I%20am%20interested%20in%20your%20properties"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#25D366] text-sm font-semibold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
