import { SectionHeader } from '@/components/ui-custom/SectionHeader'
import { BlogCard } from '@/components/ui-custom/BlogCard'
import { blogPosts } from '@/data/blog'

export default function LatestInsights() {
  return (
    <section className="bg-brand-cream py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="Latest Insights"
          title="Real Estate News & Guides"
          align="center"
          action={{ label: 'View All Articles →', href: '/blog' }}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  )
}
