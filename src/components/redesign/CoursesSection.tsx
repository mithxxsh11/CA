import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, ArrowUpRight, CheckCircle, Clock, MapPin, ChevronDown, MessageCircle, Sparkles } from 'lucide-react'
import { FloatingBubble3D } from './FloatingBubble3D'
import { PeacefulReveal, StaggerGrid, StaggerCard } from './MotionPrimitives'
import { SeahorseMascot } from './SeahorseMascot'

interface CoursesSectionProps {
  onOpenEnquire: (courseTitle?: string) => void
}

interface CourseItem {
  id: string
  number: string
  title: string
  category: string
  format: string
  level: string
  batch: string
  description: string
  highlights: string[]
  curriculum: string[]
  badgeTone: 'purple' | 'gold' | 'plum'
  image: string
  imagePosition: string
  imageAlt: string
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ onOpenEnquire }) => {
  const [openId, setOpenId] = useState<string | null>(null)

  const courses: CourseItem[] = [
    {
      id: 'spoken-english',
      number: '01',
      title: 'Spoken English & Communication Mastery',
      category: 'Communication & fluency',
      format: 'In-person & online cohorts',
      level: 'Beginner → Advanced',
      batch: '6–10 learners',
      description:
        'Transform spoken English into natural, fluent, articulate expression. Build sentence structure, conversational ease and clear diction.',
      highlights: [
        'Spoken fluency & pronunciation clarity',
        'Natural thought-to-speech flow',
        'Everyday conversational drills',
      ],
      curriculum: [
        'Everyday conversation frameworks',
        'Pronunciation & clarity drills',
        'Vocabulary in real context',
        'Voice, tone & pacing control',
        'Live role-play practice',
      ],
      badgeTone: 'gold',
      image: '/images/workshop-spoken-english.jpg',
      imagePosition: 'object-[50%_30%]',
      imageAlt: 'Small interactive spoken English workshop cohort at Chandni’s Academy',
    },
    {
      id: 'personality-dev',
      number: '02',
      title: 'Personality & Confidence Development',
      category: 'Mindset & presence',
      format: 'Experiential intensive',
      level: 'All levels',
      batch: '6–10 learners',
      description:
        'Overcome hesitation and social self-doubt. Cultivate compelling body language, commanding voice modulation and authentic personal poise.',
      highlights: [
        'Overcoming social & stage fear',
        'Eye contact, posture & body language',
        'Assertive self-expression & poise',
      ],
      curriculum: [
        'Self-awareness & confidence foundations',
        'Body language & eye contact',
        'Voice projection & pace',
        'Social ease & small talk',
        'Staying grounded under pressure',
      ],
      badgeTone: 'purple',
      image: '/images/hero-coaching.jpg',
      imagePosition: 'object-[50%_38%]',
      imageAlt: 'Mentor guiding personality and confidence skills in Bengaluru',
    },
    {
      id: 'public-speaking',
      number: '03',
      title: 'Public Speaking & Presentation Skills',
      category: 'Stage & keynote',
      format: 'Weekend masterclass series',
      level: 'Intermediate → Advanced',
      batch: '6–10 learners',
      description:
        'Conquer stage fright and captivate audiences. Master persuasive speechwriting, dynamic keynote delivery and spontaneous Q&A handling.',
      highlights: [
        'Keynote & stage presentation frameworks',
        'Persuasive storytelling & audience engagement',
        'Impromptu speaking with calm composure',
      ],
      curriculum: [
        'Speech structure & storytelling',
        'Slide & visual storytelling',
        'Stage movement & microphone technique',
        'Handling Q&A with composure',
        'Impromptu speaking practice',
      ],
      badgeTone: 'plum',
      image: '/images/stage-public-speaking.jpg',
      imagePosition: 'object-[50%_15%]',
      imageAlt: 'Speaker practicing microphone presentation skills on stage',
    },
    {
      id: 'corporate-training',
      number: '04',
      title: 'Corporate & Executive Communication',
      category: 'Executive & leadership',
      format: 'Executive labs & workshops',
      level: 'Professionals & teams',
      batch: 'Custom groups',
      description:
        'Elevate executive communication for boardroom impact. Master high-stakes negotiations, leadership updates and cross-functional alignment.',
      highlights: [
        'Executive presence in boardrooms',
        'High-stakes interview preparation',
        'Diplomatic negotiation & team alignment',
      ],
      curriculum: [
        'Executive presence & gravitas',
        'Meeting facilitation & updates',
        'Negotiation & persuasion',
        'Client & stakeholder communication',
        'Cross-team alignment',
      ],
      badgeTone: 'gold',
      image: '/images/corporate-executive.jpg',
      imagePosition: 'object-[48%_26%]',
      imageAlt: 'Corporate team participating in executive leadership communication training',
    },
  ]

  const badgeClasses: Record<CourseItem['badgeTone'], string> = {
    purple: 'bg-[#F9E1F6] text-[#B93BB0] border-[#F4C9F1]',
    gold: 'bg-[#FAEBDD] text-[#A9743A] border-[#E0B070]/45',
    plum: 'bg-[#1A161E] text-[#F4C9F1] border-[#1A161E]',
  }

  return (
    <section id="courses" className="section-shell border-t border-[#DFC9BE]/70 bg-white/20">
      <div className="pointer-events-none absolute top-14 right-10 z-0 hidden md:block">
        <FloatingBubble3D size={92} variant="amber" driftY={16} driftX={6} duration={7.8} showPulseCore />
      </div>
      <div className="pointer-events-none absolute bottom-16 left-8 z-0 hidden md:block">
        <FloatingBubble3D size={66} variant="amber" driftY={15} driftX={-6} duration={8.5} delay={0.4} />
      </div>
      <div className="pointer-events-none absolute top-8 right-3 z-0 md:hidden">
        <FloatingBubble3D size={42} variant="amber" driftY={10} driftX={4} duration={7} opacity={0.85} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PeacefulReveal className="mx-auto mb-10 max-w-3xl text-center sm:mb-16">
          <div className="eyebrow mb-4">
            <BookOpen className="h-3.5 w-3.5 text-[#C9964F]" />
            <span>Learning pathways</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#1A161E] sm:text-4xl md:text-5xl">
            Explore What You Can Learn
          </h2>
          <p className="text-sm leading-relaxed text-[#6F6470] sm:text-lg">
            Designed to help you grow, express and lead with purpose — with a practice-first curriculum.
          </p>
        </PeacefulReveal>

        <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 sm:gap-8" staggerDelay={0.08}>
          {courses.map((course) => {
            const isOpen = openId === course.id
            return (
              <StaggerCard key={course.id}>
                <div className="card-hover-effect group flex h-full flex-col overflow-hidden rounded-3xl border border-[#EEE0E8] bg-white">
                  {/* Real Editorial Photograph Header */}
                  <div className="relative h-48 shrink-0 overflow-hidden bg-[#FAEBDD] sm:h-56">
                    <img
                      src={course.image}
                      alt={course.imageAlt}
                      className={`h-full w-full object-cover ${course.imagePosition} transition-transform duration-700 ease-out group-hover:scale-105`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A161E]/80 via-[#1A161E]/15 to-black/15" />

                    <span className="absolute left-5 top-5 rounded-full border border-white/35 bg-[#1A161E]/45 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                      {course.category}
                    </span>

                    <span className="absolute right-5 top-4 font-serif text-5xl italic leading-none text-white/35 sm:text-6xl">
                      {course.number}
                    </span>

                    <div className="absolute bottom-4 left-5 right-5 flex items-center gap-2 text-[11px] font-semibold tracking-wide text-white/95">
                      <MapPin className="h-3.5 w-3.5 text-[#E0B070]" />
                      <span>{course.format}</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${badgeClasses[course.badgeTone]}`}>
                        {course.badgeTone === 'gold' ? '★ Popular' : 'Cohort'}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-[#6F6470]">
                        <Clock className="h-3 w-3 text-[#C9964F]" /> {course.batch} • {course.level}
                      </span>
                    </div>

                    <h3 className="mb-2.5 text-xl font-bold leading-snug text-[#1A161E] sm:text-2xl">{course.title}</h3>
                    <p className="mb-4 text-sm leading-relaxed text-[#6F6470]">{course.description}</p>

                    <div className="mb-5 space-y-2">
                      {course.highlights.map((h) => (
                        <div key={h} className="flex items-center gap-2 text-xs text-[#1A161E] sm:text-sm">
                          <CheckCircle className="h-4 w-4 shrink-0 text-[#B93BB0]" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Curriculum accordion */}
                    <div className="mt-auto">
                      <button
                        onClick={() => setOpenId(isOpen ? null : course.id)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#EEE0E8] bg-[#FDF6F7] px-3.5 py-2.5 text-left text-xs font-semibold text-[#1A161E] transition-colors hover:border-[#D852CE]/35 hover:bg-[#F9E1F6]/40"
                      >
                        <span className="flex items-center gap-1.5">
                          <Sparkles className="h-3.5 w-3.5 text-[#C9964F]" />
                          What you’ll cover
                        </span>
                        <ChevronDown className={`h-4 w-4 text-[#6F6470] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="grid grid-cols-1 gap-1.5 px-1 pb-1 pt-3 text-xs text-[#6F6470] sm:grid-cols-2">
                              {course.curriculum.map((c) => (
                                <li key={c} className="flex items-start gap-1.5">
                                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#E0B070]" />
                                  {c}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EEE0E8] pt-4">
                      <a
                        href={`https://wa.me/918754829969?text=${encodeURIComponent(
                          `Hi Chandni's Academy, I would like to know more about ${course.title}.`,
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex min-h-10 items-center gap-1 text-[11px] font-medium text-[#6F6470] transition-colors hover:text-[#0f8b54]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" /> Ask on WhatsApp
                      </a>
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onOpenEnquire(course.title)}
                        className="group/btn inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D852CE] to-[#B93BB0] px-5 py-2.5 text-xs font-semibold text-white shadow-sm shadow-[#D852CE]/25 transition-shadow hover:shadow-md hover:shadow-[#D852CE]/35 sm:text-sm"
                      >
                        Enquire now
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </StaggerCard>
            )
          })}
        </StaggerGrid>

        {/* Interactive Echo Course Guide Banner */}
        <PeacefulReveal delay={0.12} className="mt-10 sm:mt-12">
          <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 rounded-3xl border border-[#E6CFC5] bg-white/95 p-5 text-center shadow-xs sm:flex-row sm:px-7 sm:py-5 sm:text-left">
            <div className="flex items-center gap-3.5">
              <div className="shrink-0">
                <SeahorseMascot size={58} />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#C9964F]">
                  Ask Echo • Free Guidance
                </p>
                <p className="text-sm font-semibold text-[#1A161E] sm:text-base">
                  Not sure which batch fits your goals? Get a 1-on-1 recommendation.
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenEnquire('Course Recommendation')}
              className="shrink-0 rounded-full bg-gradient-to-r from-[#E0B070] to-[#C9964F] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              Help me choose
            </motion.button>
          </div>
        </PeacefulReveal>
      </div>
    </section>
  )
}
