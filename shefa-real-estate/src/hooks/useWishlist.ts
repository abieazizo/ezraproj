'use client'

import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'shefa_wishlist'

function readWishlist(): string[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export function useWishlist() {
  const [wishlist, setWishlist] = useState<string[]>([])

  useEffect(() => {
    setWishlist(readWishlist())
  }, [])

  const toggle = useCallback((id: string) => {
    setWishlist(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }, [])

  const isWishlisted = useCallback((id: string) => wishlist.includes(id), [wishlist])

  return { wishlist, toggle, isWishlisted, count: wishlist.length }
}
