'use client'

import { AnimatedCounter } from '@/components/ui-custom/AnimatedCounter'

const stats = [
  { end: 500, suffix: '+', label: 'Properties Listed' },
  { end: 12, suffix: '+', label: 'Years of Experience' },
  { end: 1200, suffix: '+', label: 'Happy Clients' },
  { end: 2, prefix: 'AED ', suffix: 'B+', label: 'Total Deals Closed' },
]

export default function StatsBar() {
  return (
    <section className="bg-brand-navy py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={
                'flex flex-col items-center text-center' +
                (i < stats.length - 1
                  ? ' md:border-r md:border-white/10'
                  : '')
              }
            >
              <div className="font-display text-[42px] font-bold text-brand-gold">
                <AnimatedCounter
                  end={stat.end}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  duration={2.5}
                />
              </div>
              <p className="mt-2 font-sans text-[13px] uppercase tracking-[0.15em] text-white/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
