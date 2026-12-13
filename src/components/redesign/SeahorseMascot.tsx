import React, { useId } from 'react'
import { motion } from 'framer-motion'

interface SeahorseMascotProps {
  /** Rendered height in pixels. Width follows the 140:200 viewBox. */
  size?: number
  className?: string
  /** Decorative use: hide from assistive tech and omit the rising bubbles. */
  decorative?: boolean
  /** Turn off the gentle idle float. */
  still?: boolean
  /** Accessible name when the mascot is meaningful content. */
  label?: string
}

/**
 * Echo — Chandni's Academy's cute seahorse mascot.
 * Crafted in signature orchid-purple (#A52ABF / #D852CE) and golden amber (#F2A12A),
 * with sparkling eyes, a cheerful smile, and playful bubble animations.
 */
export const SeahorseMascot: React.FC<SeahorseMascotProps> = ({
  size = 96,
  className = '',
  decorative = false,
  still = false,
  label = 'Echo, the Chandni’s Academy seahorse mascot',
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const bodyGradient = `seahorse-body-${uid}`
  const bodyFill = `seahorse-fill-${uid}`
  const finGradient = `seahorse-fin-${uid}`
  const cheekGradient = `seahorse-cheek-${uid}`

  const a11y = decorative
    ? { 'aria-hidden': true as const }
    : { role: 'img' as const, 'aria-label': label }

  return (
    <motion.div
      whileHover={still ? undefined : { rotate: [-2, 5, -3, 0], scale: 1.07 }}
      whileTap={still ? undefined : { scale: 0.92, rotate: 6 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`${still ? '' : 'animate-mascot-float'} ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 140 200"
        className="h-full w-full overflow-visible drop-shadow-[0_10px_18px_rgba(165,42,191,0.24)]"
        {...a11y}
      >
        <defs>
          <linearGradient id={bodyGradient} x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#A52ABF" />
            <stop offset="48%" stopColor="#D852CE" />
            <stop offset="82%" stopColor="#F2A12A" />
            <stop offset="100%" stopColor="#D68714" />
          </linearGradient>
          <linearGradient id={bodyFill} x1="15%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#F4C9F1" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#FFF7F2" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#FDE8CF" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id={finGradient} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2A12A" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#D852CE" stopOpacity="0.72" />
          </linearGradient>
          <radialGradient id={cheekGradient}>
            <stop offset="0%" stopColor="#F2A12A" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#F2A12A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Rising playful speaking bubbles from the snout */}
        {!decorative && (
          <g fill="rgba(255,255,255,0.75)" stroke={`url(#${bodyGradient})`} strokeWidth="1.6">
            <circle cx="19" cy="49" r="3.8" className="mascot-bubble" style={{ animationDelay: '0s' }} />
            <circle cx="13" cy="36" r="2.7" className="mascot-bubble" style={{ animationDelay: '0.7s' }} />
            <circle cx="21" cy="25" r="2.0" className="mascot-bubble" style={{ animationDelay: '1.4s' }} />
            <circle cx="11" cy="18" r="1.4" className="mascot-bubble" style={{ animationDelay: '2.0s' }} />
          </g>
        )}

        {/* Fluttering dorsal fin */}
        <path
          d="M101 79 C117 82 126 92 125 105 C125 116 117 125 107 128 C111 117 110 105 105 95 C103 89 101 84 101 79 Z"
          fill={`url(#${finGradient})`}
          stroke="#C9964F"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M106 88 C113 94 115 104 113 114 M108 100 C112 106 113 112 110 120"
          fill="none"
          stroke="#FFF8F4"
          strokeOpacity="0.75"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Rounded cute body silhouette wash */}
        <path
          d="M29 58 C35 53 42 52 47 54 C56 39 69 33 81 37 C91 41 94 52 91 63 C100 72 105 85 106 99 C107 113 101 126 97 138 C94 149 97 160 104 168 C112 177 108 190 95 192 C82 194 72 185 73 174 C74 166 82 162 88 166 C82 160 77 153 73 145 C69 137 68 129 69 120 C70 110 66 101 63 93 C61 87 63 81 66 77 C61 75 54 74 48 74 C41 74 36 73 32 71 C30 70 29 69 29 68 Z"
          fill={`url(#${bodyFill})`}
        />

        {/* Crisp body outline */}
        <path
          d="M29 58 C35 53 42 52 47 54 C56 39 69 33 81 37 C91 41 94 52 91 63 C100 72 105 85 106 99 C107 113 101 126 97 138 C94 149 97 160 104 168 C112 177 108 190 95 192 C82 194 72 185 73 174 C74 166 82 162 88 166 C82 160 77 153 73 145 C69 137 68 129 69 120 C70 110 66 101 63 93 C61 87 63 81 66 77 C61 75 54 74 48 74 C41 74 36 73 32 71 C30 70 29 69 29 68 Z"
          fill="none"
          stroke={`url(#${bodyGradient})`}
          strokeWidth="3.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* Cheerful golden belly segments */}
        <g
          fill="none"
          stroke="#F2A12A"
          strokeOpacity="0.72"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M68 100 Q82 105 100 98" />
          <path d="M67 112 Q82 117 102 110" />
          <path d="M68 124 Q82 129 100 122" />
          <path d="M71 136 Q83 141 96 134" />
        </g>

        {/* Cute pectoral fin */}
        <path
          d="M62 82 C71 80 78 84 79 90 C72 93 65 91 61 87 Z"
          fill={`url(#${finGradient})`}
          stroke="#B93BB0"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Golden crown crest */}
        <g
          fill="none"
          stroke="#F2A12A"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <path d="M67 40 C69 32 72 32 73 40" />
          <path d="M76 38 C78 29 81 29 82 39" />
          <path d="M84 41 C87 34 90 35 90 44" />
        </g>

        {/* Warm rosy cheek */}
        <circle cx="62" cy="61" r="7.5" fill={`url(#${cheekGradient})`} />

        {/* Friendly subtle smile */}
        <path
          d="M46 66 Q51 70 57 67"
          fill="none"
          stroke="#A52ABF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Big expressive eye with double studio sparkle */}
        <circle cx="72" cy="52" r="4.8" fill="#1A161E" />
        <circle cx="73.6" cy="50.3" r="1.75" fill="#FFFFFF" />
        <circle cx="70.4" cy="53.6" r="0.8" fill="#FFFFFF" />

        {/* Cute snout tip */}
        <circle cx="29.5" cy="63" r="2.8" fill="#A52ABF" />
      </svg>
    </motion.div>
  )
}
