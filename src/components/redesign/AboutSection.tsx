import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Check, Quote, ArrowRight, Mic, Heart, Target } from 'lucide-react'
import { FloatingBubble3D } from './FloatingBubble3D'
import { PeacefulReveal, StaggerGrid, StaggerCard } from './MotionPrimitives'
import { EchoNote } from './EchoNote'

interface AboutSectionProps {
  onOpenEnquire: (courseTitle?: string) => void
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenEnquire }) => {
  const values = [
    'Clarity of Thought & Articulation',
    'Safe, Non-Judgmental Practice Space',
    'Direct Mentorship with Founder',
    'Personalised Feedback in Every Session',
  ]

  return (
    <section id="about" className="section-shell border-t border-[#DFC9BE]/70 bg-transparent">
      <div className="pointer-events-none absolute top-10 right-4 z-0 lg:hidden">
        <FloatingBubble3D size={40} variant="amber" driftY={10} driftX={4} duration={7.2} opacity={0.85} />
      </div>
      <div className="pointer-events-none absolute top-16 left-6 hidden lg:block">
        <FloatingBubble3D size={66} variant="amber" driftY={15} driftX={5} duration={8} />
      </div>
      <div className="pointer-events-none absolute bottom-14 right-10 hidden lg:block">
        <FloatingBubble3D size={34} variant="pearl" driftY={11} driftX={-4} duration={7} delay={0.7} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PeacefulReveal className="mx-auto mb-10 max-w-3xl text-center sm:mb-16">
          <div className="eyebrow mb-4">
            <Sparkles className="h-3.5 w-3.5 text-[#C9964F]" />
            <span>About Chandni’s Academy</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#1A161E] sm:text-4xl md:text-5xl">
            More Than Learning. <span className="gradient-text">A Place to Grow.</span>
          </h2>
          <p className="text-sm leading-relaxed text-[#6F6470] sm:text-lg">
            Founded to bridge the gap between human potential and genuine real-world expression in Bengaluru.
          </p>
        </PeacefulReveal>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Narrative */}
          <PeacefulReveal delay={0.08} className="flex flex-col gap-6 lg:col-span-7">
            <div>
              <h3 className="mb-3 text-xl font-bold text-[#1A161E] sm:text-2xl">Our educational philosophy</h3>
              <p className="mb-4 text-sm leading-relaxed text-[#6F6470] sm:text-base">
                Communication is far more than vocabulary and grammar. It is about organising thoughts under
                pressure, developing genuine self-belief, and articulating ideas with warmth, poise and purpose.
              </p>
              <p className="text-sm leading-relaxed text-[#6F6470] sm:text-base">
                Whether you are a student preparing for placements, a professional seeking boardroom visibility,
                or someone overcoming lifelong stage fright — our experiential curriculum turns hesitation into
                instinctive confidence.
              </p>
            </div>

            <StaggerGrid className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2 sm:gap-3.5" staggerDelay={0.07}>
              {values.map((v, idx) => (
                <StaggerCard key={v}>
                  <div className="card-hover-effect flex items-center gap-2.5 rounded-xl border border-[#EEE0E8] bg-white p-3.5 shadow-xs">
                    <div
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        idx % 2 === 1 ? 'bg-[#FAEBDD] text-[#A9743A]' : 'bg-[#F9E1F6] text-[#B93BB0]'
                      }`}
                    >
                      <Check className="h-3 w-3 stroke-[3]" />
                    </div>
                    <span className="text-xs font-medium text-[#1A161E] sm:text-sm">{v}</span>
                  </div>
                </StaggerCard>
              ))}
            </StaggerGrid>

            <EchoNote />

            <div className="flex flex-wrap items-center gap-4 pt-2 sm:pt-3">
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenEnquire('Mentorship Consultation')}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D852CE] to-[#B93BB0] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#D852CE]/25 transition-shadow hover:shadow-lg hover:shadow-[#D852CE]/35 sm:w-auto sm:py-3 cursor-pointer"
              >
                Schedule a consultation
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>
              <span className="flex items-center gap-2 text-xs font-medium text-[#6F6470]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E0B070]" />
                Founder-led mentorship, HSR Layout
              </span>
            </div>
          </PeacefulReveal>

          {/* Founder Showcase Card with Portrait Photography */}
          <PeacefulReveal delay={0.14} className="relative lg:col-span-5">
            <div className="pointer-events-none absolute -right-5 -top-8 z-0 hidden sm:block">
              <FloatingBubble3D size={86} variant="amber" driftY={14} driftX={5} duration={7.2} />
            </div>
            <div className="pointer-events-none absolute -bottom-6 -left-6 z-0 hidden sm:block">
              <FloatingBubble3D size={50} variant="amber" driftY={12} driftX={-5} duration={8.6} delay={0.5} />
            </div>

            <div className="card-hover-effect relative z-10 overflow-hidden rounded-3xl border border-[#F4C9F1] bg-gradient-to-br from-white via-[#FDF6F7] to-[#F9E1F6]/40 p-6 shadow-sm sm:p-8">
              <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#F9E1F6]/60 blur-2xl" />

              <div className="relative flex items-center gap-4">
                <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-2xl border-2 border-[#F4C9F1] bg-white p-1.5 shadow-[0_14px_28px_-12px_rgba(185,59,176,0.45)]">
                  <img
                    src="/logos/badge-256.png"
                    alt="Chandni Galagali — Founder & Lead Mentor, Chandni's Academy"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-[#E0B070] shadow-xs">
                    <Mic className="h-2.5 w-2.5 text-white" />
                  </span>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#1A161E] sm:text-xl">CHANDNI GALAGALI</h4>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B93BB0]">
                    Founder &amp; Lead Mentor
                  </p>
                  <p className="text-xs text-[#6F6470]">Chandni’s Academy • HSR Layout</p>
                </div>
              </div>

              <div className="relative mt-6 mb-6 rounded-2xl border border-[#EEE0E8] bg-white/95 p-5 shadow-xs">
                <Quote className="mb-2 h-6 w-6 text-[#E0B070]" />
                <p className="text-xs italic leading-relaxed text-[#1A161E] sm:text-sm">
                  “Communication is not merely about speaking English. It is about expressing ideas, developing
                  self-belief, building meaningful relationships, and becoming an impactful individual.”
                </p>
                <p className="mt-3 font-serif text-2xl italic leading-none text-[#B93BB0]">Chandni</p>
              </div>

              <div className="relative mb-5 grid grid-cols-3 gap-2 text-center">
                {[
                  { icon: Target, k: '4.9/5', v: 'Rating' },
                  { icon: Heart, k: '500+', v: 'Learners' },
                  { icon: Mic, k: '1:1', v: 'Mentorship' },
                ].map((s) => {
                  const Icon = s.icon
                  return (
                    <div key={s.v} className="rounded-xl border border-[#EEE0E8] bg-white px-2 py-2.5">
                      <Icon className="mx-auto mb-1 h-3.5 w-3.5 text-[#C9964F]" />
                      <p className="text-sm font-bold leading-none text-[#1A161E]">{s.k}</p>
                      <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-[#6F6470]">{s.v}</p>
                    </div>
                  )
                })}
              </div>

              <div className="relative flex flex-wrap items-center gap-2 text-xs font-medium text-[#6F6470]">
                <span className="rounded-full border border-[#EEE0E8] bg-white px-3 py-1">📍 HSR Layout</span>
                <span className="rounded-full border border-[#EEE0E8] bg-white px-3 py-1">👥 Small cohorts</span>
                <span className="rounded-full border border-[#E0B070]/45 bg-[#FAEBDD] px-3 py-1 font-semibold text-[#A9743A]">
                  🎙️ Live drills
                </span>
              </div>
            </div>
          </PeacefulReveal>
        </div>
      </div>
    </section>
  )
}
