import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  CheckCircle,
  AlertCircle,
  Clock3,
  Navigation,
  Check,
  Copy,
} from 'lucide-react'
import { FloatingBubble3D } from './FloatingBubble3D'
import { PeacefulReveal } from './MotionPrimitives'
import { SeahorseMascot } from './SeahorseMascot'

const WA_NUMBER = '918754829969'

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: 'Spoken English & Communication Mastery',
    preferredTime: 'Weekday evenings',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [delivery, setDelivery] = useState<'endpoint' | 'whatsapp'>('endpoint')
  const [copied, setCopied] = useState<string | null>(null)

  const timeSlots = ['Weekday evenings', 'Weekend mornings', 'Call me back']

  const coursesList = [
    'Spoken English & Communication Mastery',
    'Personality & Confidence Development',
    'Public Speaking & Presentation Skills',
    'Corporate & Executive Communication',
    'One-on-One Mentorship with Chandni Galagali',
    'General Enquiry',
  ]

  const buildMessage = () =>
    `Hi Chandni's Academy, my name is ${formData.name || 'there'}. I am interested in ${formData.course}. My phone: ${
      formData.phone || '—'
    }.${formData.email ? ` Email: ${formData.email}.` : ''} Preferred time: ${formData.preferredTime}.${
      formData.message ? ` Message: ${formData.message}` : ''
    }`

  const copyToClipboard = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(label)
      window.setTimeout(() => setCopied((current) => (current === label ? null : current)), 1800)
    } catch {
      /* clipboard can be blocked; the visible number is still usable */
    }
  }

  const handleWhatsAppRedirect = () => {
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildMessage())}`, '_blank')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      setStatus('error')
      setErrorMessage('Please enter your full name.')
      return
    }
    if (!formData.phone.trim() || formData.phone.length < 8) {
      setStatus('error')
      setErrorMessage('Please enter a valid phone or WhatsApp number.')
      return
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setStatus('error')
      setErrorMessage('Please enter a valid email address.')
      return
    }

    setStatus('submitting')

    const endpoint = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_FORM_ENDPOINT

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        })
        if (!res.ok) throw new Error('Submission failed')
        setDelivery('endpoint')
      } else {
        // No backend configured yet — hand the enquiry straight to WhatsApp so
        // nothing is ever lost. Set VITE_FORM_ENDPOINT to capture by email instead.
        setDelivery('whatsapp')
        window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildMessage())}`, '_blank')
      }
      setStatus('success')
    } catch {
      setStatus('error')
      setErrorMessage('We could not send that automatically. Please use WhatsApp or call us directly.')
    }
  }

  const resetForm = () => {
    setStatus('idle')
    setFormData({
      name: '',
      phone: '',
      email: '',
      course: coursesList[0],
      preferredTime: 'Weekday evenings',
      message: '',
    })
  }

  return (
    <section id="contact" className="section-shell border-t border-[#DFC9BE]/70 bg-white/20">
      <div className="pointer-events-none absolute top-16 left-8 z-0 hidden md:block">
        <FloatingBubble3D size={100} variant="amber" driftY={16} driftX={6} duration={8} showPulseCore />
      </div>
      <div className="pointer-events-none absolute top-44 left-32 z-0 hidden lg:block">
        <FloatingBubble3D size={44} variant="amber" driftY={12} driftX={-4} duration={6.8} delay={0.6} />
      </div>
      <div className="pointer-events-none absolute bottom-16 right-12 z-0 hidden md:block">
        <FloatingBubble3D size={68} variant="amber" driftY={14} driftX={-5} duration={7.2} delay={0.5} />
      </div>
      <div className="pointer-events-none absolute top-8 right-3 z-0 md:hidden">
        <FloatingBubble3D size={38} variant="amber" driftY={10} driftX={4} duration={7.4} opacity={0.85} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PeacefulReveal className="mx-auto mb-10 max-w-3xl text-center sm:mb-16">
          <div className="eyebrow mb-4">
            <Mail className="h-3.5 w-3.5 text-[#C9964F]" />
            <span>Get in touch</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#1A161E] sm:text-4xl md:text-5xl">
            Let’s Start Your <span className="gradient-text">Learning Journey</span>
          </h2>
          <p className="text-sm leading-relaxed text-[#6F6470] sm:text-lg">
            Questions about courses, cohorts or admissions? We’ll guide you to the right next step.
          </p>
        </PeacefulReveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: contact + map */}
          <PeacefulReveal delay={0.08} className="flex flex-col gap-6 lg:col-span-5">
            <div>
              <h3 className="mb-2 text-2xl font-bold text-[#1A161E]">Connect directly</h3>
              <p className="mb-6 text-sm leading-relaxed text-[#6F6470]">
                Reach us by phone, WhatsApp or email. We respond promptly to every learning enquiry.
              </p>

              <p className="sr-only" role="status" aria-live="polite">
                {copied ? `${copied} copied to clipboard` : ''}
              </p>

              <div className="space-y-3.5">
                <div className="card-hover-effect group flex items-center gap-3 rounded-2xl border border-[#EEE0E8] bg-white p-3.5 sm:p-4">
                  <a href="tel:+918754829969" className="flex min-w-0 flex-1 items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F9E1F6] text-[#B93BB0] transition-transform group-hover:scale-105">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#6F6470]">Phone / Call</span>
                      <span className="text-base font-bold text-[#1A161E] transition-colors group-hover:text-[#B93BB0]">
                        +91 87548 29969
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyToClipboard('Phone number', '+91 87548 29969')}
                    aria-label={copied === 'Phone number' ? 'Phone number copied' : 'Copy phone number'}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EEE0E8] bg-[#FDF6F7] text-[#6F6470] transition-colors hover:border-[#D852CE]/40 hover:text-[#B93BB0]"
                  >
                    {copied === 'Phone number' ? (
                      <Check className="h-4 w-4 text-[#0f8b54]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <a
                  href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi Chandni's Academy, I would like to enquire about your communication courses.")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="card-hover-effect group flex items-center gap-4 rounded-2xl border border-[#25D366]/30 bg-white p-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366] transition-transform group-hover:scale-105">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#6F6470]">WhatsApp chat</span>
                    <span className="text-base font-bold text-[#1A161E] transition-colors group-hover:text-[#0f8b54]">
                      +91 87548 29969
                    </span>
                  </div>
                </a>

                <div className="card-hover-effect group flex items-center gap-3 rounded-2xl border border-[#EEE0E8] bg-white p-3.5 sm:p-4">
                  <a
                    href="mailto:webmaster@chandnisacademy.com?subject=Learning%20Enquiry%20-%20Chandni's%20Academy"
                    className="flex min-w-0 flex-1 items-center gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FAEBDD] text-[#A9743A] transition-transform group-hover:scale-105">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#6F6470]">Email address</span>
                      <span className="break-all text-sm font-bold text-[#1A161E] transition-colors group-hover:text-[#A9743A] sm:text-base">
                        webmaster@chandnisacademy.com
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyToClipboard('Email address', 'webmaster@chandnisacademy.com')}
                    aria-label={copied === 'Email address' ? 'Email address copied' : 'Copy email address'}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EEE0E8] bg-[#FDF6F7] text-[#6F6470] transition-colors hover:border-[#E0B070]/50 hover:text-[#A9743A]"
                  >
                    {copied === 'Email address' ? (
                      <Check className="h-4 w-4 text-[#0f8b54]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Real Interactive Google Maps Embed */}
            <div className="relative overflow-hidden rounded-3xl border border-[#E6CFC5] bg-white p-1.5 shadow-sm">
              <div className="relative h-56 overflow-hidden rounded-[1.2rem] bg-[#F4E2DA] sm:h-60">
                <iframe
                  title="Chandni's Academy — HSR Layout, Bengaluru Map"
                  src="https://maps.google.com/maps?q=Chandni%27s+Academy,+HSR+Layout,+Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Chandni%27s+Academy+HSR+Layout+Bengaluru"
                target="_blank"
                rel="noreferrer"
                className="mt-1.5 flex items-center justify-between rounded-2xl bg-[#FDF6F7] px-3.5 py-2.5 text-xs font-semibold text-[#1A161E] transition-colors hover:bg-[#FAEBDD] hover:text-[#B93BB0]"
              >
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#C9964F]" /> Sector 4, HSR Layout, Bengaluru
                </span>
                <span className="flex items-center gap-1 text-[#B93BB0]">
                  Open in Google Maps <Navigation className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>

            <div className="rounded-2xl border border-[#F4C9F1] bg-[#F9E1F6]/40 p-5 text-xs text-[#1A161E]">
              <span className="mb-1 block font-bold text-[#B93BB0]">Beyond Words community meetups</span>
              <span>
                Join our Bengaluru speaking community on Instagram:{' '}
                <a
                  href="https://www.instagram.com/beyondwordscommunity/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#B93BB0] underline"
                >
                  @beyondwordscommunity
                </a>
              </span>
            </div>
          </PeacefulReveal>

          {/* Right: form */}
          <PeacefulReveal delay={0.1} className="rounded-3xl border border-[#EEE0E8] bg-white p-5 shadow-sm sm:p-9 lg:col-span-7">
            {status === 'success' ? (
              <div role="status" aria-live="polite" className="flex min-h-[420px] flex-col items-center justify-center py-6 text-center">
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 16 }}
                  className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#0f8b54]/10"
                >
                  <CheckCircle className="h-9 w-9 text-[#0f8b54]" />
                </motion.div>
                <h3 className="mb-2 text-xl font-bold text-[#1A161E]">
                  {delivery === 'endpoint' ? 'Enquiry received' : 'Almost there — one last step'}
                </h3>
                <p className="mx-auto mb-6 max-w-md text-sm leading-relaxed text-[#6F6470]">
                  {delivery === 'endpoint' ? (
                    <>
                      Thank you, <strong className="text-[#1A161E]">{formData.name}</strong>. We’ve noted your interest
                      in <strong className="text-[#1A161E]">{formData.course}</strong> and will contact you at{' '}
                      <strong className="text-[#1A161E]">{formData.phone}</strong>.
                    </>
                  ) : (
                    <>
                      Thank you, <strong className="text-[#1A161E]">{formData.name}</strong>. Your details are ready —
                      tap below to send them to our admissions team on WhatsApp so we can confirm your{' '}
                      <strong className="text-[#1A161E]">{formData.course}</strong> enquiry.
                    </>
                  )}
                </p>

                <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
                  <button
                    onClick={handleWhatsAppRedirect}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#20bd5a] sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" /> Send on WhatsApp now
                  </button>
                  <button
                    onClick={resetForm}
                    className="w-full rounded-full border border-[#EEE0E8] bg-white px-6 py-3 text-sm font-semibold text-[#1A161E] transition-colors hover:bg-[#F9E1F6]/30 sm:w-auto"
                  >
                    Submit another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6 flex items-start justify-between gap-3 sm:mb-8">
                  <div className="flex items-center gap-3">
                    <div className="hidden sm:block shrink-0">
                      <SeahorseMascot size={52} />
                    </div>
                    <div>
                      <h3 className="mb-1 text-xl font-bold text-[#1A161E] sm:text-2xl">Send an enquiry</h3>
                      <p className="text-sm text-[#6F6470]">Our admissions team will get back to you shortly.</p>
                    </div>
                  </div>
                  <span className="hidden items-center gap-1.5 rounded-full bg-[#FAEBDD] px-3 py-1.5 text-[11px] font-semibold text-[#A9743A] sm:inline-flex shrink-0">
                    <Clock3 className="h-3.5 w-3.5" /> Replies in 1 working day
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {status === 'error' && (
                    <div role="alert" className="flex items-center gap-3 rounded-xl border border-[#ea384c]/30 bg-[#ea384c]/10 p-4 text-xs text-[#ea384c] sm:text-sm">
                      <AlertCircle className="h-5 w-5 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <Field label="Full name *" htmlFor="contact-name">
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Verma"
                      className="peer w-full rounded-xl border border-[#EEE0E8] bg-[#FDF6F7] px-4 py-3 text-sm text-[#1A161E] outline-none transition-all placeholder:text-[#6F6470]/60 focus:border-[#D852CE] focus:bg-white focus:ring-2 focus:ring-[#D852CE]/15"
                    />
                  </Field>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Phone / WhatsApp *" htmlFor="contact-phone">
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-[#EEE0E8] bg-[#FDF6F7] px-4 py-3 text-sm text-[#1A161E] outline-none transition-all placeholder:text-[#6F6470]/60 focus:border-[#D852CE] focus:bg-white focus:ring-2 focus:ring-[#D852CE]/15"
                      />
                    </Field>
                    <Field label="Email address *" htmlFor="contact-email">
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        inputMode="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="rahul@example.com"
                        className="w-full rounded-xl border border-[#EEE0E8] bg-[#FDF6F7] px-4 py-3 text-sm text-[#1A161E] outline-none transition-all placeholder:text-[#6F6470]/60 focus:border-[#D852CE] focus:bg-white focus:ring-2 focus:ring-[#D852CE]/15"
                      />
                    </Field>
                  </div>

                  <Field label="Learning pathway" htmlFor="contact-course">
                    <select
                      id="contact-course"
                      name="course"
                      value={formData.course}
                      onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      className="w-full rounded-xl border border-[#EEE0E8] bg-[#FDF6F7] px-4 py-3 text-sm text-[#1A161E] outline-none transition-all focus:border-[#D852CE] focus:bg-white focus:ring-2 focus:ring-[#D852CE]/15"
                    >
                      {coursesList.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <fieldset>
                    <legend className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#1A161E]">
                      Preferred time
                    </legend>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {timeSlots.map((slot) => {
                        const isActive = formData.preferredTime === slot
                        return (
                          <label
                            key={slot}
                            className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-center text-[11px] font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#D852CE]/35 sm:text-xs ${
                              isActive
                                ? 'border-[#D852CE] bg-[#F9E1F6]/60 text-[#B93BB0]'
                                : 'border-[#EEE0E8] bg-[#FDF6F7] text-[#6F6470] hover:border-[#D852CE]/30'
                            }`}
                          >
                            <input
                              type="radio"
                              name="preferred-time"
                              value={slot}
                              checked={isActive}
                              onChange={() => setFormData({ ...formData, preferredTime: slot })}
                              className="sr-only"
                            />
                            {slot}
                          </label>
                        )
                      })}
                    </div>
                  </fieldset>

                  <Field label="Your goals or questions (optional)" htmlFor="contact-message">
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us what you hope to achieve — placements, boardroom confidence, overcoming stage fright..."
                      className="w-full resize-none rounded-xl border border-[#EEE0E8] bg-[#FDF6F7] px-4 py-3 text-sm text-[#1A161E] outline-none transition-all placeholder:text-[#6F6470]/60 focus:border-[#D852CE] focus:bg-white focus:ring-2 focus:ring-[#D852CE]/15"
                    />
                  </Field>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                    <motion.button
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={status === 'submitting'}
                      className="group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D852CE] via-[#C94BC3] to-[#B93BB0] py-4 text-base font-semibold text-white shadow-lg shadow-[#D852CE]/25 transition-shadow hover:shadow-xl hover:shadow-[#D852CE]/35 disabled:opacity-70"
                    >
                      {status === 'submitting' ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                          Sending enquiry...
                        </>
                      ) : (
                        <>
                          Submit enquiry
                          <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </>
                      )}
                    </motion.button>
                    <button
                      type="button"
                      onClick={handleWhatsAppRedirect}
                      className="flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-4 text-sm font-semibold text-[#0f8b54] transition-colors hover:bg-[#25D366]/20"
                    >
                      <MessageCircle className="h-4 w-4 text-[#25D366]" /> WhatsApp
                    </button>
                  </div>

                  <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[#6F6470]">
                    <LockIcon /> Your details stay private and are used only to respond to this enquiry.
                  </p>
                </form>
              </>
            )}
          </PeacefulReveal>
        </div>
      </div>
    </section>
  )
}

const Field: React.FC<{ label: string; htmlFor: string; children: React.ReactNode }> = ({ label, htmlFor, children }) => (
  <div>
    <label htmlFor={htmlFor} className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#1A161E]">
      {label}
    </label>
    {children}
  </div>
)

const LockIcon = () => (
  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#C9964F]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="4" y="10" width="16" height="10" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </svg>
)
