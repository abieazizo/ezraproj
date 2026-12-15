'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { agents } from '@/data/agents'
import {
  ChevronRight,
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  Check,
  Navigation,
} from 'lucide-react'
import { fadeInUp } from '@/lib/animations'

const contactSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  inquiryType: z.string().min(1, 'Please select an inquiry type'),
  propertyType: z.string().optional(),
  budgetRange: z.string().optional(),
  message: z
    .string()
    .min(20, 'Message must be at least 20 characters')
    .max(1000, 'Message cannot exceed 1000 characters'),
})

type ContactForm = z.infer<typeof contactSchema>

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const displayAgents = agents.slice(0, 3)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = () => {
    setSubmitted(true)
  }

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-brand-navy">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&auto=format&q=80"
            alt="Contact Shefa"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-4xl md:text-5xl text-white mb-4">Contact Us</h1>
          <div className="flex items-center justify-center gap-2 text-white/60 text-sm">
            <Link href="/" className="hover:text-brand-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Contact</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Left — Form */}
            <div className="lg:col-span-3">
              <h2 className="font-display text-3xl text-brand-navy mb-2">Get in Touch</h2>
              <p className="text-brand-slate mb-8">We respond within 2 business hours</p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-brand-cream rounded-2xl p-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5"
                  >
                    <Check className="w-8 h-8 text-green-600" />
                  </motion.div>
                  <h3 className="font-display text-2xl text-brand-navy mb-3">Message Received!</h3>
                  <p className="text-brand-slate mb-6">
                    One of our agents will contact you within 2 hours.
                  </p>
                  <Link
                    href="/listings"
                    className="inline-flex items-center px-6 py-3 bg-brand-gold text-brand-navy rounded-lg font-semibold hover:bg-brand-gold-400 transition-colors"
                  >
                    Browse Properties
                  </Link>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-brand-navy mb-1.5">
                        Full Name *
                      </label>
                      <input
                        {...register('fullName')}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors"
                        placeholder="Your full name"
                      />
                      {errors.fullName && (
                        <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>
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
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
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
                        Inquiry Type *
                      </label>
                      <select
                        {...register('inquiryType')}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors bg-white"
                      >
                        <option value="">Select inquiry type</option>
                        <option value="buying">Buying a Property</option>
                        <option value="renting">Renting</option>
                        <option value="selling">Selling My Property</option>
                        <option value="investment">Investment Advice</option>
                        <option value="mortgage">Mortgage Enquiry</option>
                        <option value="general">General Enquiry</option>
                      </select>
                      {errors.inquiryType && (
                        <p className="text-red-500 text-xs mt-1">{errors.inquiryType.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-brand-navy mb-1.5">
                        Property Type Interested In
                      </label>
                      <select
                        {...register('propertyType')}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors bg-white"
                      >
                        <option value="">Any type</option>
                        <option value="apartment">Apartment</option>
                        <option value="villa">Villa</option>
                        <option value="penthouse">Penthouse</option>
                        <option value="townhouse">Townhouse</option>
                        <option value="office">Office</option>
                        <option value="land">Land</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-brand-navy mb-1.5">
                        Budget Range
                      </label>
                      <select
                        {...register('budgetRange')}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors bg-white"
                      >
                        <option value="">Any budget</option>
                        <option value="under-500k">Under AED 500,000</option>
                        <option value="500k-1m">AED 500,000 — 1,000,000</option>
                        <option value="1m-3m">AED 1,000,000 — 3,000,000</option>
                        <option value="3m-5m">AED 3,000,000 — 5,000,000</option>
                        <option value="5m-plus">AED 5,000,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-brand-navy mb-1.5">
                      Message *
                    </label>
                    <textarea
                      {...register('message')}
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-colors resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                    {errors.message && (
                      <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-brand-gold text-brand-navy font-semibold rounded-lg hover:bg-brand-gold-400 transition-colors text-lg"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Right — Info + Map */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-brand-cream rounded-xl p-8">
                <div className="flex items-center gap-2 mb-6">
                  <span className="font-display text-lg text-brand-navy">SHEFA</span>
                  <span className="text-brand-gold text-xs tracking-[0.2em]">REAL ESTATE</span>
                </div>

                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-gold mt-0.5 shrink-0" />
                    <div>
                      <p className="text-brand-navy font-medium text-sm">Office Address</p>
                      <p className="text-brand-slate text-sm">
                        Suite 1205, Platinum Tower
                        <br />
                        Jumeirah Lake Towers (JLT)
                        <br />
                        Dubai, United Arab Emirates
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-brand-gold mt-0.5 shrink-0" />
                    <div>
                      <p className="text-brand-navy font-medium text-sm">Phone</p>
                      <a
                        href="tel:+97145551234"
                        className="text-brand-slate text-sm hover:text-brand-gold transition-colors"
                      >
                        +971 4 555 1234
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-brand-gold mt-0.5 shrink-0" />
                    <div>
                      <p className="text-brand-navy font-medium text-sm">WhatsApp</p>
                      <a
                        href="https://wa.me/971505551234"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-slate text-sm hover:text-brand-gold transition-colors"
                      >
                        +971 50 555 1234
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-brand-gold mt-0.5 shrink-0" />
                    <div>
                      <p className="text-brand-navy font-medium text-sm">Email</p>
                      <a
                        href="mailto:info@shefa.ae"
                        className="text-brand-slate text-sm hover:text-brand-gold transition-colors"
                      >
                        info@shefa.ae
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-brand-gold mt-0.5 shrink-0" />
                    <div>
                      <p className="text-brand-navy font-medium text-sm">Office Hours</p>
                      <div className="text-brand-slate text-sm space-y-0.5">
                        <p>Mon–Thu: 9:00 AM – 7:00 PM</p>
                        <p>Fri: 9:00 AM – 12:00 PM, 2:00 PM – 6:00 PM</p>
                        <p>Sat: 10:00 AM – 5:00 PM</p>
                        <p>Sun: Closed</p>
                      </div>
                    </div>
                  </div>
                </div>

                <a
                  href="https://maps.google.com/?q=Jumeirah+Lake+Towers+Dubai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-6 text-brand-gold text-sm font-semibold hover:underline"
                >
                  <Navigation className="w-4 h-4" />
                  Get Directions
                </a>
              </div>

              {/* Map Placeholder */}
              <div className="relative h-[300px] rounded-xl overflow-hidden bg-brand-cream-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center mx-auto mb-3">
                      <MapPin className="w-6 h-6 text-brand-gold" />
                    </div>
                    <p className="text-brand-navy font-medium text-sm">Jumeirah Lake Towers</p>
                    <p className="text-brand-slate text-xs">Dubai, UAE</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMCAwaDQwdjQwSDB6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDEwLDIyLDQwLDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3N2Zz4=')] opacity-50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Agent Strip */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-brand-navy font-display text-2xl mb-10">
            Prefer to speak directly with an agent?
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayAgents.map((agent) => (
              <motion.div
                key={agent.id}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-card flex items-center gap-4"
              >
                <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0">
                  <Image src={agent.photo} alt={agent.name} fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-brand-navy text-sm truncate">{agent.name}</p>
                  <p className="text-brand-gold text-xs">{agent.title}</p>
                  <div className="flex gap-2 mt-2">
                    <a
                      href={`tel:${agent.phone}`}
                      className="flex items-center gap-1 px-3 py-1.5 bg-brand-navy text-white text-xs rounded-lg hover:bg-brand-navy-800 transition-colors"
                    >
                      <Phone className="w-3 h-3" />
                      Call
                    </a>
                    <a
                      href={`https://wa.me/${agent.whatsapp.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 px-3 py-1.5 bg-[#25D366] text-white text-xs rounded-lg hover:bg-[#20BD5A] transition-colors"
                    >
                      <MessageCircle className="w-3 h-3" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
