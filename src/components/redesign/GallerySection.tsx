import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Camera,
  Users,
  Sparkles,
  MessageCircle,
  Mic,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Building2,
  Coffee,
} from 'lucide-react'
import { FloatingBubble3D } from './FloatingBubble3D'
import { PeacefulReveal } from './MotionPrimitives'
import { useFocusTrap } from '../ui/useFocusTrap'

type Category = 'Workshops' | 'Stage' | 'Community' | 'Corporate'

type Moment = {
  id: string
  title: string
  tag: Category
  word: string
  desc: string
  detail: string
  icon: React.ElementType
  gradient: string
  art: number
  /** Optional real photograph. Drop a file in /public/gallery and set the path here. */
  image?: string
  imagePosition?: string
}

// Real photos can be added later without a redesign: add `image: '/gallery/photo.jpg'`
// to any moment below. The brand artwork stays as the automatic fallback.
const MOMENTS: Moment[] = [
  {
    id: 'm1',
    title: 'Interactive Spoken English Labs',
    tag: 'Workshops',
    word: 'fluency',
    desc: 'Small groups in spontaneous dialogue, pronunciation refinement and thought-to-speech flow.',
    detail:
      'Cohorts of 6–10 practise real conversations with live correction. Drills move from warm-up prompts to unscripted dialogue, so fluency becomes instinct rather than performance.',
    icon: MessageCircle,
    gradient: 'linear-gradient(135deg,#B93BB0 0%,#D852CE 60%,#EBC28D 100%)',
    art: 0,
    image: '/images/workshop-spoken-english.jpg',
    imagePosition: 'object-[50%_30%]',
  },
  {
    id: 'm2',
    title: 'Stage & Keynote Presentation Drills',
    tag: 'Stage',
    word: 'presence',
    desc: 'Posture, microphone technique and narrative storytelling in an encouraging room.',
    detail:
      'Learners rehearse with a microphone, timed structure and live audience feedback. We work on openings, transitions, pauses and Q&A until stage nerves settle into presence.',
    icon: Mic,
    gradient: 'linear-gradient(135deg,#1A161E 0%,#B93BB0 65%,#D852CE 100%)',
    art: 1,
    image: '/images/stage-public-speaking.jpg',
    imagePosition: 'object-[50%_14%]',
  },
  {
    id: 'm3',
    title: 'Executive Corporate Communication',
    tag: 'Corporate',
    word: 'impact',
    desc: 'Simulations of boardroom meetings, client presentations and stakeholder negotiations.',
    detail:
      'Executive labs model high-stakes situations: leadership updates, difficult stakeholders and negotiation. Teams leave with shared language and repeatable communication habits.',
    icon: Building2,
    gradient: 'linear-gradient(135deg,#C9964F 0%,#E0B070 55%,#F4C9F1 100%)',
    art: 2,
    image: '/images/corporate-executive.jpg',
    imagePosition: 'object-[48%_26%]',
  },
  {
    id: 'm4',
    title: 'Beyond Words Community Meetups',
    tag: 'Community',
    word: 'connection',
    desc: 'An open gathering for conversational ease, peer networking and thoughtful discussion.',
    detail:
      'Our community initiative brings learners and curious minds together for relaxed conversation, themed discussions and networking — the opposite of a classroom.',
    icon: Sparkles,
    gradient: 'linear-gradient(135deg,#D852CE 0%,#F4C9F1 60%,#FDF6F7 100%)',
    art: 3,
    image: '/images/community-beyond-words.jpg',
    imagePosition: 'object-[50%_40%]',
  },
  {
    id: 'm5',
    title: 'One-to-One Mentorship Sessions',
    tag: 'Workshops',
    word: 'attention',
    desc: 'Focused, private coaching shaped entirely around your voice and your goals.',
    detail:
      'A dedicated session for personalised feedback: your specific speech patterns, your interview, your presentation. Every minute is built around one learner.',
    icon: Coffee,
    gradient: 'linear-gradient(135deg,#FAEBDD 0%,#E0B070 55%,#C9964F 100%)',
    art: 4,
    image: '/images/founder-mentor.jpg',
    imagePosition: 'object-[50%_20%]',
  },
  {
    id: 'm6',
    title: 'Small Cohorts, Real Practice',
    tag: 'Community',
    word: 'belonging',
    desc: 'A warm room where hesitation is acknowledged and mistakes become milestones.',
    detail:
      'Batch sizes stay deliberately small so everyone gets spotlight time. The culture is simple: respect, practice, honest feedback and encouragement.',
    icon: Users,
    gradient: 'linear-gradient(135deg,#F9E1F6 0%,#D852CE 60%,#B93BB0 100%)',
    art: 5,
    image: '/images/hero-coaching.jpg',
    imagePosition: 'object-[50%_30%]',
  },
]

const FILTERS = ['All', 'Workshops', 'Stage', 'Community', 'Corporate'] as const

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const [activeId, setActiveId] = useState<string | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  const list = filter === 'All' ? MOMENTS : MOMENTS.filter((m) => m.tag === filter)
  const activeIndex = activeId ? list.findIndex((m) => m.id === activeId) : -1
  const active = activeIndex >= 0 ? list[activeIndex] : null
  const isOpen = Boolean(active)

  useFocusTrap(isOpen, dialogRef)

  const close = useCallback(() => setActiveId(null), [])
  const prev = useCallback(() => {
    setActiveId((id) => {
      const i = list.findIndex((m) => m.id === id)
      if (i < 0) return id
      return list[(i - 1 + list.length) % list.length].id
    })
  }, [list])
  const next = useCallback(() => {
    setActiveId((id) => {
      const i = list.findIndex((m) => m.id === id)
      if (i < 0) return id
      return list[(i + 1) % list.length].id
    })
  }, [list])

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.body.style.overflow = 'hidden'
    document.body.dataset.overlay = 'open'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      delete document.body.dataset.overlay
      window.removeEventListener('keydown', onKey)
    }
  }, [active, close, prev, next])

  return (
    <section id="gallery" className="section-shell border-t border-[#DFC9BE]/70 bg-transparent">
      <div className="pointer-events-none absolute top-16 right-10 z-0 hidden md:block">
        <FloatingBubble3D size={90} variant="amber" driftY={16} driftX={6} duration={7.8} showPulseCore />
      </div>
      <div className="pointer-events-none absolute top-36 left-8 z-0 hidden lg:block">
        <FloatingBubble3D size={52} variant="amber" driftY={13} driftX={5} duration={7.4} delay={0.4} />
      </div>
      <div className="pointer-events-none absolute bottom-14 left-12 z-0 hidden lg:block">
        <FloatingBubble3D size={62} variant="amber" driftY={12} driftX={-4} duration={8.1} delay={0.7} />
      </div>
      <div className="pointer-events-none absolute top-8 right-3 z-0 md:hidden">
        <FloatingBubble3D size={38} variant="amber" driftY={10} driftX={4} duration={7.2} opacity={0.85} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PeacefulReveal className="mx-auto mb-8 max-w-3xl text-center sm:mb-12">
          <div className="eyebrow mb-4">
            <Camera className="h-3.5 w-3.5 text-[#C9964F]" />
            <span>Inside the academy</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#1A161E] sm:text-4xl md:text-5xl">
            Life at <span className="gradient-text">Chandni’s Academy</span>
          </h2>
          <p className="text-sm leading-relaxed text-[#6F6470] sm:text-lg">
            A glimpse into our workshops, stage drills and community gatherings in HSR Layout.
          </p>
        </PeacefulReveal>

        {/* Filters */}
        <PeacefulReveal delay={0.06} className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => {
                setFilter(f)
                setActiveId(null)
              }}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                filter === f
                  ? 'border-[#D852CE] bg-[#D852CE] text-white shadow-md shadow-[#D852CE]/25'
                  : 'border-[#EEE0E8] bg-white text-[#6F6470] hover:border-[#D852CE]/40 hover:text-[#B93BB0]'
              }`}
            >
              {f}
            </button>
          ))}
        </PeacefulReveal>

        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((m) => {
              const Icon = m.icon
              return (
                <motion.article
                  layout
                  key={m.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-3xl border border-white/60 shadow-sm"
                  onClick={() => setActiveId(m.id)}
                >
                  <div className="absolute inset-0" style={{ background: m.gradient }} />
                  <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.3)_1px,transparent_1px)] [background-size:36px_36px]" />

                  <div className="absolute inset-0 overflow-hidden">
                    {m.image ? (
                      <img
                        src={m.image}
                        alt={m.title}
                        className={`absolute inset-0 h-full w-full object-cover ${m.imagePosition ?? 'object-center'} transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
                      />
                    ) : (
                      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.05]">
                        <MomentArt art={m.art} />
                      </div>
                    )}
                  </div>

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A161E]/85 via-[#1A161E]/25 to-transparent" />

                  <span className="pointer-events-none absolute bottom-4 right-5 select-none font-serif text-5xl italic leading-none text-white/15 sm:text-6xl">
                    {m.word}
                  </span>

                  <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-white/35 bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                        {m.tag}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-all duration-300 group-hover:bg-white group-hover:text-[#B93BB0]">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>

                    <div>
                      <h3 className="mb-1 text-lg font-bold leading-snug text-white sm:text-xl">{m.title}</h3>
                      <p className="max-w-[26ch] text-[11px] leading-relaxed text-white/80 sm:text-xs">{m.desc}</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                        View moment <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/20 transition-all duration-300 group-hover:ring-2 group-hover:ring-[#E0B070]/70" />

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setActiveId(m.id)
                    }}
                    aria-label={`View moment: ${m.title}`}
                    className="absolute inset-0 z-10 cursor-pointer rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D852CE]"
                  />
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        <p className="mt-6 text-center text-xs text-[#6F6470]">
          Inside Chandni’s Academy • HSR Layout, Bengaluru — click any photograph to explore session details.
        </p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={close}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-[#1A161E]/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <motion.div
              ref={dialogRef}
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) next()
                else if (info.offset.x > 70) prev()
              }}
              className="relative w-full max-w-2xl cursor-grab overflow-hidden rounded-3xl border border-white/20 bg-[#FDF6F7] shadow-2xl active:cursor-grabbing"
            >
              <button
                onClick={close}
                aria-label="Close"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1A161E] shadow-sm transition-colors hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative h-56 overflow-hidden sm:h-64" style={{ background: active.gradient }}>
                {active.image ? (
                  <img
                    src={active.image}
                    alt={active.title}
                    className={`absolute inset-0 h-full w-full object-cover ${active.imagePosition ?? 'object-center'}`}
                  />
                ) : (
                  <MomentArt art={active.art} />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A161E]/70 via-[#1A161E]/10 to-[#1A161E]/25" />
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <span className="w-fit rounded-full border border-white/35 bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                    {active.tag}
                  </span>
                  <span className="pointer-events-none select-none font-serif text-6xl italic leading-none text-white/20">
                    {active.word}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="mb-2 text-xl font-bold text-[#1A161E] sm:text-2xl">{active.title}</h3>
                <p className="mb-5 text-sm leading-relaxed text-[#6F6470]">{active.detail}</p>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href="#contact"
                    onClick={close}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D852CE] to-[#B93BB0] px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
                  >
                    Book a campus visit <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={prev}
                      aria-label="Previous moment"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EEE0E8] bg-white text-[#1A161E] hover:border-[#D852CE]/40 hover:text-[#B93BB0]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <span className="text-xs font-medium text-[#6F6470]">
                      {activeIndex + 1} / {list.length}
                    </span>
                    <button
                      onClick={next}
                      aria-label="Next moment"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EEE0E8] bg-white text-[#1A161E] hover:border-[#D852CE]/40 hover:text-[#B93BB0]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/** Original abstract art for each gallery moment. */
const MomentArt: React.FC<{ art: number }> = ({ art }) => {
  if (art === 0) {
    return (
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(130,150)">
          {[20, 44, 70, 44, 20].map((h, i) => (
            <rect key={i} x={i * 22} y={-h / 2} width="10" height={h} rx="5" fill="rgba(255,255,255,0.4)" />
          ))}
        </g>
        <path d="M250,90 q40,-30 80,0 q30,26 0,52 l-34,22 v-30" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
      </svg>
    )
  }
  if (art === 1) {
    return (
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <path d="M200,-20 L80,300 L320,300 Z" fill="rgba(255,255,255,0.12)" />
        <circle cx="200" cy="150" r="56" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
        <circle cx="200" cy="150" r="86" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" strokeDasharray="4 8" />
        <g transform="translate(200,140)">
          <rect x="-8" y="-26" width="16" height="30" rx="8" fill="rgba(255,255,255,0.7)" />
          <path d="M-16,-2 a16,16 0 0 0 32,0" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2" />
          <line x1="0" y1="14" x2="0" y2="28" stroke="rgba(255,255,255,0.7)" strokeWidth="2" />
        </g>
      </svg>
    )
  }
  if (art === 2) {
    return (
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3, 4].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={150 + col * 40}
              y={70 + row * 34}
              width="24"
              height="18"
              rx="4"
              fill="rgba(255,255,255,0.32)"
              opacity={0.4 + row * 0.15}
            />
          )),
        )}
        <path d="M60,220 L60,150 L110,150 L110,105 L160,105 L160,60" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    )
  }
  if (art === 3) {
    return (
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        {[
          [120, 90],
          [250, 70],
          [300, 180],
          [180, 210],
          [90, 190],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="10" fill="rgba(255,255,255,0.55)" />
            <circle cx={x} cy={y} r="20" fill="none" stroke="rgba(255,255,255,0.22)" />
          </g>
        ))}
        <path d="M120,90 L250,70 L300,180 L180,210 L90,190 Z" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
      </svg>
    )
  }
  if (art === 4) {
    return (
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <circle cx="150" cy="150" r="46" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
        <circle cx="250" cy="150" r="46" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
        <path d="M196,150 L204,150" stroke="rgba(255,255,255,0.7)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="150" cy="140" r="10" fill="rgba(255,255,255,0.5)" />
        <circle cx="250" cy="140" r="10" fill="rgba(255,255,255,0.5)" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <path d="M40,260 L40,40 M360,260 L360,40 M40,260 L360,260" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
      <path d="M100,260 L100,120 L160,120 L160,260 M200,260 L200,90 L260,90 L260,260 M300,260 L300,150 L340,150 L340,260" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
      <circle cx="320" cy="70" r="16" fill="rgba(255,255,255,0.25)" />
    </svg>
  )
}
