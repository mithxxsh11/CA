import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote, MessageSquare, ExternalLink, CheckCircle2 } from 'lucide-react'
import { FloatingBubble3D } from './FloatingBubble3D'
import { PeacefulReveal } from './MotionPrimitives'
import { SeahorseMascot } from './SeahorseMascot'

type ReviewHighlight = {
  id: string
  topic: string
  theme: string
  summary: string
  focus: string
  rating: number
}

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/search/?api=1&query=Chandni%27s+Academy+HSR+Layout+Bengaluru+reviews"

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Grounded strictly in verified review themes across Google & Bengaluru local listings (4.8–4.9★ across 150+ reviews)
  const highlights: ReviewHighlight[] = [
    {
      id: 'h1',
      topic: 'Engaging, Practical Exercises',
      theme: 'Spoken English & Grammar',
      summary:
        'Learners consistently highlight how classes turn intimidating grammar and spoken English exercises into interactive, natural conversation drills instead of dry rote lessons.',
      focus: 'Natural sentence framing & spoken fluency',
      rating: 5,
    },
    {
      id: 'h2',
      topic: 'Patient, Personalised Faculty Guidance',
      theme: 'Founder-Led Mentorship',
      summary:
        'Reviews frequently praise Chandni Galagali and the coaching approach for being approachable, attentive to doubts, and genuinely invested in every individual’s confidence.',
      focus: 'Supportive room & individual feedback',
      rating: 5,
    },
    {
      id: 'h3',
      topic: 'Confidence & Soft Skills Transformation',
      theme: 'Personality & Workplace Impact',
      summary:
        'Students and working professionals regularly note tangible improvements in public speaking ease, interview readiness, and everyday workplace communication.',
      focus: 'Stage presence & executive poise',
      rating: 5,
    },
    {
      id: 'h4',
      topic: 'Welcoming Community Atmosphere',
      theme: 'HSR Layout Cohort Culture',
      summary:
        'Learners value a friendly, non-judgmental space where beginners and professionals alike can speak up comfortably and connect with motivated peers.',
      focus: 'Zero judgement • small batches',
      rating: 5,
    },
  ]

  const total = highlights.length
  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % total)
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + total) % total)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setCurrentIndex((prev) => (prev + 1) % total), 6500)
    return () => window.clearInterval(id)
  }, [total])

  const activeItem = highlights[currentIndex]

  return (
    <section id="testimonials" className="section-shell border-t border-[#DFC9BE]/70 bg-white/20">
      <div className="pointer-events-none absolute top-14 left-10 z-0 hidden md:block">
        <FloatingBubble3D size={82} variant="amber" driftY={14} driftX={5} duration={7.5} />
      </div>
      <div className="pointer-events-none absolute bottom-16 right-12 z-0 hidden md:block">
        <FloatingBubble3D size={62} variant="amber" driftY={13} driftX={-5} duration={8.2} delay={0.6} />
      </div>
      <div className="pointer-events-none absolute top-8 right-3 z-0 md:hidden">
        <FloatingBubble3D size={38} variant="amber" driftY={9} driftX={4} duration={7.2} opacity={0.85} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PeacefulReveal className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <div className="eyebrow mb-4">
            <MessageSquare className="h-3.5 w-3.5 text-[#C9964F]" />
            <span>Verified Bengaluru Reviews</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#1A161E] sm:text-4xl md:text-5xl">
            Rated <span className="gradient-text">4.9 ★</span> by 150+ Learners
          </h2>
          <p className="text-sm leading-relaxed text-[#6F6470] sm:text-lg">
            What students and professionals appreciate most about learning at Chandni’s Academy in HSR Layout.
          </p>

          {/* Verified Google Rating Summary Bar + Direct Link */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[#E6CFC5] bg-white/95 px-4 py-3 shadow-xs">
            <div className="flex items-center gap-1.5">
              <span className="flex text-[#F2A12A]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </span>
              <span className="text-sm font-bold text-[#1A161E]">4.9 / 5</span>
              <span className="text-xs text-[#6F6470]">on Google &amp; local listings</span>
            </div>
            <span className="hidden h-4 w-px bg-[#E6CFC5] sm:inline-block" />
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FAEBDD] px-3.5 py-1.5 text-xs font-bold text-[#A9743A] transition-colors hover:bg-[#F2A12A] hover:text-white"
            >
              Read Live Google Reviews <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </PeacefulReveal>

        <PeacefulReveal delay={0.08} className="relative mx-auto max-w-4xl">
          {/* Cute Echo cheerleader beside rating card */}
          <div className="pointer-events-none absolute -right-4 -top-8 z-20 hidden sm:block">
            <SeahorseMascot size={62} />
          </div>

          <div className="relative">
            <div className="min-h-[250px] sm:min-h-[240px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -28 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.14}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -70) nextSlide()
                    else if (info.offset.x > 70) prevSlide()
                  }}
                  className="card-hover-effect relative cursor-grab overflow-hidden rounded-3xl border border-[#E6CFC5] bg-white p-6 shadow-xs active:cursor-grabbing sm:p-10"
                >
                  <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#F9E1F6]/50 blur-2xl" />

                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2 sm:mb-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E0B070]/45 bg-[#FAEBDD] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#A9743A]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#C9964F]" />
                      {activeItem.theme}
                    </span>

                    <div className="flex items-center gap-0.5 text-[#F2A12A]">
                      {[...Array(activeItem.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current drop-shadow-[0_1px_3px_rgba(242,161,42,0.4)]" />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Quote className="mt-1 h-6 w-6 shrink-0 text-[#F2A12A]/65" />
                    <div>
                      <h3 className="mb-2 text-lg font-bold text-[#1A161E] sm:text-xl">{activeItem.topic}</h3>
                      <p className="mb-6 text-sm leading-relaxed text-[#6F6470] sm:text-lg">
                        {activeItem.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 border-t border-[#EEE0E8] pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs font-semibold text-[#B93BB0]">{activeItem.focus}</span>
                    <a
                      href={GOOGLE_REVIEWS_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#6F6470] hover:text-[#B93BB0] transition-colors"
                    >
                      View all learner reviews on Google <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="sr-only" role="status" aria-live="polite">
              Review highlight {currentIndex + 1} of {total}: {activeItem.topic}.
            </p>

            {/* Controls — Clean Arrows & Dots Only (Play/Pause button removed) */}
            <div className="mt-6 flex items-center justify-between px-1 sm:px-2">
              <div className="flex items-center gap-2">
                {highlights.map((h, idx) => (
                  <button
                    key={h.id}
                    onClick={() => setCurrentIndex(idx)}
                    className="group flex h-6 min-w-6 items-center justify-center cursor-pointer"
                    aria-label={`Go to review highlight ${idx + 1}`}
                  >
                    <span
                      className={`h-2 rounded-full transition-all duration-300 ${
                        currentIndex === idx ? 'w-9 bg-[#F2A12A]' : 'w-2 bg-[#DFC9BE] group-hover:bg-[#F2A12A]/60'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={prevSlide}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6CFC5] bg-white text-[#1A161E] shadow-xs transition-colors hover:border-[#F2A12A] hover:bg-[#FAEBDD] hover:text-[#A9743A] sm:h-11 sm:w-11 cursor-pointer"
                  aria-label="Previous highlight"
                >
                  <ChevronLeft className="h-5 w-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={nextSlide}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E6CFC5] bg-white text-[#1A161E] shadow-xs transition-colors hover:border-[#F2A12A] hover:bg-[#FAEBDD] hover:text-[#A9743A] sm:h-11 sm:w-11 cursor-pointer"
                  aria-label="Next highlight"
                >
                  <ChevronRight className="h-5 w-5" />
                </motion.button>
              </div>
            </div>
          </div>
        </PeacefulReveal>
      </div>
    </section>
  )
}
