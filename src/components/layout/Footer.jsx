'use client'

import { Mail, Phone } from 'lucide-react'
import Link from 'next/link'
import { useSyncExternalStore } from 'react'

const emptySubscribe = () => () => {}
const getYearSnapshot = () => new Date().getFullYear()
const getServerYearSnapshot = () => 2026

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '/faq' },
]

const CUSTOMER_CARE = [
  { label: 'Track Order', href: '/track-order' },
  { label: 'Shipping & Returns', href: '/shipping-returns' },
  { label: 'Refund Policy', href: '/refund-policy' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
]

function QrCodeSvg() {
  return (
    <svg viewBox="0 0 64 64" className="h-full w-full text-[#160b0c]" aria-label="App QR Code">
      <rect width="64" height="64" fill="#ffffff" />
      {/* Top-left finder */}
      <rect x="4" y="4" width="18" height="18" fill="currentColor" />
      <rect x="7" y="7" width="12" height="12" fill="#ffffff" />
      <rect x="10" y="10" width="6" height="6" fill="currentColor" />
      {/* Top-right finder */}
      <rect x="42" y="4" width="18" height="18" fill="currentColor" />
      <rect x="45" y="7" width="12" height="12" fill="#ffffff" />
      <rect x="48" y="10" width="6" height="6" fill="currentColor" />
      {/* Bottom-left finder */}
      <rect x="4" y="42" width="18" height="18" fill="currentColor" />
      <rect x="7" y="45" width="12" height="12" fill="#ffffff" />
      <rect x="10" y="48" width="6" height="6" fill="currentColor" />
      {/* Timing & data modules */}
      <rect x="26" y="4" width="4" height="4" fill="currentColor" />
      <rect x="34" y="4" width="4" height="4" fill="currentColor" />
      <rect x="26" y="10" width="4" height="4" fill="currentColor" />
      <rect x="30" y="14" width="4" height="4" fill="currentColor" />
      <rect x="36" y="12" width="3" height="6" fill="currentColor" />
      <rect x="4" y="26" width="4" height="4" fill="currentColor" />
      <rect x="10" y="26" width="6" height="4" fill="currentColor" />
      <rect x="18" y="28" width="4" height="4" fill="currentColor" />
      <rect x="26" y="22" width="10" height="4" fill="currentColor" />
      <rect x="26" y="28" width="4" height="8" fill="currentColor" />
      <rect x="32" y="30" width="6" height="6" fill="currentColor" />
      <rect x="42" y="26" width="4" height="6" fill="currentColor" />
      <rect x="50" y="26" width="10" height="4" fill="currentColor" />
      <rect x="46" y="34" width="6" height="4" fill="currentColor" />
      <rect x="56" y="34" width="4" height="6" fill="currentColor" />
      <rect x="6" y="34" width="8" height="4" fill="currentColor" />
      <rect x="16" y="34" width="6" height="4" fill="currentColor" />
      <rect x="26" y="42" width="6" height="4" fill="currentColor" />
      <rect x="34" y="40" width="4" height="8" fill="currentColor" />
      <rect x="42" y="42" width="6" height="6" fill="currentColor" />
      <rect x="52" y="44" width="8" height="4" fill="currentColor" />
      <rect x="26" y="50" width="4" height="10" fill="currentColor" />
      <rect x="32" y="54" width="8" height="6" fill="currentColor" />
      <rect x="44" y="52" width="4" height="8" fill="currentColor" />
      <rect x="50" y="52" width="10" height="4" fill="currentColor" />
      <rect x="54" y="56" width="6" height="4" fill="currentColor" />
    </svg>
  )
}

export default function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    getYearSnapshot,
    getServerYearSnapshot
  )

  return (
    <footer className="w-full border-t border-[#d8b48a]/35 bg-[#46040b] text-white">
      <div className="mx-auto max-w-[1400px] px-5 pt-9 pb-7 sm:px-6 sm:pt-10 sm:pb-8 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-12 lg:gap-0">
          {/* Column 1: Brand Logo & Tagline */}
          <div className="col-span-2 flex flex-col items-center justify-center border-b border-[#b8895e]/25 pb-6 text-center lg:col-span-3 lg:border-b-0 lg:pb-0 lg:pr-6">
            <Link href="/" className="inline-flex flex-col items-center text-center">
              <img
                src="/images/logo.png"
                alt="Outline Belle"
                className="h-20 w-auto object-contain brightness-110 sm:h-24"
              />
              <span className="mt-2 font-serif text-[14px] tracking-wide text-[#e8c591] sm:text-[14.5px]">
                Beauty Beyond Ordinary
              </span>
            </Link>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-span-1 lg:col-span-2 lg:border-l lg:border-[#b8895e]/30 lg:pl-7">
            <h3 className="text-[15px] font-semibold tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-3.5 space-y-2.5 sm:mt-4">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[13.5px] text-[#ecdcd9] transition hover:text-[#f2cc93]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Care */}
          <div className="col-span-1 lg:col-span-2 lg:border-l lg:border-[#b8895e]/30 lg:pl-7">
            <h3 className="text-[15px] font-semibold tracking-wide text-white">
              Customer Care
            </h3>
            <ul className="mt-3.5 space-y-2.5 sm:mt-4">
              {CUSTOMER_CARE.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[13.5px] text-[#ecdcd9] transition hover:text-[#f2cc93]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Follow Us */}
          <div className="col-span-2 flex flex-wrap items-start justify-between gap-5 border-t border-[#b8895e]/25 pt-6 sm:col-span-1 sm:block sm:border-t-0 sm:pt-0 lg:col-span-2 lg:border-l lg:border-[#b8895e]/30 lg:pl-7">
            <div>
              <h3 className="text-[15px] font-semibold tracking-wide text-white">
                Follow Us
              </h3>
              <div className="mt-3.5 flex flex-wrap items-center gap-2.5 sm:mt-4">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#b57c6a]/55 bg-[#5a0a13] text-[#f5e7e4] transition hover:border-[#f2cc93] hover:text-[#f2cc93]"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e01e2b] text-white transition hover:brightness-110"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                  <path d="M9.5 7.5v9l7-4.5-7-4.5Z" />
                </svg>
              </a>

              {/* X */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#b57c6a]/55 bg-[#5a0a13] text-[#f5e7e4] transition hover:border-[#f2cc93] hover:text-[#f2cc93]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#b57c6a]/55 bg-[#5a0a13] text-[#f5e7e4] transition hover:border-[#f2cc93] hover:text-[#f2cc93]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
                </svg>
              </a>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-2 sm:mt-5">
              <h4 className="text-[13.5px] font-semibold tracking-wide text-[#f2cc93]">
                Contact Us
              </h4>
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 text-[13px] text-[#ecdcd9] transition hover:text-[#f2cc93]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#e8c591]" />
                <span>+91 98765 43210</span>
              </a>
              <a
                href="mailto:hello@outlinebelle.com"
                className="flex items-center gap-2 text-[13px] text-[#ecdcd9] transition hover:text-[#f2cc93]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#e8c591]" />
                <span className="truncate">hello@outlinebelle.com</span>
              </a>
            </div>
          </div>

          {/* Column 5: Download Our App */}
          <div className="col-span-2 border-t border-[#b8895e]/25 pt-6 sm:col-span-1 sm:border-t-0 sm:pt-0 lg:col-span-3 lg:border-l lg:border-[#b8895e]/30 lg:pl-7">
            <h3 className="text-[15px] font-semibold tracking-wide text-white">
              Download Our App
            </h3>
            <div className="mt-3 flex items-center justify-between gap-4">
              <div>
                <p className="max-w-[210px] text-[13px] leading-snug text-[#ecdcd9]">
                  Get the app for a better shopping experience
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  {/* App Store Badge */}
                  <a
                    href="#app-store"
                    className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-[#0e0b0c] px-2.5 py-1.5 text-white transition hover:border-[#f2cc93]/60"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0">
                      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
                    </svg>
                    <div className="leading-none">
                      <span className="block text-[8px] text-white/80">Download on the</span>
                      <span className="block text-[12px] font-semibold tracking-tight">
                        App Store
                      </span>
                    </div>
                  </a>

                  {/* Google Play Badge */}
                  <a
                    href="#google-play"
                    className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-[#0e0b0c] px-2.5 py-1.5 text-white transition hover:border-[#f2cc93]/60"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0">
                      <path fill="#4285F4" d="M3.6 2.2c-.3.3-.5.8-.5 1.4v16.8c0 .6.2 1.1.5 1.4l.1.1 9.4-9.4v-.2L3.7 2.1l-.1.1Z" />
                      <path fill="#34A853" d="M16.2 15.6 13.1 12.5v-.2l3.1-3.1.1.1 3.7 2.1c1.1.6 1.1 1.6 0 2.2l-3.7 2.1-.1-.1Z" />
                      <path fill="#FBBC05" d="M16.3 15.5 13.1 12.3 3.6 21.8c.4.4 1 .4 1.7 0l11-6.3Z" />
                      <path fill="#EA4335" d="M16.3 9.1 5.3 2.8c-.7-.4-1.3-.3-1.7.1l9.5 9.5 3.2-3.3Z" />
                    </svg>
                    <div className="leading-none">
                      <span className="block text-[8px] uppercase text-white/80">GET IT ON</span>
                      <span className="block text-[12px] font-semibold tracking-tight">
                        Google Play
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              {/* QR Code Box */}
              <div className="h-[78px] w-[78px] shrink-0 overflow-hidden rounded-md bg-white p-1.5 shadow-md">
                <QrCodeSvg />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-[#b8895e]/35">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 px-4 py-4 text-center text-[12.5px] text-[#e6d5d2] sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>
            © {currentYear} Outline Belle. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1">
            <span>Crafted with</span>
            <span className="text-[#ef4444]" aria-label="love">
              ❤️
            </span>
            <span>by</span>
            <a
              href="https://digicoders.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#f2cc93] underline-offset-2 transition hover:underline"
            >
              Team Digicoders
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
