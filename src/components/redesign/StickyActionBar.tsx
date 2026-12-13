import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { GraduationCap, MessageCircle, Phone } from 'lucide-react'

interface StickyActionBarProps {
  onOpenEnquire: () => void
}

/**
 * Mobile-only conversion bar. It appears after the hero so it never competes
 * with the opening calls to action, and sits above the safe-area inset.
 */
export const StickyActionBar: React.FC<StickyActionBarProps> = ({ onOpenEnquire }) => {
  const [scrolledPastHero, setScrolledPastHero] = useState(false)
  const [overlayOpen, setOverlayOpen] = useState(false)

  useEffect(() => {
    const readOverlay = () => setOverlayOpen(document.body.dataset.overlay === 'open')
    readOverlay()

    const onScroll = () => setScrolledPastHero(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const observer = new MutationObserver(readOverlay)
    observer.observe(document.body, { attributes: true, attributeFilter: ['data-overlay'] })

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  const visible = scrolledPastHero && !overlayOpen

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 sm:hidden"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <div className="mx-3 mb-3 flex items-center gap-2 rounded-2xl border border-[#EEE0E8] bg-white/95 p-1.5 shadow-[0_18px_40px_-18px_rgba(26,22,30,0.45)] backdrop-blur-md">
            <a
              href="tel:+918754829969"
              aria-label="Call Chandni's Academy"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#EEE0E8] bg-[#FDF6F7] text-[#1A161E] transition-colors hover:border-[#D852CE]/40 hover:text-[#B93BB0]"
            >
              <Phone className="h-5 w-5" />
            </a>
            <a
              href="https://wa.me/918754829969?text=Hi%20Chandni's%20Academy%2C%20I%20would%20like%20to%20enquire%20about%20your%20courses."
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Chandni's Academy"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 text-[#0f8b54] transition-colors hover:bg-[#25D366]/20"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={onOpenEnquire}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D852CE] to-[#B93BB0] px-4 text-sm font-semibold text-white shadow-md shadow-[#D852CE]/25 active:scale-[0.98]"
            >
              <GraduationCap className="h-4 w-4" />
              Enquire now
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
