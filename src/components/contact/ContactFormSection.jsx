'use client'

import { storeApi } from '@/lib/api'
import {
  ArrowRight,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Package,
  Phone,
  Send,
  User,
} from 'lucide-react'
import { useState } from 'react'

export default function ContactFormSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [ticketId, setTicketId] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (ticketId) setTicketId('')
    if (errorMsg) setErrorMsg('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return
    setSubmitting(true)
    setErrorMsg('')
    try {
      const res = await storeApi.submitEnquiry(form)
      setTicketId(res?.data?.ticketId || 'Submitted')
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to send your message. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="relative w-full overflow-hidden bg-[#f8e7d6] py-10 sm:py-12">
      {/* Background Silk & Boutique Store Artwork */}
      <img
        src="/images/contact.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left-bottom"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Column: Get in Touch */}
          <div className="flex flex-col justify-between rounded-[20px] border border-[#ebd4be]/85 bg-[#fffaf4]/94 p-5 shadow-[0_10px_26px_rgba(94,7,16,0.06)] backdrop-blur-xs sm:p-7 lg:col-span-5 lg:border-[#ebd4be]/80 lg:bg-gradient-to-b lg:from-[#fffaf4]/92 lg:via-[#fffaf4]/75 lg:to-transparent lg:shadow-none lg:backdrop-blur-none">
            <div>
              <h2
                className="text-[38px] leading-none text-[#5e0710] sm:text-[44px]"
                style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
              >
                Get in Touch
              </h2>
              <p className="mt-1 text-[13px] text-[#523032]">
                Reach out to us through any of the following channels.
              </p>

              {/* Diamond Divider */}
              <div className="my-4 flex items-center gap-2" aria-hidden="true">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d4b094]" />
                <span className="h-2 w-2 rotate-45 bg-[#680912]" />
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d4b094]" />
              </div>

              {/* 2x2 Contact Channels */}
              <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#680912] text-white shadow-xs">
                    <Phone className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div className="leading-snug">
                    <p className="text-[13.5px] font-bold text-[#4c0c12]">Phone Number</p>
                    <a
                      href="tel:+919876543210"
                      className="block text-[13px] font-medium text-[#3f1417] hover:text-[#680912]"
                    >
                      +91 98765 43210
                    </a>
                    <p className="text-[11.5px] text-[#7a5456]">Mon - Sat, 9 AM - 7 PM</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#680912] text-white shadow-xs">
                    <Mail className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div className="min-w-0 leading-snug">
                    <p className="text-[13.5px] font-bold text-[#4c0c12]">Email Address</p>
                    <a
                      href="mailto:hello@outlinebelle.com"
                      className="block truncate text-[13px] font-medium text-[#3f1417] hover:text-[#680912]"
                    >
                      hello@outlinebelle.com
                    </a>
                    <p className="text-[11.5px] text-[#7a5456]">We reply within 24 hours</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#680912] text-white shadow-xs">
                    <MapPin className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div className="leading-snug">
                    <p className="text-[13.5px] font-bold text-[#4c0c12]">Our Address</p>
                    <p className="text-[13px] font-medium text-[#3f1417]">123 Beauty Street,</p>
                    <p className="text-[11.5px] text-[#7a5456]">Lucknow, UP - 226001</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#680912] text-white shadow-xs">
                    <Clock className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div className="leading-snug">
                    <p className="text-[13.5px] font-bold text-[#4c0c12]">Business Hours</p>
                    <p className="text-[13px] font-medium text-[#3f1417]">
                      Mon - Sat: 9 AM - 7 PM
                    </p>
                    <p className="text-[11.5px] text-[#7a5456]">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Spacer so boutique store visual in contact.png remains clear */}
            <div className="hidden min-h-[165px] lg:block" />
          </div>

          {/* Right Column: Send Us a Message */}
          <div className="rounded-[20px] border border-[#ebd4be] bg-[#fffaf4]/94 p-5 shadow-[0_10px_30px_rgba(94,7,16,0.05)] backdrop-blur-xs sm:p-8 lg:col-span-7 lg:bg-[#fffaf4]/85">
            <h2
              className="text-[38px] leading-none text-[#5e0710] sm:text-[44px]"
              style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
            >
              Send Us a Message
            </h2>
            <p className="mt-1 text-[13px] text-[#523032]">
              Fill out the form below and we&apos;ll get back to you shortly.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Name */}
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name *"
                    aria-label="Your Name"
                    className="w-full rounded-xl border border-[#e6d1be] bg-white py-3 pl-10 pr-4 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Your Email *"
                    aria-label="Your Email"
                    className="w-full rounded-xl border border-[#e6d1be] bg-white py-3 pl-10 pr-4 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Phone */}
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    aria-label="Phone Number"
                    className="w-full rounded-xl border border-[#e6d1be] bg-white py-3 pl-10 pr-4 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                  />
                </div>

                {/* Subject */}
                <div className="relative">
                  <Package className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    aria-label="Select Subject"
                    className="w-full appearance-none rounded-xl border border-[#e6d1be] bg-white py-3 pl-10 pr-9 text-[13.5px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                  >
                    <option value="">Select Subject</option>
                    <option value="order">Order &amp; Shipping Inquiry</option>
                    <option value="product">Product Recommendation</option>
                    <option value="returns">Returns &amp; Refunds</option>
                    <option value="wholesale">Wholesale / Collaboration</option>
                    <option value="feedback">General Feedback</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="relative">
                <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#680912]" />
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your Message *"
                  aria-label="Your Message"
                  className="w-full resize-y rounded-xl border border-[#e6d1be] bg-white py-3 pl-10 pr-4 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#680912] px-6 py-3.5 text-[14px] font-semibold text-white shadow-md transition hover:bg-[#4e060c] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" strokeWidth={2} />
                    <span>Send Message</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                  </>
                )}
              </button>

              {errorMsg && (
                <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-center text-[13px] font-semibold text-rose-700">
                  {errorMsg}
                </p>
              )}

              {ticketId && (
                <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-center text-[13px] font-semibold text-emerald-800">
                  Thank you for reaching out! Your enquiry reference is{' '}
                  <strong>{ticketId}</strong>. Our team will reply within 24 hours.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
