import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ChevronDown,
  Lightbulb,
  MessageCircle,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Sparkles,
  Timer,
} from 'lucide-react'
import { PeacefulReveal } from './MotionPrimitives'

const DURATION = 60_000
const RADIUS = 54
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const PROMPTS = [
  {
    category: 'Storytelling',
    text: 'Tell us about a time you changed your mind.',
    tip: 'Start in the middle of the story, not at the beginning. Hook the listener first.',
  },
  {
    category: 'Persuasion',
    text: 'Convince a room to try a four-day work week.',
    tip: 'Give one clear claim, two reasons, then a concrete example.',
  },
  {
    category: 'First impressions',
    text: 'Introduce yourself to a stranger in thirty seconds.',
    tip: 'Lead with what you do and who you help — not your whole history.',
  },
  {
    category: 'Clarity',
    text: 'Explain your work to a curious ten-year-old.',
    tip: 'Replace jargon with a picture. Short sentences beat clever ones.',
  },
  {
    category: 'Occasion',
    text: 'Give a short toast at a close friend’s wedding.',
    tip: 'One memory, one quality, one wish. Stop while the room is smiling.',
  },
  {
    category: 'Pitch',
    text: 'Pitch an idea you genuinely care about.',
    tip: 'Name the problem before the solution. End with a specific ask.',
  },
  {
    category: 'Storytelling',
    text: 'Tell a story that begins with “I almost didn’t go.”',
    tip: 'Use one small sensory detail. It makes the whole scene believable.',
  },
  {
    category: 'Opinion',
    text: 'What is one skill everyone should learn, and why?',
    tip: 'Take a clear position, then answer the strongest objection out loud.',
  },
]

const WORDS = [
  {
    word: 'Articulate',
    phonetic: '/ɑːˈtɪkjələt/',
    meaning: 'Able to express ideas clearly and effectively.',
    example: 'She gave an articulate summary of a complicated project.',
  },
  {
    word: 'Poise',
    phonetic: '/pɔɪz/',
    meaning: 'Calm, confident control in the way you speak and carry yourself.',
    example: 'He answered the difficult question with surprising poise.',
  },
  {
    word: 'Cadence',
    phonetic: '/ˈkeɪdəns/',
    meaning: 'The rhythm and flow of your voice when you speak.',
    example: 'A slower cadence made the key message land.',
  },
  {
    word: 'Concise',
    phonetic: '/kənˈsaɪs/',
    meaning: 'Saying what matters in a few clear words.',
    example: 'Her update was concise, warm and easy to act on.',
  },
  {
    word: 'Rapport',
    phonetic: '/ræˈpɔːr/',
    meaning: 'A connection of trust and ease with another person.',
    example: 'Good small talk builds rapport before the real conversation.',
  },
  {
    word: 'Gravitas',
    phonetic: '/ˈɡrævɪtæs/',
    meaning: 'A quiet sense of seriousness and authority.',
    example: 'The room settled when she spoke with gravitas.',
  },
]

const formatTime = (ms: number) => {
  const totalSeconds = Math.ceil(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

interface PracticeSectionProps {
  onOpenEnquire: (courseTitle?: string) => void
}

export const PracticeSection: React.FC<PracticeSectionProps> = ({ onOpenEnquire }) => {
  const [promptIndex, setPromptIndex] = useState(0)
  const [msLeft, setMsLeft] = useState(DURATION)
  const [running, setRunning] = useState(false)
  const [finished, setFinished] = useState(false)
  const [wordIndex, setWordIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const endAtRef = useRef(0)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      const next = Math.max(0, endAtRef.current - performance.now())
      setMsLeft(next)
      if (next <= 0) {
        setRunning(false)
        setFinished(true)
      }
    }, 100)
    return () => window.clearInterval(id)
  }, [running])

  const resetTimer = () => {
    setRunning(false)
    setFinished(false)
    setMsLeft(DURATION)
    endAtRef.current = 0
  }

  const toggleTimer = () => {
    if (running) {
      setMsLeft(Math.max(0, endAtRef.current - performance.now()))
      setRunning(false)
      return
    }
    const remaining = finished || msLeft <= 0 ? DURATION : msLeft
    endAtRef.current = performance.now() + remaining
    setFinished(false)
    setRunning(true)
  }

  const changePrompt = () => {
    resetTimer()
    setPromptIndex((value) => (value + 1) % PROMPTS.length)
  }

  const nextWord = () => {
    setWordIndex((value) => (value + 1) % WORDS.length)
    setRevealed(false)
  }

  const prompt = PROMPTS[promptIndex]
  const word = WORDS[wordIndex]
  const progress = Math.min(1, Math.max(0, msLeft / DURATION))

  return (
    <section id="practice" className="section-shell relative overflow-hidden border-t border-white/10 bg-[#1A161E] text-white grain">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#D852CE]/20 blur-[90px]" />
        <div className="absolute -right-16 bottom-0 h-96 w-96 rounded-full bg-[#E0B070]/15 blur-[110px]" />
        <div className="absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-[#8F2A88]/20 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PeacefulReveal className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#EBC28D]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>A small taste of the work</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Take the <span className="font-serif italic text-[#EBC28D]">60-second</span> stage.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#C9BFC8] sm:text-lg">
            One prompt. One minute. No notes. This is how confidence is actually built — out loud, in small
            repetitions, with a little gentle pressure.
          </p>
        </PeacefulReveal>

        <div className="mt-9 grid gap-4 sm:mt-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
          {/* Prompt + word */}
          <div>
            <PeacefulReveal delay={0.05}>
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] p-5 shadow-[0_30px_70px_-50px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-[#E0B070]/30 bg-[#E0B070]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#EBC28D]">
                    {prompt.category}
                  </span>
                  <button
                    type="button"
                    onClick={changePrompt}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-[11px] font-semibold text-white transition-colors hover:border-[#E0B070]/50 hover:bg-white/10"
                  >
                    <Shuffle className="h-3.5 w-3.5 text-[#E0B070]" /> New prompt
                  </button>
                </div>

                <p
                  aria-live="polite"
                  className="mt-5 font-serif text-2xl italic leading-snug text-white sm:text-3xl"
                >
                  “{prompt.text}”
                </p>

                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-white/10 bg-[#1A161E]/50 p-3.5 text-xs leading-relaxed text-[#C9BFC8]">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#E0B070]" />
                  <span>
                    <strong className="font-semibold text-white">Coach’s cue:</strong> {prompt.tip}
                  </span>
                </div>
              </div>
            </PeacefulReveal>

            <PeacefulReveal delay={0.1}>
              <div className="mt-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#EBC28D]">
                    Word of the day
                  </span>
                  <button
                    type="button"
                    onClick={nextWord}
                    aria-label="Show another word"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#C9BFC8] transition-colors hover:border-[#E0B070]/50 hover:text-white"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <p className="font-serif text-3xl italic leading-none text-white">{word.word}</p>
                  <p className="text-xs text-[#C9BFC8]">{word.phonetic}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setRevealed((value) => !value)}
                  aria-expanded={revealed}
                  aria-controls="word-of-the-day-meaning"
                  className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold text-[#E0B070] transition-colors hover:text-[#EBC28D]"
                >
                  {revealed ? 'Hide meaning' : 'Tap to reveal meaning'}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${revealed ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {revealed && (
                    <motion.div
                      key="meaning"
                      id="word-of-the-day-meaning"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-2 text-sm leading-relaxed text-[#E4DCE3]">{word.meaning}</p>
                      <p className="mt-1.5 text-xs italic leading-relaxed text-[#C9BFC8]">“{word.example}”</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </PeacefulReveal>
          </div>

          {/* Timer + CTA */}
          <div>
            <PeacefulReveal delay={0.08}>
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-5 text-center shadow-[0_30px_70px_-45px_rgba(0,0,0,0.9)] sm:p-7">
                <div className="flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#EBC28D]">
                  <Timer className="h-3.5 w-3.5" /> Your sixty seconds
                </div>

                <div className="relative mx-auto mt-5 h-44 w-44">
                  <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90" aria-hidden="true">
                    <circle cx="64" cy="64" r={RADIUS} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="6" />
                    <circle
                      cx="64"
                      cy="64"
                      r={RADIUS}
                      fill="none"
                      stroke="url(#practice-timer-gradient)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={CIRCUMFERENCE}
                      strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
                      style={{ transition: running ? 'none' : 'stroke-dashoffset 0.3s ease' }}
                    />
                    <defs>
                      <linearGradient id="practice-timer-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#D852CE" />
                        <stop offset="100%" stopColor="#E0B070" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold tabular-nums tracking-tight text-white">{formatTime(msLeft)}</span>
                    <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C9BFC8]">
                      {finished ? 'Time is up' : running ? 'Speak now' : 'Ready when you are'}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={toggleTimer}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D852CE] to-[#B93BB0] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#D852CE]/30 transition-all hover:shadow-lg hover:shadow-[#D852CE]/40 active:scale-[0.98]"
                  >
                    {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                    {running ? 'Pause' : finished ? 'Try again' : msLeft < DURATION ? 'Resume' : 'Start speaking'}
                  </button>
                  <button
                    type="button"
                    onClick={resetTimer}
                    aria-label="Reset the timer"
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#E0B070]/50 hover:bg-white/10"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-4 text-[11px] leading-relaxed text-[#C9BFC8]">
                  Speak to the camera, a mirror, or an empty room. The point is to hear yourself out loud.
                </p>
                <p className="sr-only" role="status" aria-live="polite">
                  {finished ? 'Time is up. Sixty seconds complete.' : ''}
                </p>
              </div>
            </PeacefulReveal>

            <PeacefulReveal delay={0.12}>
              <div className="mt-4 rounded-3xl border border-[#D852CE]/30 bg-gradient-to-br from-[#D852CE]/20 via-transparent to-[#E0B070]/10 p-5 sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#EBC28D]">
                  Want a coach’s ear?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#E4DCE3]">
                  Bring your sixty seconds to a free consultation. We will tell you exactly what to work on next.
                </p>
                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onOpenEnquire('One-on-One Mentorship with Chandni Galagali')}
                    className="group inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#1A161E] shadow-sm transition-colors hover:bg-[#F9E1F6]"
                  >
                    Book a free consultation
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </button>
                  <a
                    href="https://wa.me/918754829969?text=Hi%20Chandni's%20Academy%2C%20I%20tried%20the%2060-second%20stage%20and%20would%20like%20some%20feedback."
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <MessageCircle className="h-4 w-4 text-[#EBC28D]" /> Ask on WhatsApp
                  </a>
                </div>
              </div>
            </PeacefulReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
