import Link from 'next/link'
import { CheckCircle2, Trophy, Briefcase, ShieldCheck } from 'lucide-react'

const features = [
  {
    icon: CheckCircle2,
    title: 'Verified Listings',
    description:
      'Every property is personally inspected and verified by our team before it reaches you, ensuring authenticity and quality.',
  },
  {
    icon: Trophy,
    title: 'Award-Winning',
    description:
      'RERA-certified with 12+ industry awards recognizing our commitment to excellence in real estate services.',
  },
  {
    icon: Briefcase,
    title: 'Expert Agents',
    description:
      'Our agents speak 6+ languages with an average of 10 years of experience in the UAE property market.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Transactions',
    description:
      'Full legal support from initial offer through to final handover, with every step protected and transparent.',
  },
]

export default function WhyChooseSection() {
  return (
    <section className="bg-brand-navy py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          <div className="lg:w-[40%]">
            <p className="font-sans text-[12px] uppercase tracking-[0.15em] text-brand-gold">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-display text-[36px] font-bold leading-tight text-white md:text-[44px]">
              Your Trusted Partner in Property
            </h2>
            <div className="mt-3 h-[3px] w-10 bg-brand-gold" />
            <p className="mt-6 text-base leading-relaxed text-white/70">
              With over a decade of experience in the UAE real estate market, Shefa
              Real Estate has built a reputation for integrity, expertise, and
              exceptional client service. We guide buyers, sellers, and investors
              through every step of their property journey with personalized
              attention and market-leading insights.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex min-h-[48px] items-center rounded-lg border border-brand-gold px-6 font-semibold text-brand-gold transition-all hover:bg-brand-gold hover:text-brand-navy"
            >
              Learn About Us →
            </Link>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="rounded-xl bg-brand-navy-800 p-7"
                >
                  <Icon className="h-7 w-7 text-brand-gold" />
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
