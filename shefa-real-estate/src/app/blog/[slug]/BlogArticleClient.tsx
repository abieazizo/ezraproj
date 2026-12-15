'use client'

import { useState } from 'react'
import { Share2, ExternalLink, Link2, Check } from 'lucide-react'

export function BlogArticleClient({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''

  return (
    <div className="flex items-center gap-4 mt-6">
      <span className="text-brand-slate text-sm flex items-center gap-2">
        <Share2 className="w-4 h-4" />
        Share this article:
      </span>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-8 h-8 rounded-full bg-brand-cream flex items-center justify-center text-brand-slate hover:text-brand-gold hover:bg-brand-gold/10 transition-colors"
      >
        <ExternalLink className="w-4 h-4" />
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-8 h-8 rounded-full bg-brand-cream flex items-center justify-center text-brand-slate hover:text-brand-gold hover:bg-brand-gold/10 transition-colors"
      >
        <Link2 className="w-4 h-4" />
      </a>
      <button
        onClick={handleCopyLink}
        className="w-8 h-8 rounded-full bg-brand-cream flex items-center justify-center text-brand-slate hover:text-brand-gold hover:bg-brand-gold/10 transition-colors"
      >
        {copied ? <Check className="w-4 h-4 text-green-500" /> : <Link2 className="w-4 h-4" />}
      </button>
    </div>
  )
}
