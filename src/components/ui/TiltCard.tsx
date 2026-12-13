import React, { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

type TiltCardProps = {
  children: React.ReactNode
  className?: string
  /** Max rotation in degrees */
  intensity?: number
  /** Adds a pointer-following spotlight */
  spotlight?: boolean
}

/**
 * Subtle 3D tilt + pointer spotlight. Disabled automatically for touch
 * (no hover) and for visitors who prefer reduced motion.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  intensity = 7,
  spotlight = true,
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 20 })
  const sy = useSpring(y, { stiffness: 180, damping: 20 })
  const rotateX = useTransform(sy, [-0.5, 0.5], [intensity, -intensity])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-intensity, intensity])

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    x.set(px - 0.5)
    y.set(py - 0.5)
    el.style.setProperty('--spot-x', `${px * 100}%`)
    el.style.setProperty('--spot-y', `${py * 100}%`)
    setActive(true)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
    setActive(false)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={`relative [transform-style:preserve-3d] ${className}`}
    >
      {children}
      {spotlight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
          style={{
            opacity: active ? 1 : 0,
            background:
              'radial-gradient(340px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(216,82,206,0.12), transparent 65%)',
          }}
        />
      )}
    </motion.div>
  )
}
