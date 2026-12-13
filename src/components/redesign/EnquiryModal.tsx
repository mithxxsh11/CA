import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, MessageCircle, CheckCircle, AlertCircle, Sparkles } from 'lucide-react'
import { useFocusTrap } from '../ui/useFocusTrap'

interface EnquiryModalProps {
  isOpen: boolean
  onClose: () => void
  initialCourse?: string
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  initialCourse,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: initialCourse ?? 'Spoken English & Communication Mastery',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [delivery, setDelivery] = useState<'endpoint' | 'whatsapp'>('endpoint')
  const dialogRef = useRef<HTMLDivElement>(null)

  useFocusTrap(isOpen, dialogRef, { initialFocusSelector: '#enquiry-name' })

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      document.body.dataset.overlay = 'open'
    } else {
      document.body.style.overflow = ''
      delete document.body.dataset.overlay
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => {
      document.body.style.overflow = ''
      delete document.body.dataset.overlay
      window.removeEventListener('keydown', handleEsc)
    }
  }, [isOpen, onClose])

  const coursesList = [
    'Spoken English & Communication Mastery',
    'Personality & Confidence Development',
    'Public Speaking & Presentation Skills',
    'Corporate & Executive Communication',
    'One-on-One Mentorship with Chandni Galagali',
    'General Enquiry',
  ]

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
        // No backend configured — deliver the enquiry through WhatsApp so it is never lost.
        setDelivery('whatsapp')
        const text = `Hi Chandni's Academy, my name is ${formData.name}. I want to register my interest for: ${formData.course}.${
          formData.message ? ` Details: ${formData.message}` : ''
        } My phone: ${formData.phone}.${formData.email ? ` Email: ${formData.email}.` : ''}`
        window.open(`https://wa.me/918754829969?text=${encodeURIComponent(text)}`, '_blank')
      }
      setStatus('success')
    } catch {
      setStatus('error')
      setErrorMessage('We could not send that automatically. Please use WhatsApp or call +91 87548 29969.')
    }
  }

  const handleClose = () => {
    if (status === 'success') {
      setFormData({
        name: '',
        phone: '',
        email: '',
        course: initialCourse ?? 'Spoken English & Communication Mastery',
        message: '',
      })
    }
    setStatus('idle')
    setErrorMessage('')
    onClose()
  }

  const handleWhatsAppDirect = () => {
    const text = `Hi Chandni's Academy, my name is ${formData.name || 'there'}. I want to register my interest for: ${formData.course}. ${formData.message ? `Details: ${formData.message} ` : ''}My phone: ${formData.phone || '—'}.${formData.email ? ` Email: ${formData.email}.` : ''}`
    window.open(`https://wa.me/918754829969?text=${encodeURIComponent(text)}`, '_blank')
    handleClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
          className="fixed inset-0 z-[80] flex items-center justify-center p-3.5 sm:p-4 bg-black/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-[#FDF6F7] rounded-3xl p-5 sm:p-8 shadow-2xl border border-[#EEE0E8] max-h-[90dvh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full bg-white border border-[#EEE0E8] flex items-center justify-center text-[#6F6470] hover:text-[#1A161E] hover:border-[#E0B070] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

        {status === 'success' ? (
          <div role="status" aria-live="polite" className="text-center py-6">
            <CheckCircle className="w-14 h-14 text-[#0f8b54] mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-[#1A161E] mb-2">
              {delivery === 'endpoint' ? 'Registration Received!' : 'Almost there — one last step'}
            </h3>
            <p className="text-sm text-[#6F6470] mb-6 max-w-sm mx-auto">
              {delivery === 'endpoint' ? (
                <>
                  Thank you, <strong className="text-[#1A161E]">{formData.name}</strong>. We have noted your interest
                  in <strong className="text-[#1A161E]">{formData.course}</strong>. Chandni’s Academy admissions will
                  contact you shortly.
                </>
              ) : (
                <>
                  Thank you, <strong className="text-[#1A161E]">{formData.name}</strong>. Your details are ready — tap
                  below to send them to our admissions team on WhatsApp so we can confirm your{' '}
                  <strong className="text-[#1A161E]">{formData.course}</strong> registration.
                </>
              )}
            </p>

            <div className="flex flex-col gap-3">
              <button
                onClick={handleWhatsAppDirect}
                className="w-full py-3.5 rounded-full text-sm font-semibold text-white bg-[#25D366] hover:bg-[#20bd5a] flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Continue on WhatsApp</span>
              </button>

              <button
                onClick={handleClose}
                className="w-full py-3 rounded-full text-sm font-semibold text-[#1A161E] bg-white border border-[#EEE0E8] hover:bg-[#F9E1F6]/30 transition-all"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-full bg-[#F9E1F6] text-[#D852CE] flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#D852CE]">
                CHANDNI’S ACADEMY ADMISSIONS
              </span>
            </div>

            <h3 id="enquiry-modal-title" className="text-2xl font-bold text-[#1A161E] mb-2">
              Register Your Interest
            </h3>
            <p className="text-xs sm:text-sm text-[#6F6470] mb-6">
              Take the first step toward confident communication and personal growth in Bengaluru.
            </p>

            {status === 'error' && (
              <div role="alert" className="mb-4 p-3 rounded-xl bg-[#ea384c]/10 border border-[#ea384c]/30 flex items-center gap-2 text-xs text-[#ea384c]">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="enquiry-name" className="block text-xs font-semibold uppercase tracking-wider text-[#1A161E] mb-1">
                  Full Name *
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Priya Sundaram"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#EEE0E8] bg-white text-sm text-[#1A161E] focus:outline-none focus:border-[#D852CE] focus:ring-1 focus:ring-[#D852CE]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="enquiry-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#1A161E] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#EEE0E8] bg-white text-sm text-[#1A161E] focus:outline-none focus:border-[#D852CE] focus:ring-1 focus:ring-[#D852CE]"
                  />
                </div>

                <div>
                  <label htmlFor="enquiry-email" className="block text-xs font-semibold uppercase tracking-wider text-[#1A161E] mb-1">
                    Email Address
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="priya@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#EEE0E8] bg-white text-sm text-[#1A161E] focus:outline-none focus:border-[#D852CE] focus:ring-1 focus:ring-[#D852CE]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-course" className="block text-xs font-semibold uppercase tracking-wider text-[#1A161E] mb-1">
                  Selected Course
                </label>
                <select
                  id="enquiry-course"
                  name="course"
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#EEE0E8] bg-white text-sm text-[#1A161E] focus:outline-none focus:border-[#D852CE]"
                >
                  {coursesList.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="enquiry-notes" className="block text-xs font-semibold uppercase tracking-wider text-[#1A161E] mb-1">
                  Notes or Questions (Optional)
                </label>
                <textarea
                  id="enquiry-notes"
                  name="message"
                  rows={2}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us what you hope to achieve..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[#EEE0E8] bg-white text-sm text-[#1A161E] focus:outline-none focus:border-[#D852CE] resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="flex-1 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#D852CE] to-[#B93BB0] hover:from-[#C94BC3] hover:to-[#B93BB0] shadow-md shadow-[#D852CE]/25 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
                >
                  <span>{status === 'submitting' ? 'Submitting...' : 'Submit Registration'}</span>
                  <Send className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="px-5 py-3.5 rounded-full text-sm font-semibold text-[#0f8b54] bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 flex items-center justify-center gap-2 cursor-pointer"
                  title="Send directly on WhatsApp"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
