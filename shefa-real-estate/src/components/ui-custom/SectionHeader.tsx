import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
  action?: { label: string; href: string }
}

export function SectionHeader({ eyebrow, title, subtitle, align = 'left', action }: SectionHeaderProps) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  }

  return (
    <div className={cn('mb-10', alignClasses[align])}>
      <div className={cn('flex items-end justify-between', align === 'center' && 'flex-col items-center')}>
        <div>
          {eyebrow && (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-brand-gold">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display text-3xl font-bold text-brand-navy md:text-4xl lg:text-[42px] lg:leading-tight">
            {title}
          </h2>
          <div
            className={cn(
              'mt-4 h-[3px] w-10 rounded-full bg-brand-gold',
              align === 'center' && 'mx-auto',
              align === 'right' && 'ml-auto'
            )}
          />
          {subtitle && (
            <p className={cn('mt-4 max-w-[580px] text-base leading-relaxed text-brand-slate md:text-lg', align === 'center' && 'mx-auto')}>
              {subtitle}
            </p>
          )}
        </div>
        {action && align !== 'center' && (
          <Link
            href={action.href}
            className="group mt-4 hidden items-center gap-1.5 text-sm font-semibold text-brand-gold transition-colors hover:text-brand-gold-400 md:flex"
          >
            {action.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </div>
      {action && align === 'center' && (
        <Link
          href={action.href}
          className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-gold transition-colors hover:text-brand-gold-400"
        >
          {action.label}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  )
}
