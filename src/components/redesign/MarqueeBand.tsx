import React from 'react'

const WORDS = ['Speak with clarity', 'Lead with presence', 'Connect with warmth', 'Grow with practice']

/**
 * Editorial marquee band. Purely decorative, so the whole band is hidden from
 * assistive technology and pauses automatically under reduced motion.
 */
export const MarqueeBand: React.FC = () => {
  const row = (
    <div className="flex shrink-0 items-center gap-7 pr-7 sm:gap-12 sm:pr-12">
      {WORDS.map((word, index) => (
        <span key={word} className="flex items-center gap-7 sm:gap-12">
          <span
            className={`font-serif text-2xl italic leading-none sm:text-4xl ${
              index % 2 === 0 ? 'text-[#B93BB0]' : 'text-[#A9743A]'
            }`}
          >
            {word}
          </span>
          <span aria-hidden="true" className="text-lg text-[#E0B070] sm:text-2xl">
            ✦
          </span>
        </span>
      ))}
    </div>
  )

  return (
    <div
      aria-hidden="true"
      className="relative select-none overflow-hidden border-y border-[#EEE0E8]/80 bg-white/60 py-4 sm:py-6"
    >
      <div className="flex w-max animate-marquee">
        {row}
        {row}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[#FDF6F7] to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-[#FDF6F7] to-transparent sm:w-24" />
    </div>
  )
}
