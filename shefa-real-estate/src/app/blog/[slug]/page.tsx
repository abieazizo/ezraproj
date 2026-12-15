import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { blogPosts } from '@/data/blog'
import { properties } from '@/data/listings'
import { PropertyCard } from '@/components/ui-custom/PropertyCard'
import { BlogCard } from '@/components/ui-custom/BlogCard'
import {
  ChevronRight,
  Clock,
  Calendar,
  Tag,
  Share2,
  Link2,
  ArrowLeft,
} from 'lucide-react'
import { BlogArticleClient } from './BlogArticleClient'

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) return { title: 'Article Not Found' }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | Shefa Real Estate Blog`,
      description: post.excerpt,
      images: [{ url: post.coverImage }],
    },
  }
}

export default function BlogArticlePage({
  params,
}: {
  params: { slug: string }
}) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  const relatedPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 2)
  const latestListings = properties.filter((l: { featured: boolean }) => l.featured).slice(0, 3)

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-end">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/40 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <Link href="/" className="hover:text-brand-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/blog" className="hover:text-brand-gold transition-colors">
              Blog
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white truncate">{post.title}</span>
          </div>
          <span className="inline-block px-3 py-1 bg-brand-gold text-brand-navy text-xs font-semibold rounded-full mb-4">
            {post.category}
          </span>
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl text-white max-w-3xl">
            {post.title}
          </h1>
          <div className="flex items-center gap-6 mt-5 text-white/60 text-sm">
            <div className="flex items-center gap-2">
              <div className="relative w-8 h-8 rounded-full overflow-hidden">
                <Image
                  src={post.author.photo}
                  alt={post.author.name}
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-white">{post.author.name}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {new Date(post.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {post.readTime} min read
            </div>
          </div>
        </div>
      </section>

      {/* Article + Sidebar */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-7 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-5">
              <article
                className="prose prose-lg prose-slate max-w-none
                  prose-headings:font-display prose-headings:text-brand-navy
                  prose-a:text-brand-gold prose-a:no-underline hover:prose-a:underline
                  prose-strong:text-brand-navy
                  prose-img:rounded-xl"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Tags */}
              <div className="flex items-center gap-2 flex-wrap mt-12 pt-8 border-t border-brand-cream-200">
                <Tag className="w-4 h-4 text-brand-slate" />
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-brand-cream text-brand-navy text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Share */}
              <BlogArticleClient title={post.title} />

              {/* Author Bio */}
              <div className="mt-10 p-6 bg-brand-cream rounded-xl flex flex-col sm:flex-row gap-5">
                <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0">
                  <Image
                    src={post.author.photo}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-brand-navy">{post.author.name}</p>
                  <p className="text-brand-gold text-sm">{post.author.title}</p>
                  <p className="text-brand-slate text-sm mt-2">
                    Expert contributor to the Shefa Real Estate blog, providing insights on the UAE
                    property market, investment strategies, and lifestyle guides for property buyers
                    and sellers.
                  </p>
                </div>
              </div>

              {/* Related Articles */}
              {relatedPosts.length > 0 && (
                <div className="mt-12">
                  <h3 className="font-display text-2xl text-brand-navy mb-6">Related Articles</h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {relatedPosts.map((p) => (
                      <BlogCard key={p.id} post={p} />
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="mt-12 p-8 bg-brand-navy rounded-xl text-center">
                <h3 className="font-display text-2xl text-white mb-3">Looking for Properties?</h3>
                <p className="text-white/60 mb-6">
                  Browse our curated collection of premium properties across the UAE.
                </p>
                <Link
                  href="/listings"
                  className="inline-flex items-center px-6 py-3 bg-brand-gold text-brand-navy rounded-lg font-semibold hover:bg-brand-gold-400 transition-colors"
                >
                  Browse Listings &rarr;
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-2">
              <div className="sticky top-24 space-y-8">
                {/* Author Card */}
                <div className="bg-brand-cream rounded-xl p-6 text-center">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden mx-auto mb-3">
                    <Image
                      src={post.author.photo}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="font-semibold text-brand-navy">{post.author.name}</p>
                  <p className="text-brand-gold text-xs">{post.author.title}</p>
                  <Link
                    href="/blog"
                    className="inline-block mt-3 text-sm text-brand-gold hover:underline"
                  >
                    All Articles &rarr;
                  </Link>
                </div>

                {/* Latest Listings */}
                <div>
                  <h4 className="font-display text-lg text-brand-navy mb-4">Latest Listings</h4>
                  <div className="space-y-3">
                    {latestListings.map((listing: { id: string }) => (
                      <PropertyCard key={listing.id} property={listing as any} variant="compact" />
                    ))}
                  </div>
                </div>

                {/* Back to Blog */}
                <Link
                  href="/blog"
                  className="flex items-center gap-2 text-brand-gold text-sm font-semibold hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Blog
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}
