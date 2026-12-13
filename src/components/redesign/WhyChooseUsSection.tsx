import React from 'react'
import { motion } from 'framer-motion'
import { Award, UserCheck, Mic2, Heart, TrendingUp, Users, ArrowUpRight } from 'lucide-react'
import { FloatingBubble3D } from './FloatingBubble3D'
import { PeacefulReveal, StaggerGrid, StaggerCard } from './MotionPrimitives'
import { SeahorseMascot } from './SeahorseMascot'

export const WhyChooseUsSection: React.FC = () => {
  const features = [
    {
      icon: Award,
      title: 'Experienced direct mentorship',
      description:
        'Personal guidance and constructive feedback directly from founder Chandni Galagali throughout your journey.',
      accent: 'purple',
    },
    {
      icon: UserCheck,
      title: 'Student-focused learning',
      description:
        'Personalised coaching tailored to your speaking pace, professional background and transformation goals.',
      accent: 'gold',
    },
    {
      icon: Mic2,
      title: 'Practical, real-world drills',
      description:
        '80% speaking practice, 20% theory — spontaneous drills, mock interviews and live boardroom simulations.',
      accent: 'purple',
    },
    {
      icon: Heart,
      title: 'Safe & encouraging space',
      description:
        'A warm, non-judgmental room where hesitation is acknowledged and mistakes become learning milestones.',
      accent: 'gold',
    },
    {
      icon: TrendingUp,
      title: 'Measurable confidence growth',
      description:
        'Tangible progress in thought-to-speech fluency, pronunciation clarity and assertive body language.',
      accent: 'purple',
    },
    {
      icon: Users,
      title: 'Small interactive cohorts',
      description:
        'Strictly limited batch sizes so every learner gets spotlight time, personal drills and real feedback.',
      accent: 'gold',
    },
  ]

  const steps = [
    { k: 'Diagnose', v: 'We map your current speaking patterns and goals.' },
    { k: 'Drill', v: 'Guided practice in real situations, with feedback.' },
    { k: 'Deliver', v: 'You speak, present and lead with calm confidence.' },
  ]

  return (
    <section id="why-us" className="section-shell border-t border-[#DFC9BE]/70 bg-transparent">
      <div className="pointer-events-none absolute top-16 right-8 z-0 hidden md:block">
        <FloatingBubble3D size={90} variant="amber" driftY={16} driftX={6} duration={7.6} showPulseCore />
      </div>
      <div className="pointer-events-none absolute top-36 left-8 z-0 hidden lg:block">
        <FloatingBubble3D size={46} variant="amber" driftY={12} driftX={-4} duration={6.8} delay={0.6} />
      </div>
      <div className="pointer-events-none absolute bottom-20 left-10 z-0 hidden md:block">
        <FloatingBubble3D size={62} variant="amber" driftY={13} driftX={-5} duration={8.4} delay={0.5} />
      </div>
      <div className="pointer-events-none absolute top-8 right-3 z-0 md:hidden">
        <FloatingBubble3D size={38} variant="amber" driftY={10} driftX={4} duration={7} opacity={0.85} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PeacefulReveal className="mx-auto mb-10 max-w-3xl text-center sm:mb-16">
          <div className="eyebrow mb-4">
            <span>Our core advantage</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#1A161E] sm:text-4xl md:text-5xl">
            Why Choose <span className="gradient-text">Chandni’s Academy?</span>
          </h2>
          <p className="text-sm leading-relaxed text-[#6F6470] sm:text-lg">
            A safe, encouraging space dedicated to your personal, spoken and professional evolution.
          </p>
        </PeacefulReveal>

        <StaggerGrid className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 sm:gap-6" staggerDelay={0.07}>
          {features.map((item, idx) => {
            const Icon = item.icon
            const isGold = item.accent === 'gold'
            return (
              <StaggerCard key={item.title}>
                <div className="card-hover-effect group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#EEE0E8] bg-white p-6 sm:p-7">
                  <span className="absolute right-5 top-5 font-serif text-4xl italic leading-none text-[#EEE0E8] transition-colors duration-300 group-hover:text-[#F4C9F1]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div
                    className={`mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${
                      isGold
                        ? 'bg-gradient-to-tr from-[#E0B070] to-[#C9964F] text-white shadow-md shadow-[#E0B070]/30'
                        : 'bg-gradient-to-tr from-[#D852CE] to-[#B93BB0] text-white shadow-md shadow-[#D852CE]/25'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mb-2.5 pr-8 text-lg font-bold text-[#1A161E] sm:text-xl">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#6F6470]">{item.description}</p>

                  <span className={`mt-5 h-px w-10 transition-all duration-300 group-hover:w-16 ${isGold ? 'bg-[#E0B070]' : 'bg-[#D852CE]'}`} />
                </div>
              </StaggerCard>
            )
          })}
        </StaggerGrid>

        {/* Method band */}
        <PeacefulReveal delay={0.12} className="mt-10 sm:mt-14">
          <div className="relative overflow-hidden rounded-3xl border border-[#EEE0E8] bg-white p-6 shadow-[0_30px_70px_-50px_rgba(26,22,30,0.5)] sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#F9E1F6]/70 blur-2xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.05fr_1.4fr] lg:items-center">
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9964F]">The method</p>
                <h3 className="text-2xl font-bold tracking-tight text-[#1A161E] sm:text-3xl">
                  Practice-first, theory-second.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6F6470]">
                  Every session is built around speaking out loud. You learn by doing — with focused feedback after
                  each attempt.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAEBDD] px-3 py-1 text-xs font-semibold text-[#A9743A]">
                    80% practice
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9E1F6] px-3 py-1 text-xs font-semibold text-[#B93BB0]">
                    20% theory
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6F6470]">
                    <SeahorseMascot size={32} decorative /> Practice makes instinct
                  </span>
                </div>
              </div>

              <div>
                <div className="mb-5 h-2.5 overflow-hidden rounded-full bg-[#F9E1F6]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '80%' }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[#D852CE] to-[#E0B070]"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {steps.map((s, i) => (
                    <div key={s.k} className="relative rounded-2xl border border-[#EEE0E8] bg-[#FDF6F7] p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1A161E] text-[10px] font-bold text-white">
                          {i + 1}
                        </span>
                        {i < 2 && <ArrowUpRight className="h-3.5 w-3.5 text-[#E0B070]" />}
                      </div>
                      <p className="text-sm font-bold text-[#1A161E]">{s.k}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#6F6470]">{s.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </PeacefulReveal>
      </div>
    </section>
  )
}
