import React, { useState } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { SeahorseMascot } from './SeahorseMascot'

const NUDGES = [
  'Seahorses don’t swim with the school. Neither do the most memorable voices.',
  'A voice gets stronger every time you use it. Start small, then start again.',
  'No rush. Confidence has its own current.',
  'Say it out loud once. Then again. That is the whole method, really.',
]

/**
 * A small, deliberately quiet introduction to Echo. Tapping the mascot cycles
 * a coaching nudge — a tiny interactive moment that stays optional and honest.
 */
export const EchoNote: React.FC = () => {
  const [index, setIndex] = useState(0)

  const next = () => setIndex((value) => (value + 1) % NUDGES.length)

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E6CFC5] bg-white/90 p-4 shadow-xs sm:p-5">
      <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-[#F2A12A]/15 blur-2xl" />
      <div className="relative flex items-start gap-3 sm:gap-4">
        <button
          type="button"
          onClick={next}
          aria-label="Hear another note from Echo"
          className="group shrink-0 rounded-full p-1 transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D852CE] cursor-pointer"
        >
          <SeahorseMascot size={62} />
        </button>

        <div className="min-w-0">
          <div className="mb-1 flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9964F]">
              Meet Echo
            </span>
            <span className="h-px flex-1 bg-[#F4C9F1]" />
            <Sparkles className="h-3 w-3 text-[#E0B070]" aria-hidden="true" />
          </div>
          <p aria-live="polite" className="font-serif text-sm italic leading-relaxed text-[#1A161E] sm:text-base">
            {NUDGES[index]}
          </p>
          <button
            type="button"
            onClick={next}
            className="group mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#B93BB0] transition-colors hover:text-[#8F2A88]"
          >
            Another nudge
            <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
