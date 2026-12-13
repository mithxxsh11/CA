import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, MessageCircle, Star, Users, CheckCircle2, MapPin, Sparkles } from 'lucide-react'
import { FloatingBubble3D } from './FloatingBubble3D'
import { SeahorseMascot } from './SeahorseMascot'
import { CountUp } from '../ui/CountUp'
import { Magnetic } from '../ui/Magnetic'

interface HeroSectionProps {
  onOpenEnquire: (courseTitle?: string) => void
}

const SERENE_EASE = [0.22, 1, 0.36, 1] as const
const ROTATING_WORDS = ['clarity', 'confidence', 'presence', 'influence']

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: SERENE_EASE } },
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenEnquire }) => {
  const [wordIndex, setWordIndex] = useState(0)
  const [echoTipIdx, setEchoTipIdx] = useState(0)
  const ECHO_TIPS = ['Hi, I’m Echo! 🐚', 'Tap to explore ↓', 'Speak with calm poise ✨']

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setWordIndex((i) => (i + 1) % ROTATING_WORDS.length), 2400)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section id="home" className="relative overflow-hidden bg-hero-glow pt-28 pb-14 sm:pt-36 sm:pb-20">
      {/* Ambient brand light */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="aurora-blob absolute -top-40 left-1/2 h-[420px] w-[620px] max-w-[120vw] -translate-x-1/2 rounded-full opacity-30" />
        <div className="animate-soft-breath absolute -left-24 top-40 h-72 w-72 rounded-full bg-[#D852CE]/10 blur-3xl" />
        <div className="absolute -right-20 top-24 h-80 w-80 rounded-full bg-[#E0B070]/20 blur-3xl" />
      </div>

      {/* Subtle 3D glass spheres */}
      <div className="pointer-events-none absolute top-28 right-[5%] z-0 hidden lg:block">
        <FloatingBubble3D size={84} variant="amber" driftY={16} driftX={7} duration={7.5} showPulseCore />
      </div>
      <div className="pointer-events-none absolute bottom-24 left-[3%] z-0 hidden lg:block">
        <FloatingBubble3D size={60} variant="amber" driftY={13} driftX={-5} duration={8.2} delay={0.5} />
      </div>
      <div className="pointer-events-none absolute top-20 right-3 z-0 sm:hidden">
        <FloatingBubble3D size={42} variant="amber" driftY={10} driftX={4} duration={6.8} opacity={0.88} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* Copy */}
          <motion.div variants={container} initial="hidden" animate="visible" className="text-center lg:text-left">
            <motion.div variants={item} className="mb-5 flex justify-center lg:justify-start">
              <span className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#D852CE]/25 bg-white/85 px-3 py-1.5 text-[11px] font-medium text-[#6F6470] shadow-[0_10px_30px_-18px_rgba(216,82,206,0.5)] backdrop-blur-sm sm:text-xs">
                <span className="rounded-full bg-gradient-to-r from-[#E0B070] to-[#C9964F] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  New Cohort
                </span>
                <span className="flex items-center gap-1 font-semibold text-[#B93BB0]">
                  <MapPin className="h-3 w-3 text-[#C9964F]" /> HSR Layout, Bengaluru
                </span>
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="text-[2.5rem] font-bold leading-[1.06] tracking-tight text-[#1A161E] sm:text-6xl lg:text-[4.15rem]"
            >
              Learn Today.
              <br />
              <span className="gradient-text">Lead Tomorrow.</span>
            </motion.h1>

            <motion.div
              variants={item}
              className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-base font-semibold text-[#1A161E]/90 sm:text-xl lg:justify-start"
            >
              <span>Speak with</span>
              <span className="relative inline-flex min-w-[7.5rem] items-baseline justify-center overflow-hidden text-left lg:justify-start">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROTATING_WORDS[wordIndex]}
                    initial={{ y: '90%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: '-90%', opacity: 0 }}
                    transition={{ duration: 0.4, ease: SERENE_EASE }}
                    className="bg-gradient-to-r from-[#D852CE] to-[#C9964F] bg-clip-text text-transparent"
                  >
                    {ROTATING_WORDS[wordIndex]}.
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            <motion.p variants={item} className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#6F6470] sm:text-base lg:mx-0">
              Where excellence meets expression — personalised coaching in spoken English, communication and leadership,
              built for real rooms and real opportunities.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
            >
              <Magnetic className="w-full sm:w-auto">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href="#courses"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D852CE] to-[#B93BB0] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#D852CE]/25 transition-shadow hover:shadow-xl hover:shadow-[#D852CE]/35 sm:w-auto"
                >
                  Explore Courses
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.a>
              </Magnetic>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenEnquire('Mentorship Consultation')}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#E0B070]/60 bg-white/90 px-7 py-3.5 text-sm font-semibold text-[#1A161E] shadow-sm backdrop-blur-sm transition-colors hover:border-[#E0B070] hover:bg-[#FAEBDD]/60"
              >
                <MessageCircle className="h-4 w-4 text-[#C9964F] transition-transform group-hover:scale-110" />
                Book a Free Consultation
              </motion.button>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-6 flex flex-col items-center gap-3 text-xs text-[#6F6470] sm:flex-row sm:gap-4 lg:justify-start"
            >
              <div className="flex -space-x-2.5">
                {[
                  { i: 'RS', c: 'from-[#D852CE] to-[#B93BB0]' },
                  { i: 'PP', c: 'from-[#E0B070] to-[#C9964F]' },
                  { i: 'AK', c: 'from-[#B93BB0] to-[#D852CE]' },
                  { i: 'SR', c: 'from-[#C9964F] to-[#E0B070]' },
                ].map((a) => (
                  <span
                    key={a.i}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br ${a.c} text-[10px] font-bold text-white shadow-sm`}
                  >
                    {a.i}
                  </span>
                ))}
              </div>
              <p className="flex items-center gap-1.5">
                <span className="flex text-[#E0B070]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </span>
                <span className="font-semibold text-[#1A161E]">4.9/5</span> from 500+ learners in Bengaluru
              </p>
            </motion.div>
          </motion.div>

          {/* Real Editorial Coaching Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: SERENE_EASE }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative aspect-[4/5] max-h-[520px] w-full overflow-hidden rounded-[2rem] border-2 border-white bg-[#FAEBDD] shadow-[0_36px_85px_-35px_rgba(185,59,176,0.38)] sm:rounded-[2.5rem]">
              <img
                src="/images/hero-coaching.jpg"
                alt="Chandni's Academy mentor coaching adult learners in HSR Layout, Bengaluru"
                className="h-full w-full object-cover object-[50%_25%]"
              />
              {/* Soft editorial bottom scrim */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A161E]/65 via-transparent to-black/10" />

              {/* Clean bottom session caption */}
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/25 bg-white/90 px-4 py-3 shadow-md backdrop-blur-md sm:inset-x-5 sm:bottom-5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#D852CE]" />
                    <span className="font-semibold text-[#1A161E]">Small interactive cohorts</span>
                  </div>
                  <span className="rounded-full bg-[#FAEBDD] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#A9743A]">
                    In-Person &amp; Online
                  </span>
                </div>
              </div>
            </div>

            {/* Subtle floating learners badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-2 top-8 hidden items-center gap-3 rounded-2xl border border-white bg-white/95 px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(26,22,30,0.35)] backdrop-blur-sm sm:flex sm:-left-6"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FAEBDD] text-[#C9964F]">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <p className="text-base font-bold leading-none text-[#1A161E]">500+</p>
                <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-[#6F6470]">Learners mentored</p>
              </div>
            </motion.div>

            {/* Interactive Echo the Seahorse — Chandni's Academy Mascot */}
            <motion.button
              type="button"
              onClick={() => setEchoTipIdx((prev) => (prev + 1) % ECHO_TIPS.length)}
              whileHover={{ scale: 1.08, rotate: -4 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Interact with Echo, Chandni's Academy mascot"
              className="group absolute -bottom-5 -right-2 z-20 flex flex-col items-center sm:-bottom-6 sm:-right-5 cursor-pointer focus:outline-none"
            >
              <span className="mb-1 rounded-full border border-[#E6CFC5] bg-white/95 px-3 py-1 text-[10px] font-semibold text-[#A52ABF] shadow-sm backdrop-blur-sm transition-all duration-300">
                {ECHO_TIPS[echoTipIdx]}
              </span>
              <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-2 border-white bg-[#F4E2DA]/95 p-1.5 shadow-[0_18px_38px_-14px_rgba(165,42,191,0.4)] backdrop-blur-sm">
                <SeahorseMascot size={66} />
              </div>
              <span className="-mt-2.5 rounded-full border border-[#E6CFC5] bg-white px-2.5 py-0.5 font-serif text-[11px] font-semibold italic text-[#A52ABF] shadow-xs">
                Echo
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* Clean Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: SERENE_EASE }}
          className="mt-12 grid grid-cols-2 gap-3 rounded-3xl border border-[#EEE0E8] bg-white/80 p-3 shadow-[0_24px_60px_-40px_rgba(26,22,30,0.35)] backdrop-blur-sm sm:mt-16 sm:grid-cols-4 sm:gap-0 sm:p-0"
        >
          {[
            { icon: Users, value: <CountUp value={500} suffix="+" />, label: 'Students mentored' },
            { icon: Star, value: <CountUp value={4.9} decimals={1} />, label: 'Learner rating', accent: true },
            { icon: CheckCircle2, value: <CountUp value={100} suffix="%" />, label: 'Practical drills' },
            { icon: Sparkles, value: <span>1:1</span>, label: 'Direct mentorship' },
          ].map((s, i) => {
            const Icon = s.icon
            return (
              <div
                key={s.label}
                className={`flex flex-col items-center justify-center gap-1 rounded-2xl px-3 py-4 text-center sm:rounded-none sm:py-6 ${
                  i !== 0 ? 'sm:border-l sm:border-[#EEE0E8]' : ''
                }`}
              >
                <div className={`flex items-center gap-1.5 text-xl font-bold sm:text-2xl ${s.accent ? 'text-[#C9964F]' : 'text-[#B93BB0]'}`}>
                  <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${s.accent ? 'fill-current' : 'text-[#E0B070]'}`} />
                  <span>{s.value}</span>
                </div>
                <p className="text-[11px] font-medium text-[#6F6470] sm:text-xs">{s.label}</p>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
