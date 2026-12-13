import React, { useCallback, useEffect, useRef, useState } from 'react'

interface IntroLoaderProps {
  onComplete: () => void
}

const SLIDES = [
  {
    word: 'COMMUNICATE',
    sub: 'Speak With Absolute Clarity',
    bg: 'bg-[#1A161E]',
    textColor: 'text-white',
  },
  {
    word: 'CONFIDENCE',
    sub: 'Express Without Limits',
    bg: 'bg-[#D852CE]',
    textColor: 'text-white',
  },
  {
    word: 'EXPRESSION',
    sub: 'Lead With Purpose',
    bg: 'bg-[#E0B070]',
    textColor: 'text-[#1A161E]',
  },
  {
    word: 'CHANDNI’S ACADEMY',
    sub: 'Where Excellence Meets Expression',
    bg: 'bg-[#B93BB0]',
    textColor: 'text-[#FDF6F7]',
  },
]

/**
 * Short, skippable brand intro. Shown at most once per browser session and
 * automatically bypassed for visitors who prefer reduced motion (handled in App).
 */
export const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete }) => {
  const [slide, setSlide] = useState(0)
  const [isExiting, setIsExiting] = useState(false)
  const finished = useRef(false)

  const finish = useCallback(() => {
    if (finished.current) return
    finished.current = true
    setIsExiting(true)
    window.setTimeout(onComplete, 650)
  }, [onComplete])

  useEffect(() => {
    const preload = new Image()
    preload.src = '/logos/badge-256.png'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish()
    }
    window.addEventListener('keydown', onKey)

    const timers = [
      window.setTimeout(() => setSlide(1), 750),
      window.setTimeout(() => setSlide(2), 1500),
      window.setTimeout(() => setSlide(3), 2250),
      window.setTimeout(finish, 3100),
    ]

    return () => {
      window.removeEventListener('keydown', onKey)
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [finish])

  const current = SLIDES[slide] ?? SLIDES[0]

  return (
    <div
      className={`fixed inset-0 z-[80] flex h-[100dvh] items-center justify-center overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${
        isExiting ? '-translate-y-full opacity-90' : 'translate-y-0 opacity-100'
      } ${current.bg}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Chandni's Academy"
    >
      {/* Architectural grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20 sm:bg-[size:4rem_4rem]" />

      <button
        onClick={finish}
        className="absolute right-4 top-4 z-20 rounded-full border border-white/25 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-white/85 backdrop-blur-sm transition-all hover:bg-white hover:text-[#1A161E] sm:right-8 sm:top-8 sm:px-4 sm:py-2 sm:text-xs"
      >
        Skip Intro ✕
      </button>

      <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-4 text-center">
        {/* Step indicator */}
        <div className="mb-2 flex h-6 items-center justify-center sm:mb-3">
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.25em] text-white/80 sm:text-xs sm:tracking-[0.3em]">
            <span className="font-bold text-white">0{slide + 1}</span>
            <div className="h-[2px] w-10 overflow-hidden rounded-full bg-white/25 sm:w-12">
              <div
                className="h-full bg-white transition-all duration-300"
                style={{ width: `${((slide + 1) / 4) * 100}%` }}
              />
            </div>
            <span className="text-white/60">04</span>
          </div>
        </div>

        {/* Kinetic word */}
        <div className="my-1 flex h-24 w-full items-center justify-center overflow-hidden sm:my-2 sm:h-36 md:h-44 lg:h-48">
          <h1
            key={slide}
            className={`animate-[introFade_0.3s_cubic-bezier(0.16,1,0.3,1)] max-w-full select-none whitespace-nowrap text-center font-flow leading-none tracking-tight ${
              slide === 3 ? 'text-[clamp(1.65rem,7.2vw,4.75rem)]' : 'text-[clamp(2.2rem,10.5vw,6rem)]'
            } ${current.textColor}`}
          >
            {current.word}
          </h1>
        </div>

        <div className="mt-2 flex h-8 items-center justify-center px-2 sm:mt-3">
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-white/90 sm:text-sm sm:tracking-[0.25em]">
            {current.sub}
          </p>
        </div>

        {/* Accent prop */}
        <div className="relative mt-6 flex h-16 w-16 items-center justify-center sm:mt-8 sm:h-20 sm:w-20">
          {slide === 0 && (
            <div className="h-12 w-12 animate-ping rounded-full border-4 border-white/80 opacity-60 sm:h-14 sm:w-14" />
          )}
          {slide === 1 && (
            <div className="h-12 w-12 rotate-45 animate-spin rounded-md border-4 border-[#FDF6F7] sm:h-14 sm:w-14" />
          )}
          {slide === 2 && (
            <div className="flex h-10 items-end gap-1.5">
              <div className="h-10 w-2 animate-bounce bg-[#1A161E]" />
              <div className="h-7 w-2 animate-bounce bg-[#1A161E] delay-100" />
              <div className="h-9 w-2 animate-bounce bg-[#1A161E] delay-200" />
            </div>
          )}
          {slide === 3 && (
            <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 border-[#E0B070] bg-white p-1 shadow-2xl sm:h-20 sm:w-20">
              <img
                src="/logos/badge-256.png"
                alt="Chandni's Academy Logo"
                className="h-full w-full object-contain"
              />
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-5 left-0 right-0 flex flex-wrap items-center justify-between gap-2 px-4 font-mono text-[10px] tracking-wider text-white/75 sm:bottom-6 sm:px-12 sm:text-xs sm:tracking-widest">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white sm:h-2 sm:w-2" />
          HSR LAYOUT • BENGALURU
        </span>
        <span>+91 87548 29969</span>
      </div>
    </div>
  )
}
