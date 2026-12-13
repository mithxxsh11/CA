import React, { useEffect, useState } from 'react'

const CHAPTERS = [
  { id: 'home', label: 'Introduction', number: '01' },
  { id: 'about', label: 'About the academy', number: '02' },
  { id: 'courses', label: 'Programmes', number: '03' },
  { id: 'course-finder', label: 'Find your programme', number: '04' },
  { id: 'why-us', label: 'Why us', number: '05' },
  { id: 'practice', label: '60-second stage', number: '06' },
  { id: 'testimonials', label: 'Learner stories', number: '07' },
  { id: 'gallery', label: 'Inside the academy', number: '08' },
  { id: 'faq', label: 'Questions', number: '09' },
  { id: 'contact', label: 'Get in touch', number: '10' },
]

/**
 * Desktop-only chapter rail. A quiet editorial way to move through the page
 * without competing with the sticky navigation.
 */
export const ChapterRail: React.FC = () => {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = CHAPTERS.map((chapter) => document.getElementById(chapter.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    )
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) setActive(visible[0].target.id)
      },
      { rootMargin: '-42% 0px -50% 0px', threshold: [0, 0.2, 0.5, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const goTo = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <aside aria-label="Page chapters" className="fixed left-3 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
      <div className="relative">
        <span aria-hidden="true" className="absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-[#EEE0E8]" />
        <ul className="relative flex flex-col gap-0.5">
          {CHAPTERS.map((chapter) => {
            const isActive = active === chapter.id
            return (
              <li key={chapter.id}>
                <button
                  type="button"
                  onClick={() => goTo(chapter.id)}
                  aria-label={`${chapter.number} — ${chapter.label}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="group relative flex h-8 w-8 items-center justify-center"
                >
                  <span
                    className={`rounded-full transition-all duration-300 ${
                      isActive
                        ? 'h-5 w-2 bg-[#D852CE] shadow-[0_0_0_4px_rgba(216,82,206,0.12)]'
                        : 'h-2 w-2 bg-[#D6C9D3] group-hover:bg-[#E0B070]'
                    }`}
                  />
                  <span className="pointer-events-none absolute left-9 top-1/2 flex -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#EEE0E8] bg-white px-3 py-1 text-[11px] font-semibold text-[#1A161E] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="text-[#C9964F]">{chapter.number}</span>
                    {chapter.label}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </aside>
  )
}
