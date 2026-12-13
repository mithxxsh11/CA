import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'

export const FloatingWhatsApp: React.FC = () => {
  const [hovered, setHovered] = useState<'call' | 'wa' | null>(null)

  return (
    <motion.aside
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex items-center gap-2.5 sm:gap-3"
      aria-label="Quick Call and WhatsApp Contact"
    >
      {/* Smooth Animated Tooltip popping to the left */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="px-3.5 py-2 rounded-xl bg-[#1A161E] text-white text-xs font-medium shadow-lg whitespace-nowrap pointer-events-none hidden sm:block"
          >
            {hovered === 'call' ? 'Call +91 87548 29969' : 'Chat with Admissions on WhatsApp'}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Call Button beside WhatsApp */}
      <motion.a
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.94 }}
        href="tel:+918754829969"
        onMouseEnter={() => setHovered('call')}
        onMouseLeave={() => setHovered(null)}
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-gradient-to-tr from-[#A52ABF] to-[#C94BD9] hover:from-[#9320ab] hover:to-[#b73ec7] text-white flex items-center justify-center shadow-lg shadow-[#A52ABF]/30 hover:shadow-xl transition-all duration-200 border-2 border-white/90"
        aria-label="Call Chandni's Academy at +91 87548 29969"
        title="Call: +91 87548 29969"
      >
        <Phone className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
      </motion.a>

      {/* Floating WhatsApp Button */}
      <motion.a
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.94 }}
        href="https://wa.me/918754829969?text=Hi%20Chandni's%20Academy,%20I%20would%20like%20to%20enquire%20about%20your%20communication%20courses."
        target="_blank"
        rel="noreferrer"
        onMouseEnter={() => setHovered('wa')}
        onMouseLeave={() => setHovered(null)}
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-lg shadow-[#25D366]/30 hover:shadow-xl transition-colors duration-200 relative border-2 border-white/90"
        aria-label="Chat with Chandni's Academy on WhatsApp"
        title="WhatsApp: +91 87548 29969"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-white rounded-full flex items-center justify-center shadow-xs">
          <span className="w-2.5 h-2.5 bg-[#F2A12A] rounded-full animate-ping" />
          <span className="absolute w-2 h-2 bg-[#F2A12A] rounded-full" />
        </span>
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-current" />
      </motion.a>
    </motion.aside>
  )
}
