import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { agents } from '@/data/agents'
import { SectionHeader } from '@/components/ui-custom/SectionHeader'
import { AnimatedCounter } from '@/components/ui-custom/AnimatedCounter'
import {
  Shield,
  Award,
  Lightbulb,
  Users,
  MapPin,
  Phone,
  ExternalLink,
  Globe,
  Star,
  ChevronRight,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Shefa Real Estate — a trusted premium property firm with 12+ years of experience in the UAE real estate market.',
  openGraph: {
    title: 'About Us | Shefa Real Estate',
    description:
      'Learn about Shefa Real Estate — a trusted premium property firm with 12+ years of experience in the UAE real estate market.',
  },
}

const coreValues = [
  {
    icon: Shield,
    title: 'Integrity',
    description:
      'We believe in complete transparency throughout every transaction. Our clients trust us because we always put honesty and ethical practices first.',
  },
  {
    icon: Award,
    title: 'Expertise',
    description:
      'With over a decade of market experience and deep local knowledge, our team delivers informed advice and strategic guidance for every property decision.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We leverage cutting-edge technology, virtual tours, and data-driven market analysis to give our clients a competitive advantage in the property market.',
  },
  {
    icon: Users,
    title: 'Client-First',
    description:
      'Your goals are our priority. We tailor every interaction to your unique needs, ensuring a personalized experience from first viewing to final handover.',
  },
]

const certifications = [
  'RERA Certified',
  'Dubai Land Department',
  'ISO 9001:2015',
  'Arabian Business Awards',
  'Forbes Middle East',
  'Gulf Real Estate Awards',
]

const stats = [
  { value: 500, suffix: '+', label: 'Properties Listed' },
  { value: 12, suffix: '+', label: 'Years of Experience' },
  { value: 1200, suffix: '+', label: 'Happy Clients' },
  { value: 2, prefix: 'AED ', suffix: 'B+', label: 'Total Deals Closed' },
]

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&auto=format&q=80"
          alt="Shefa Real Estate Office"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/80 via-brand-navy/60 to-brand-navy/80" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-4">
            About Shefa Real Estate
          </h1>
          <div className="flex items-center justify-center gap-2 text-white/60 text-sm">
            <Link href="/" className="hover:text-brand-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">About</span>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&q=80"
                alt="Shefa Real Estate founding"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="text-brand-gold uppercase tracking-[0.15em] text-xs font-sans font-semibold">
                Est. 2012
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-brand-navy mt-3 mb-6">
                Built on Trust.
                <br />
                Driven by Results.
              </h2>
              <div className="w-10 h-[3px] bg-brand-gold mb-6" />
              <div className="space-y-4 text-brand-slate leading-relaxed">
                <p>
                  Shefa Real Estate was founded in 2012 with a singular vision: to redefine the
                  property experience in the UAE. What began as a small boutique agency in the heart
                  of Dubai has grown into one of the region&apos;s most respected real estate firms,
                  serving a diverse clientele of homebuyers, investors, and corporate tenants.
                </p>
                <p>
                  Our founder, Ahmad Al-Rashid, recognized early on that the UAE&apos;s property
                  market demanded more than just transactions — it required genuine relationships,
                  deep market expertise, and an unwavering commitment to client success. This
                  philosophy has guided every decision we&apos;ve made and every property we&apos;ve
                  listed.
                </p>
                <p>
                  Today, with a portfolio spanning luxury villas, waterfront penthouses, commercial
                  spaces, and off-plan investments, Shefa Real Estate continues to set the standard
                  for excellence. Our team of multilingual specialists combines local insight with
                  global perspective to deliver results that consistently exceed expectations.
                </p>
              </div>
              <div className="mt-8 border-t border-brand-cream-200 pt-6">
                <p className="font-display text-lg text-brand-navy italic">Ahmad Al-Rashid</p>
                <p className="text-brand-slate text-sm">Founder &amp; Managing Director</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-brand-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center lg:border-r last:border-r-0 border-white/10"
              >
                <div className="font-display text-3xl md:text-4xl text-brand-gold mb-2">
                  <AnimatedCounter
                    end={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    duration={2.5}
                  />
                </div>
                <p className="text-white/60 text-xs uppercase tracking-[0.15em] font-sans">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What We Stand For"
            title="Our Core Values"
            subtitle="The principles that guide every interaction and transaction at Shefa Real Estate."
            align="center"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {coreValues.map((value) => {
              const Icon = value.icon
              return (
                <div
                  key={value.title}
                  className="bg-white rounded-xl p-7 shadow-card hover:shadow-card-lg transition-shadow duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-brand-gold/10 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-brand-gold" />
                  </div>
                  <h3 className="font-display text-xl text-brand-navy mb-3">{value.title}</h3>
                  <p className="text-brand-slate text-sm leading-relaxed">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Experts"
            title="Meet Our Expert Agents"
            subtitle="A dedicated team of multilingual property specialists ready to guide you."
            align="center"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {agents.map((agent) => (
              <div
                key={agent.id}
                className="bg-white rounded-xl border border-brand-cream-200 p-8 text-center hover:shadow-card-lg transition-shadow duration-300"
              >
                <div className="relative w-[120px] h-[120px] mx-auto mb-5 rounded-full overflow-hidden ring-4 ring-brand-gold/20">
                  <Image
                    src={agent.photo}
                    alt={agent.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-display text-xl text-brand-navy">{agent.name}</h3>
                <p className="text-brand-gold text-sm mt-1">{agent.title}</p>
                <div className="flex items-center justify-center gap-1 mt-3">
                  {agent.languages.map((lang) => (
                    <span
                      key={lang}
                      className="text-xs bg-brand-cream text-brand-navy px-2 py-0.5 rounded-full"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-1.5 mt-3">
                  {agent.specialties.slice(0, 2).map((spec) => (
                    <span
                      key={spec}
                      className="text-xs bg-brand-gold/10 text-brand-gold px-2 py-0.5 rounded-full"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-center gap-4 mt-4 text-sm text-brand-slate">
                  <span>{agent.listings} Listings</span>
                  <span className="text-brand-gold">
                    <Star className="w-3.5 h-3.5 inline fill-brand-gold" /> {agent.rating}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-3 mt-5">
                  {agent.linkedin && (
                    <a
                      href={agent.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-brand-cream flex items-center justify-center text-brand-slate hover:text-brand-gold hover:bg-brand-gold/10 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <a
                    href={`tel:${agent.phone}`}
                    className="w-9 h-9 rounded-full bg-brand-cream flex items-center justify-center text-brand-slate hover:text-brand-gold hover:bg-brand-gold/10 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
                <Link
                  href={`/listings?agent=${agent.id}`}
                  className="inline-block mt-5 text-sm text-brand-gold font-semibold hover:underline"
                >
                  View Listings &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-brand-slate text-sm uppercase tracking-[0.15em] mb-8">
            Trusted &amp; Certified
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-center gap-2 text-brand-navy/60"
              >
                <Globe className="w-5 h-5 text-brand-gold/60" />
                <span className="text-sm font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
