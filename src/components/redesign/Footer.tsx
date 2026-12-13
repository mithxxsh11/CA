import React from 'react'
import { Phone, Mail, MapPin, ArrowUp, MessageCircle, ArrowRight, Sparkles } from 'lucide-react'
import { SeahorseMascot } from './SeahorseMascot'

const CURRENT_YEAR = new Date().getFullYear()

interface FooterProps {
  onOpenEnquire?: (courseTitle?: string) => void
}

export const Footer: React.FC<FooterProps> = ({ onOpenEnquire }) => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative overflow-hidden border-t border-[#DFC9BE]/80 bg-white/60 backdrop-blur-xs pb-10 pt-14 text-[#1A161E] sm:pt-16">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#F9E1F6]/70 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* CTA band — the one dark ink moment, reserved for the final ask */}
        <div className="relative mb-12 overflow-hidden rounded-3xl border border-[#1A161E] bg-[#1A161E] p-6 shadow-[0_30px_70px_-40px_rgba(26,22,30,0.7)] sm:mb-16 sm:p-9">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#D852CE]/25 blur-[70px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-[#E0B070]/20 blur-[70px]" />
          <div className="relative flex flex-col items-center justify-between gap-5 sm:flex-row">
            <div className="text-center sm:text-left">
              <p className="mb-1 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#EBC28D] sm:justify-start">
                <Sparkles className="h-3.5 w-3.5" /> Your next chapter
              </p>
              <h3 className="font-serif text-2xl italic tracking-tight text-white sm:text-3xl">
                Ready to find your voice?
              </h3>
              <p className="mt-1.5 text-sm text-[#C9BFC8]">Book a free consultation in HSR Layout, Bengaluru.</p>
            </div>
            <div className="flex w-full flex-col items-center gap-2.5 sm:w-auto sm:flex-row">
              <button
                onClick={() => onOpenEnquire?.('Mentorship Consultation')}
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D852CE] to-[#B93BB0] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#D852CE]/30 transition-shadow hover:shadow-lg hover:shadow-[#D852CE]/40 sm:w-auto"
              >
                Book a consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href="https://wa.me/918754829969"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#25D366]/50 hover:bg-[#25D366]/15 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 border-b border-[#EEE0E8] pb-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <img
                src="/logos/chandnis-academy-logo.png"
                alt="Chandni's Academy Logo"
                className="h-11 w-auto object-contain"
              />
            </div>

            <p className="mb-6 max-w-sm text-sm leading-relaxed text-[#6F6470]">
              Where excellence meets expression. Communication mastery, spoken English fluency, confidence and
              leadership — built for real rooms and real opportunities.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/beyondwordscommunity/"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EEE0E8] bg-[#FDF6F7] text-[#6F6470] transition-all hover:border-[#D852CE]/50 hover:bg-[#F9E1F6]/60 hover:text-[#B93BB0]"
                aria-label="Instagram @beyondwordscommunity"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://wa.me/918754829969"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EEE0E8] bg-[#FDF6F7] text-[#6F6470] transition-all hover:border-[#25D366]/40 hover:bg-[#25D366]/10 hover:text-[#0f8b54]"
                aria-label="WhatsApp +91 87548 29969"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="mailto:webmaster@chandnisacademy.com"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EEE0E8] bg-[#FDF6F7] text-[#6F6470] transition-all hover:border-[#E0B070]/50 hover:bg-[#FAEBDD]/50 hover:text-[#A9743A]"
                aria-label="Email webmaster@chandnisacademy.com"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <FooterCol
            title="Navigation"
            links={[
              ['Home', '#home'],
              ['About Us', '#about'],
              ['Courses', '#courses'],
              ['Why Us', '#why-us'],
              ['Stories', '#testimonials'],
              ['Inside', '#gallery'],
            ]}
          />

          <FooterCol
            title="Programmes"
            links={[
              ['Spoken English', '#courses'],
              ['Personality & Confidence', '#courses'],
              ['Public Speaking', '#courses'],
              ['Corporate Communication', '#courses'],
              ['1-on-1 Mentorship', '#courses'],
            ]}
          />

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#1A161E]">Contact</h4>
            <div className="space-y-3 text-sm text-[#6F6470]">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B93BB0]" />
                <span>HSR Layout, Bengaluru, Karnataka, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#B93BB0]" />
                <a href="tel:+918754829969" className="transition-colors hover:text-[#1A161E]">
                  +91 87548 29969
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#B93BB0]" />
                <a href="mailto:webmaster@chandnisacademy.com" className="break-all transition-colors hover:text-[#1A161E]">
                  webmaster@chandnisacademy.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-[#6F6470] sm:flex-row">
          <p>© {CURRENT_YEAR} Chandni’s Academy. All rights reserved. Founded by Chandni Galagali.</p>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[#A9743A] font-medium">
              <SeahorseMascot size={20} decorative still /> Echo • HSR Layout
            </span>
            <button onClick={scrollToTop} className="flex items-center gap-1 transition-colors hover:text-[#B93BB0] cursor-pointer">
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

const FooterCol: React.FC<{ title: string; links: [string, string][] }> = ({ title, links }) => (
  <div>
    <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#1A161E]">{title}</h4>
    <ul className="space-y-2.5 text-sm text-[#6F6470]">
      {links.map(([label, href]) => (
        <li key={label}>
          <a href={href} className="transition-colors hover:text-[#B93BB0]">
            {label}
          </a>
        </li>
      ))}
    </ul>
  </div>
)
