'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/ui-custom/SectionHeader'
import { testimonials } from '@/data/testimonials'
import {
  ChevronRight,
  ClipboardCheck,
  Camera,
  Users,
  HandshakeIcon,
  KeyRound,
  TrendingUp,
  DollarSign,
  Heart,
  Check,
  ChevronDown,
} from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/animations'

const valuationSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  propertyType: z.string().min(1, 'Property type is required'),
  address: z.string().min(5, 'Property address is required'),
  bedrooms: z.string().min(1, 'Number of bedrooms is required'),
  estimatedValue: z.string().optional(),
})

type ValuationForm = z.infer<typeof valuationSchema>

const steps = [
  {
    icon: ClipboardCheck,
    title: 'Free Valuation',
    description:
      'Our certified appraisers will assess your property using comparable market data, location analysis, and current demand trends to determine its true market value — completely free of charge.',
  },
  {
    icon: Camera,
    title: 'Strategic Marketing',
    description:
      'We deploy professional photography, 3D virtual tours, targeted social media campaigns, and premium listing placement on major portals to attract the most qualified buyers for your property.',
  },
  {
    icon: Users,
    title: 'Qualified Viewings',
    description:
      'Every potential buyer is pre-screened for financial readiness and genuine interest. We coordinate viewings at times that work for you, ensuring only serious prospects visit your home.',
  },
  {
    icon: HandshakeIcon,
    title: 'Expert Negotiation',
    description:
      'Our seasoned negotiators leverage deep market knowledge and buyer psychology to secure the best possible price, often achieving results above initial asking price.',
  },
  {
    icon: KeyRound,
    title: 'Seamless Closing',
    description:
      'From offer acceptance to final handover, our legal and administrative team manages every detail — NOC processing, DLD transfers, and mortgage coordination — so you can focus on what comes next.',
  },
]

const whySellCards = [
  {
    icon: TrendingUp,
    title: 'Faster Sales',
    stat: '23 Days',
    description:
      'Our average time to sell is just 23 days — 40% faster than the market average, thanks to our extensive buyer network and aggressive marketing.',
  },
  {
    icon: DollarSign,
    title: 'Higher Prices',
    stat: '8% Above',
    description:
      'On average, our sellers achieve 8% above initial market valuation through strategic pricing, staging recommendations, and expert negotiation.',
  },
  {
    icon: Heart,
    title: 'Less Stress',
    stat: '98% Satisfied',
    description:
      'We handle everything from listing to handover. 98% of our sellers rate their experience as stress-free and would recommend us to others.',
  },
]

const faqs = [
  {
    question: 'How much does it cost to list my property with Shefa?',
    answer:
      'Our initial consultation and property valuation are completely free. We work on a commission basis — typically 2% of the final sale price — which is only payable upon successful completion of the sale. There are no upfront fees or hidden charges.',
  },
  {
    question: 'How long does it typically take to sell a property?',
    answer:
      'The average time to sell with Shefa is 23 days from listing to offer acceptance. However, this varies by property type, location, and pricing. Luxury properties may take 30–60 days, while well-priced apartments in popular areas can receive offers within the first week.',
  },
  {
    question: 'Do I need to be in Dubai during the selling process?',
    answer:
      'Not at all. We regularly assist international sellers with the entire process remotely. Through Power of Attorney arrangements and our digital documentation system, you can complete the sale from anywhere in the world. We handle all viewings, negotiations, and paperwork on your behalf.',
  },
  {
    question: 'What documents do I need to sell my property?',
    answer:
      'You will need your title deed, valid passport copy, NOC (No Objection Certificate) from the developer, and any relevant mortgage clearance documents. Our team will guide you through obtaining each document and handle the DLD transfer process.',
  },
  {
    question: 'Can I sell my property if it still has a mortgage?',
    answer:
      'Yes, absolutely. We work with many sellers who have outstanding mortgages. Our team coordinates directly with your bank for mortgage payoff, buyer financing arrangements, and any necessary liability letters. We ensure a smooth transition that satisfies all parties involved.',
  },
]

export default function SellPage() {
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ValuationForm>({
    resolver: zodResolver(valuationSchema),
  })

  const onSubmit = () => {
    setSubmitted(true)
  }

  const sellerTestimonials = testimonials.filter(
    (t) => t.role === 'Seller'
  ).slice(0, 2)
  const displayTestimonials = sellerTestimonials.length >= 2
    ? sellerTestimonials
    : testimonials.slice(0, 2)

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&auto=format&q=80"
          alt="Luxury property interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/80 via-brand-navy/60 to-brand-navy/80" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-4">
            Sell Your Property
            <br />
            <span className="text-brand-gold">with Confidence</span>
          </h1>
          <p className="text-white/70 max-w-xl mx-auto text-lg">
            Get the best price in the shortest time with Shefa&apos;s proven marketing methodology
          </p>
          <div className="flex items-center justify-center gap-2 text-white/60 text-sm mt-6">
            <Link href="/" className="hover:text-brand-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Sell</span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Process"
            title="How It Works"
            subtitle="A proven five-step process designed to maximize your property's value and minimize your effort."
            align="center"
          />
          <div className="mt-16 space-y-0">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isEven = index % 2 === 1
              return (
                <motion.div
                  key={step.title}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-80px' }}
                  className="relative"
                >
                  {index < steps.length - 1 && (
                    <div className="absolute left-1/2 top-[80px] bottom-0 w-px bg-brand-gold/20 hidden lg:block" />
                  )}
                  <div
                    className={`flex flex-col lg:flex-row items-center gap-8 py-10 ${
                      isEven ? 'lg:flex-row-reverse' : ''
                    }`}
                  >
                    <div className="flex-1 text-center lg:text-left">
                      <div
                        className={`${isEven ? 'lg:text-right' : ''}`}
                      >
                        <span className="text-brand-gold font-display text-5xl opacity-20">
                          0{index + 1}
                        </span>
                        <h3 className="font-display text-2xl text-brand-navy mt-2 mb-3">
                          {step.title}
                        </h3>
                        <p className="text-brand-slate leading-relaxed max-w-md mx-auto lg:mx-0">
                          {step.description}
                        </p>
                      </div>
                    </div>
                    <div className="relative z-10 w-16 h-16 rounded-full bg-brand-gold flex items-center justify-center shadow-gold shrink-0">
                      <Icon className="w-7 h-7 text-brand-navy" />
                    </div>
                    <div className="flex-1" />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Free Valuation Form */}
      <section className="py-20 bg-brand-gold">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl text-brand-navy mb-3">
              Get Your Free Property Valuation
            </h2>
            <p className="text-brand-navy/70">
              One of our experts will contact you within 2 hours
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl p-12 text-center shadow-card-lg"
            >
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-display text-2xl text-brand-navy mb-3">
                Valuation Request Received!
              </h3>
              <p className="text-brand-slate mb-6">
                One of our property experts will contact you within 2 hours to schedule your free
                valuation.
              </p>
              <Link
                href="/listings"
                className="inline-flex items-center px-6 py-3 bg-brand-navy text-white rounded-lg font-semibold hover:bg-brand-navy-800 transition-colors"
              >
                Browse Properties
              </Link>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-white rounded-2xl p-8 md:p-10 shadow-card-lg"
            >
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1.5">
                    Full Name *
                  </label>
                  <input
                    {...register('name')}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors"
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1.5">
                    Email Address *
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors"
                    placeholder="+971 50 XXX XXXX"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1.5">
                    Property Type *
                  </label>
                  <select
                    {...register('propertyType')}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors bg-white"
                  >
                    <option value="">Select type</option>
                    <option value="apartment">Apartment</option>
                    <option value="villa">Villa</option>
                    <option value="penthouse">Penthouse</option>
                    <option value="townhouse">Townhouse</option>
                    <option value="office">Office</option>
                    <option value="land">Land</option>
                    <option value="retail">Retail</option>
                  </select>
                  {errors.propertyType && (
                    <p className="text-red-500 text-xs mt-1">{errors.propertyType.message}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-brand-navy mb-1.5">
                    Property Address *
                  </label>
                  <input
                    {...register('address')}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors"
                    placeholder="Building name, street, area"
                  />
                  {errors.address && (
                    <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1.5">
                    Bedrooms *
                  </label>
                  <select
                    {...register('bedrooms')}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors bg-white"
                  >
                    <option value="">Select</option>
                    <option value="studio">Studio</option>
                    <option value="1">1 Bedroom</option>
                    <option value="2">2 Bedrooms</option>
                    <option value="3">3 Bedrooms</option>
                    <option value="4">4 Bedrooms</option>
                    <option value="5+">5+ Bedrooms</option>
                  </select>
                  {errors.bedrooms && (
                    <p className="text-red-500 text-xs mt-1">{errors.bedrooms.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-1.5">
                    Estimated Value (Optional)
                  </label>
                  <input
                    {...register('estimatedValue')}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors"
                    placeholder="AED (approximate)"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="mt-8 w-full py-4 bg-brand-navy text-white font-semibold rounded-lg hover:bg-brand-navy-800 transition-colors text-lg"
              >
                Request Free Valuation
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Why Sell With Shefa */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Why Shefa"
            title="Why Sell With Us"
            subtitle="Results that speak for themselves."
            align="center"
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 mt-12"
          >
            {whySellCards.map((card, i) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={card.title}
                  variants={fadeInUp}
                  custom={i}
                  className="bg-brand-cream rounded-xl p-8 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-brand-gold/10 flex items-center justify-center mx-auto mb-5">
                    <Icon className="w-7 h-7 text-brand-gold" />
                  </div>
                  <p className="text-brand-gold font-display text-3xl mb-2">{card.stat}</p>
                  <h3 className="font-display text-xl text-brand-navy mb-3">{card.title}</h3>
                  <p className="text-brand-slate text-sm leading-relaxed">{card.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Seller Testimonials */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Success Stories"
            title="What Our Sellers Say"
            align="center"
          />
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {displayTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-xl p-8 shadow-card flex flex-col md:flex-row gap-6"
              >
                <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0">
                  <Image
                    src={testimonial.photo}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: testimonial.rating }).map((_, idx) => (
                      <svg
                        key={idx}
                        className="w-4 h-4 text-brand-gold fill-brand-gold"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-brand-navy text-sm leading-relaxed mb-4 italic">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <p className="font-semibold text-brand-navy text-sm">{testimonial.name}</p>
                  <p className="text-brand-slate text-xs">
                    {testimonial.role} &middot; {testimonial.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about selling your property with Shefa."
            align="center"
          />
          <div className="mt-12 space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-brand-cream-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-brand-cream/50 transition-colors"
                >
                  <span className="font-semibold text-brand-navy pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-gold shrink-0 transition-transform duration-200 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 pb-5"
                  >
                    <p className="text-brand-slate leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
