import Image from 'next/image'
import Link from 'next/link'
import { Clock, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { BlogPost } from '@/types'

interface BlogCardProps {
  post: BlogPost
  className?: string
}

export function BlogCard({ post, className }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className={cn('group block', className)}>
      <article className="overflow-hidden rounded-xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-lg">
        <div className="relative h-[200px] overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <span className="absolute left-3 top-3 rounded-full bg-brand-gold px-3 py-1 text-xs font-semibold text-brand-navy">
            {post.category}
          </span>
        </div>

        <div className="p-5">
          <div className="mb-2 flex items-center gap-1.5 text-xs text-brand-slate">
            <Clock className="h-3 w-3" />
            <span>{post.readTime} min read</span>
          </div>

          <h3 className="mb-2 line-clamp-2 font-display text-lg font-bold leading-snug text-brand-navy">
            {post.title}
          </h3>

          <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-brand-slate">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="relative h-8 w-8 overflow-hidden rounded-full">
                <Image src={post.author.photo} alt={post.author.name} fill className="object-cover" sizes="32px" />
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-navy">{post.author.name}</p>
                <p className="text-[10px] text-brand-slate">
                  {new Date(post.publishedAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
              </div>
            </div>

            <span className="flex items-center gap-1 text-xs font-semibold text-brand-gold transition-colors group-hover:text-brand-gold-400">
              Read More
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
