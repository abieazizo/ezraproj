import Link from 'next/link'

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-gold-shimmer bg-[length:200%_100%] animate-shimmer py-16">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 10px,
            rgba(10,22,40,0.1) 10px,
            rgba(10,22,40,0.1) 20px
          )`,
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <h2 className="font-display text-[32px] font-bold text-brand-navy md:text-[40px]">
            Ready to Make Your Move?
          </h2>
          <p className="mt-2 text-base text-brand-navy/70">
            Whether you&apos;re buying, selling, or investing — our experts are here to
            guide you every step of the way.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/listings"
            className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-brand-navy px-8 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-navy-800"
          >
            Browse All Properties
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] items-center justify-center rounded-lg border-2 border-brand-navy px-8 font-semibold text-brand-navy transition-all hover:bg-brand-navy hover:text-white"
          >
            Talk to an Agent
          </Link>
        </div>
      </div>
    </section>
  )
}
