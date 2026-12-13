import React from 'react'

type BrandSealProps = {
  text?: string
  center?: string
  className?: string
  size?: number
}

/**
 * Rotating circular brand seal built from SVG text-on-path.
 * Uses the locked palette and pure CSS spin (paused for reduced motion).
 */
export const BrandSeal: React.FC<BrandSealProps> = ({
  text = 'COMMUNICATE • CONFIDENCE • EXPRESSION • LEADERSHIP • ',
  center = 'EST • HSR',
  className = '',
  size = 150,
}) => {
  const pathId = React.useId().replace(/:/g, '')
  return (
    <div
      className={`relative flex items-center justify-center rounded-full border border-[#E0B070]/50 bg-white/85 backdrop-blur-md shadow-[0_18px_40px_-16px_rgba(216,82,206,0.35)] ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg className="absolute inset-0 h-full w-full animate-spin-slow" viewBox="0 0 200 200">
        <defs>
          <path id={pathId} d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0" fill="none" />
        </defs>
        <circle cx="100" cy="100" r="88" fill="none" stroke="#D852CE" strokeOpacity="0.14" strokeWidth="1" />
        <text className="fill-[#B93BB0] font-mono text-[10.5px] font-semibold uppercase" style={{ letterSpacing: '0.16em' }}>
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="flex flex-col items-center justify-center text-center">
        <span className="h-1 w-1 rounded-full bg-[#E0B070]" />
        <span className="mt-1 font-flow text-[11px] font-bold tracking-widest text-[#1A161E]">{center}</span>
        <span className="mt-0.5 text-[8px] font-semibold uppercase tracking-[0.22em] text-[#6F6470]">Bengaluru</span>
        <span className="mt-1 h-1 w-1 rounded-full bg-[#D852CE]" />
      </div>
    </div>
  )
}
