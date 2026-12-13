import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Compass,
  GraduationCap,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Target,
  Users,
} from 'lucide-react'
import { FloatingBubble3D } from './FloatingBubble3D'
import { PeacefulReveal } from './MotionPrimitives'

type CourseKey = 'spoken' | 'personality' | 'public' | 'corporate'

interface Option {
  label: string
  desc: string
  scores: Partial<Record<CourseKey, number>>
}

interface Question {
  question: string
  hint: string
  options: Option[]
}

const COURSE_ORDER: CourseKey[] = ['spoken', 'personality', 'public', 'corporate']

const RESULTS: Record<CourseKey, { title: string; blurb: string; level: string; format: string }> = {
  spoken: {
    title: 'Spoken English & Communication Mastery',
    blurb:
      'You want English to feel natural rather than rehearsed. This programme builds fluency, pronunciation and the confidence to think and speak at the same time.',
    level: 'Beginner → Advanced',
    format: 'Small-group cohorts',
  },
  personality: {
    title: 'Personality & Confidence Development',
    blurb:
      'Your next step is inner ease: owning a room without overthinking it. Expect body-language work, voice work and real practice in a safe, encouraging space.',
    level: 'All levels',
    format: 'Experiential intensive',
  },
  public: {
    title: 'Public Speaking & Presentation Skills',
    blurb:
      'You are ready to be heard by an audience. This track focuses on structure, storytelling, stage presence and staying calm through live questions.',
    level: 'Intermediate → Advanced',
    format: 'Weekend masterclasses',
  },
  corporate: {
    title: 'Corporate & Executive Communication',
    blurb:
      'You communicate for work and want more influence. This programme sharpens executive presence, stakeholder conversations and high-stakes negotiation.',
    level: 'Professionals & teams',
    format: 'Executive labs',
  },
}

const QUESTIONS: Question[] = [
  {
    question: 'What would you most like to improve first?',
    hint: 'Pick the one that feels most urgent today.',
    options: [
      {
        label: 'Everyday fluency',
        desc: 'Speak English naturally, without translating in my head',
        scores: { spoken: 2 },
      },
      {
        label: 'Confidence',
        desc: 'Feel at ease in social settings and unfamiliar rooms',
        scores: { personality: 2 },
      },
      {
        label: 'Stage presence',
        desc: 'Present, perform and hold an audience',
        scores: { public: 2 },
      },
      {
        label: 'Professional impact',
        desc: 'Lead meetings, clients and difficult conversations',
        scores: { corporate: 2 },
      },
    ],
  },
  {
    question: 'Where will you use this skill most?',
    hint: 'Think about the room you want to walk into next.',
    options: [
      {
        label: 'Interviews & campus',
        desc: 'Placements, group discussions, first impressions',
        scores: { spoken: 1, personality: 1 },
      },
      {
        label: 'Everyday conversations',
        desc: 'Friends, family, travel and small talk',
        scores: { spoken: 2 },
      },
      {
        label: 'Stage & events',
        desc: 'Talks, toasts, panels and public moments',
        scores: { public: 2 },
      },
      {
        label: 'Boardroom & clients',
        desc: 'Updates, pitches, negotiations and team leadership',
        scores: { corporate: 2 },
      },
    ],
  },
  {
    question: 'How do you prefer to learn?',
    hint: 'All formats include live practice and direct feedback.',
    options: [
      {
        label: 'Small-group drills',
        desc: 'Learn alongside a close-knit cohort',
        scores: { spoken: 1, personality: 1 },
      },
      {
        label: 'A weekend intensive',
        desc: 'Focused, high-energy sessions around a stage goal',
        scores: { public: 2 },
      },
      {
        label: 'An executive lab',
        desc: 'Practical work tied to my professional role',
        scores: { corporate: 2 },
      },
      {
        label: 'One-to-one focus',
        desc: 'A plan built entirely around me',
        scores: { personality: 1, public: 1, corporate: 1 },
      },
    ],
  },
  {
    question: 'When would you like to start?',
    hint: 'This just helps us suggest a realistic next step.',
    options: [
      { label: 'This month', desc: 'I am ready to begin soon', scores: {} },
      { label: 'Next month', desc: 'I want to plan a little first', scores: {} },
      { label: 'Just exploring', desc: 'I am gathering information for now', scores: {} },
    ],
  },
]

const computeResult = (answers: (number | null)[]): CourseKey => {
  const totals: Record<CourseKey, number> = { spoken: 0, personality: 0, public: 0, corporate: 0 }

  answers.forEach((optionIndex, questionIndex) => {
    if (optionIndex === null) return
    const option = QUESTIONS[questionIndex]?.options[optionIndex]
    if (!option) return
    ;(Object.keys(option.scores) as CourseKey[]).forEach((key) => {
      totals[key] += option.scores[key] ?? 0
    })
  })

  return COURSE_ORDER.reduce((best, key) => (totals[key] > totals[best] ? key : best), COURSE_ORDER[0])
}

interface CourseFinderSectionProps {
  onOpenEnquire: (courseTitle?: string) => void
}

export const CourseFinderSection: React.FC<CourseFinderSectionProps> = ({ onOpenEnquire }) => {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() => QUESTIONS.map(() => null))
  const [showResult, setShowResult] = useState(false)
  const [resultKey, setResultKey] = useState<CourseKey>('spoken')
  const resultHeadingRef = useRef<HTMLHeadingElement>(null)
  const startRef = useRef<HTMLButtonElement>(null)

  const question = QUESTIONS[step]
  const selected = answers[step]

  const choose = (optionIndex: number) => {
    setAnswers((prev) => prev.map((value, index) => (index === step ? optionIndex : value)))
  }

  const goNext = () => {
    if (selected === null) return
    if (step === QUESTIONS.length - 1) {
      setResultKey(computeResult(answers))
      setShowResult(true)
    } else {
      setStep((value) => value + 1)
    }
  }

  const restart = () => {
    setAnswers(QUESTIONS.map(() => null))
    setStep(0)
    setShowResult(false)
    requestAnimationFrame(() => startRef.current?.focus())
  }

  useEffect(() => {
    if (showResult) {
      requestAnimationFrame(() => resultHeadingRef.current?.focus())
    }
  }, [showResult])

  const result = RESULTS[resultKey]
  const startAnswer = answers[QUESTIONS.length - 1]

  return (
    <section id="course-finder" className="section-shell relative border-t border-[#EEE0E8]/70 bg-white grain">
      <div className="pointer-events-none absolute -right-24 top-24 z-0 hidden md:block">
        <FloatingBubble3D size={96} variant="amber" driftY={16} driftX={-6} duration={8} showPulseCore />
      </div>
      <div className="pointer-events-none absolute -left-14 bottom-20 z-0 hidden lg:block">
        <FloatingBubble3D size={58} variant="pearl" driftY={12} driftX={5} duration={7.4} delay={0.5} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-14">
          {/* Intro */}
          <PeacefulReveal className="lg:sticky lg:top-28">
            <div className="eyebrow mb-4">
              <Compass className="h-3.5 w-3.5 text-[#C9964F]" />
              <span>Guided match</span>
            </div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#1A161E] sm:text-4xl md:text-5xl">
              Not sure which <span className="gradient-text">programme fits?</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#6F6470] sm:text-base">
              Answer four quick questions and we will point you to the learning track that matches your goal — no
              sign-up, no pressure.
            </p>

            <ul className="mt-7 space-y-3">
              {[
                { icon: Clock3, text: 'Takes about two minutes' },
                { icon: Target, text: 'Based on your goal, not a sales script' },
                { icon: Users, text: 'Grounded in how our cohorts actually work' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.text} className="flex items-center gap-3 text-sm text-[#1A161E]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F9E1F6] text-[#B93BB0]">
                      <Icon className="h-4 w-4" />
                    </span>
                    {item.text}
                  </li>
                )
              })}
            </ul>

            <div className="mt-8 rounded-2xl border border-[#EEE0E8] bg-[#FDF6F7] p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9964F]">Prefer a conversation?</p>
              <p className="mt-2 text-sm leading-relaxed text-[#6F6470]">
                Tell us where you are today and we will suggest a starting point in a short WhatsApp chat.
              </p>
              <a
                href="https://wa.me/918754829969?text=Hi%20Chandni's%20Academy%2C%20I%20am%20not%20sure%20which%20programme%20is%20right%20for%20me.%20Can%20you%20help%3F"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#20bd5a]"
              >
                <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
              </a>
            </div>
          </PeacefulReveal>

          {/* Interactive card */}
          <PeacefulReveal delay={0.08}>
            <div className="overflow-hidden rounded-3xl border border-[#EEE0E8] bg-white shadow-[0_30px_70px_-48px_rgba(26,22,30,0.55)]">
              <div className="flex items-center justify-between gap-3 border-b border-[#EEE0E8] bg-[#FDF6F7] px-5 py-4 sm:px-8">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B93BB0]">
                  <Sparkles className="h-3.5 w-3.5 text-[#C9964F]" />
                  Course finder
                </div>
                {!showResult && (
                  <span className="text-[11px] font-semibold text-[#6F6470]">
                    Step {step + 1} of {QUESTIONS.length}
                  </span>
                )}
              </div>

              {!showResult && (
                <div className="h-1 w-full bg-[#F4C9F1]/40" aria-hidden="true">
                  <motion.div
                    className="h-full rounded-r-full bg-gradient-to-r from-[#D852CE] to-[#E0B070]"
                    animate={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              )}

              <div className="p-5 sm:p-8">
                <AnimatePresence mode="wait" initial={false}>
                  {showResult ? (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      role="status"
                      aria-live="polite"
                    >
                      <div className="mb-5 flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D852CE] to-[#B93BB0] text-white shadow-md shadow-[#D852CE]/25">
                          <GraduationCap className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C9964F]">
                            Your strongest match
                          </p>
                          <p className="text-xs text-[#6F6470]">Based on your four answers</p>
                        </div>
                      </div>

                      <h3
                        ref={resultHeadingRef}
                        tabIndex={-1}
                        className="text-2xl font-bold leading-snug tracking-tight text-[#1A161E] outline-none sm:text-3xl"
                      >
                        {result.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#6F6470] sm:text-base">{result.blurb}</p>

                      <div className="mt-6 grid grid-cols-2 gap-2.5">
                        <div className="rounded-xl border border-[#EEE0E8] bg-[#FDF6F7] px-3.5 py-3">
                          <p className="text-[9px] font-bold uppercase tracking-wider text-[#6F6470]">Level</p>
                          <p className="mt-0.5 text-xs font-bold text-[#1A161E]">{result.level}</p>
                        </div>
                        <div className="rounded-xl border border-[#EEE0E8] bg-[#FDF6F7] px-3.5 py-3">
                          <p className="text-[9px] font-bold uppercase tracking-wider text-[#6F6470]">Format</p>
                          <p className="mt-0.5 text-xs font-bold text-[#1A161E]">{result.format}</p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[11px] text-[#6F6470]">
                        <span className="font-semibold text-[#1A161E]">Your answers:</span>
                        {answers.map((optionIndex, index) => {
                          if (optionIndex === null) return null
                          return (
                            <span
                              key={`${index}-${optionIndex}`}
                              className="rounded-full border border-[#F4C9F1] bg-[#F9E1F6]/60 px-2.5 py-1 font-medium text-[#8F2A88]"
                            >
                              {QUESTIONS[index].options[optionIndex].label}
                            </span>
                          )
                        })}
                        {startAnswer !== null && (
                          <span className="rounded-full border border-[#E0B070]/45 bg-[#FAEBDD] px-2.5 py-1 font-medium text-[#A9743A]">
                            {QUESTIONS[QUESTIONS.length - 1].options[startAnswer].label}
                          </span>
                        )}
                      </div>

                      <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                        <button
                          type="button"
                          onClick={() => onOpenEnquire(result.title)}
                          className="group inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D852CE] to-[#B93BB0] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#D852CE]/25 transition-shadow hover:shadow-lg hover:shadow-[#D852CE]/35"
                        >
                          Enquire about this programme
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </button>
                        <button
                          type="button"
                          onClick={restart}
                          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#EEE0E8] bg-white px-5 py-3 text-sm font-semibold text-[#1A161E] transition-colors hover:border-[#D852CE]/40 hover:bg-[#F9E1F6]/40"
                        >
                          <RotateCcw className="h-4 w-4 text-[#B93BB0]" /> Start again
                        </button>
                      </div>

                      <p className="mt-4 text-[11px] leading-relaxed text-[#6F6470]">
                        Not quite right?{' '}
                        <a href="#courses" className="font-semibold text-[#B93BB0] underline underline-offset-2">
                          Explore all four programmes
                        </a>{' '}
                        or ask us to tailor a path.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <fieldset>
                        <legend className="text-lg font-bold leading-snug text-[#1A161E] sm:text-xl">
                          {question.question}
                        </legend>
                        <p className="mt-1 text-xs text-[#6F6470] sm:text-sm">{question.hint}</p>

                        <div className="mt-5 space-y-2.5">
                          {question.options.map((option, optionIndex) => {
                            const isSelected = selected === optionIndex
                            return (
                              <button
                                key={option.label}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => choose(optionIndex)}
                                className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200 sm:p-4 ${
                                  isSelected
                                    ? 'border-[#D852CE] bg-[#F9E1F6]/55 shadow-sm'
                                    : 'border-[#EEE0E8] bg-white hover:border-[#D852CE]/35 hover:bg-[#FDF6F7]'
                                }`}
                              >
                                <span
                                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-colors ${
                                    isSelected
                                      ? 'border-[#D852CE] bg-[#D852CE] text-white'
                                      : 'border-[#EEE0E8] bg-[#FDF6F7] text-[#6F6470]'
                                  }`}
                                >
                                  {isSelected ? <Check className="h-3.5 w-3.5" /> : String.fromCharCode(65 + optionIndex)}
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-sm font-semibold text-[#1A161E]">{option.label}</span>
                                  <span className="mt-0.5 block text-xs leading-relaxed text-[#6F6470]">
                                    {option.desc}
                                  </span>
                                </span>
                              </button>
                            )
                          })}
                        </div>
                      </fieldset>

                      <div className="mt-6 flex items-center justify-between gap-3">
                        <button
                          ref={step === 0 ? startRef : undefined}
                          type="button"
                          onClick={() => setStep((value) => Math.max(0, value - 1))}
                          disabled={step === 0}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#EEE0E8] bg-white px-4 py-2.5 text-sm font-semibold text-[#1A161E] transition-colors hover:border-[#D852CE]/35 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <ArrowLeft className="h-4 w-4" /> Back
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          disabled={selected === null}
                          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#D852CE] to-[#B93BB0] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#D852CE]/25 transition-all hover:shadow-lg hover:shadow-[#D852CE]/35 disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
                        >
                          {step === QUESTIONS.length - 1 ? 'See my match' : 'Next question'}
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </PeacefulReveal>
        </div>
      </div>
    </section>
  )
}
