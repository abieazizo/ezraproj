'use client'

import { useState } from 'react'
import Link from 'next/link'
import { blogPosts } from '@/data/blog'
import { BlogCard } from '@/components/ui-custom/BlogCard'
import { ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/animations'

const categories = ['All', 'Market Trends', 'Buying Guide', 'Investment', 'Legal & Finance']

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory)

  return (
    <main>
      {/* Hero */}
      <section className="bg-brand-navy py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl text-white mb-4">
            Real Estate Insights
            <br />
            <span className="text-brand-gold">&amp; Market Updates</span>
          </h1>
          <p className="text-white/60 max-w-lg mx-auto">
            Expert analysis, buying guides, and investment tips from the Shefa team.
          </p>
          <div className="flex items-center justify-center gap-2 text-white/60 text-sm mt-6">
            <Link href="/" className="hover:text-brand-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Blog</span>
          </div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-brand-gold text-brand-navy'
                    : 'bg-white text-brand-slate hover:bg-brand-cream-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Blog Grid */}
          {filtered.length > 0 ? (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              key={activeCategory}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filtered.map((post, i) => (
                <motion.div key={post.id} variants={fadeInUp} custom={i}>
                  <BlogCard post={post} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-16">
              <p className="text-brand-slate text-lg">No articles in this category yet.</p>
              <button
                onClick={() => setActiveCategory('All')}
                className="mt-4 px-6 py-2 bg-brand-gold text-brand-navy rounded-lg font-semibold hover:bg-brand-gold-400 transition-colors"
              >
                View All Articles
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
