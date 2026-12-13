import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { HelpCircle, MessageCircle, Phone, Minus, Plus, ArrowUpRight } from 'lucide-react'
import { FloatingBubble3D } from './FloatingBubble3D'
import { PeacefulReveal } from './MotionPrimitives'

const FAQS = [
  {
    q: 'Where is Chandni’s Academy located?',
    a: 'We are in HSR Layout, Bengaluru, Karnataka. Learners can join in person at the academy or attend live online sessions from anywhere in India.',
  },
  {
    q: 'What programmes does Chandni’s Academy offer?',
    a: 'Four core tracks: Spoken English & Communication Mastery, Personality & Confidence Development, Public Speaking & Presentation Skills, and Corporate & Executive Communication. One-on-one mentorship is also available.',
  },
  {
    q: 'How do I book a consultation?',
    a: 'Call or WhatsApp +91 87548 29969, email webmaster@chandnisacademy.com, or submit the enquiry form on this page. We’ll reply with the next available slot.',
  },
  {
    q: 'How large are the batches?',
    a: 'Batches are intentionally kept small so every learner gets speaking time, personal drills and direct feedback in each session.',
  },
]

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="section-shell relative border-t border-[#EEE0E8]/70 bg-white grain">
      <div className="pointer-events-none absolute -right-20 top-24 z-0 hidden md:block">
        <FloatingBubble3D size={72} variant="amber" driftY={14} driftX={-5} duration={8} />
      </div>
      <div className="pointer-events-none absolute -left-16 bottom-16 z-0 hidden lg:block">
        <FloatingBubble3D size={48} variant="pearl" driftY={10} driftX={4} duration={7} delay={0.4} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left: heading + direct help */}
          <PeacefulReveal>
            <div className="eyebrow mb-4">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Questions, answered</span>
            </div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#1A161E] sm:text-4xl md:text-5xl">
              Everything you might be <span className="gradient-text">wondering</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#6F6470] sm:text-base">
              A few clear answers before you take the first step. If your question isn’t here, our team is one message
              away.
            </p>

            <div className="mt-7 overflow-hidden rounded-3xl border border-[#EEE0E8] bg-[#FDF6F7] p-5 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9964F]">Still unsure?</p>
              <p className="mt-2 text-sm leading-relaxed text-[#6F6470]">
                Tell us where you are today and we’ll suggest the right starting point — no pressure, no commitment.
              </p>
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href="https://wa.me/918754829969?text=Hi%20Chandni's%20Academy%2C%20I%20have%20a%20question%20about%20your%20programmes."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#20bd5a]"
                >
                  <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
                </a>
                <a
                  href="tel:+918754829969"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#EEE0E8] bg-white px-5 py-2.5 text-sm font-semibold text-[#1A161E] transition-colors hover:border-[#D852CE]/40 hover:bg-[#F9E1F6]/50"
                >
                  <Phone className="h-4 w-4 text-[#B93BB0]" /> Call us
                </a>
              </div>
              <a
                href="#contact"
                className="mt-3 inline-flex min-h-11 items-center gap-1 py-2 text-xs font-semibold text-[#B93BB0] transition-colors hover:text-[#8F2A88]"
              >
                Or send a detailed enquiry <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </PeacefulReveal>

          {/* Right: accordion */}
          <PeacefulReveal delay={0.1} className="flex flex-col gap-3">
            {FAQS.map((faq, i) => {
              const isOpen = openIndex === i
              return (
                <div
                  key={faq.q}
                  className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-300 ${
                    isOpen
                      ? 'border-[#D852CE]/35 shadow-[0_24px_50px_-36px_rgba(216,82,206,0.55)]'
                      : 'border-[#EEE0E8] hover:border-[#E0B070]/50'
                  }`}
                >
                  <h3>
                    <button
                      id={`faq-question-${i}`}
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${i}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="text-sm font-semibold leading-snug text-[#1A161E] sm:text-base">{faq.q}</span>
                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                          isOpen ? 'bg-[#D852CE] text-white' : 'bg-[#F9E1F6] text-[#B93BB0]'
                        }`}
                      >
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                  </h3>
                  <motion.div
                    key="answer"
                    id={`faq-answer-${i}`}
                    role="region"
                    aria-labelledby={`faq-question-${i}`}
                    aria-hidden={!isOpen}
                    initial={false}
                    animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 pr-12 text-sm leading-relaxed text-[#6F6470] sm:px-6 sm:pb-6 sm:pr-16">
                      {faq.a}
                    </p>
                  </motion.div>                </div>
              )
            })}
          </PeacefulReveal>
        </div>
      </div>
    </section>
  )
}
