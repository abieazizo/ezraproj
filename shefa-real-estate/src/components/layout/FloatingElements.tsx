'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp, MessageCircle } from 'lucide-react'

export function FloatingElements() {
  const [showTop, setShowTop] = useState(false)
  const [tooltipVisible, setTooltipVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
      {/* Back-to-top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={scrollToTop}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-navy text-white shadow-lg transition-colors hover:bg-brand-navy-700"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* WhatsApp */}
      <div className="relative">
        <AnimatePresence>
          {tooltipVisible && (
            <motion.span
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.15 }}
              className="absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-brand-navy px-3 py-1.5 text-xs font-medium text-white shadow-lg"
            >
              Chat on WhatsApp
            </motion.span>
          )}
        </AnimatePresence>
        <a
          href="https://wa.me/971501234567?text=Hello%2C%20I%20am%20interested%20in%20your%20properties"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setTooltipVisible(true)}
          onMouseLeave={() => setTooltipVisible(false)}
          className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="absolute inset-0 rounded-full border-2 border-brand-gold opacity-0 transition-opacity group-hover:animate-pulse_gold group-hover:opacity-100" />
        </a>
      </div>
    </div>
  )
}
