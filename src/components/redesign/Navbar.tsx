import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, GraduationCap } from 'lucide-react'

interface NavbarProps {
  onOpenEnquire: (courseTitle?: string) => void
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquire }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [mobileMenuOpen])

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Courses', href: '#courses' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ]

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false)
    setTimeout(() => {
      const el = document.querySelector(href)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }, 120)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? 'bg-[#FAF0EB]/92 backdrop-blur-md shadow-sm border-b border-[#E6CFC5] py-3 sm:py-3.5'
          : 'bg-[#F4E2DA]/80 backdrop-blur-sm border-b border-[#E6CFC5]/40 py-3.5 sm:py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Official Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleLinkClick('#home')
            }}
            className="flex items-center gap-2 group focus:outline-none shrink-0"
            aria-label="Chandni's Academy Home"
          >
            <img
              src="/logos/chandnis-academy-logo.png"
              alt="Chandni's Academy — HSR Layout, Bengaluru"
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(link.href)
                }}
                className="text-sm font-medium text-[#737373] hover:text-[#F2A12A] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#F2A12A] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Button & Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => onOpenEnquire()}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#F2A12A] to-[#E08B12] hover:from-[#e5951c] hover:to-[#cf7c0a] shadow-md shadow-[#F2A12A]/25 hover:shadow-lg hover:shadow-[#F2A12A]/40 transition-all duration-200 cursor-pointer active:scale-95"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Enquire Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl text-[#171717] bg-white/80 border border-[#F0E6EB] hover:bg-[#FDE8CF]/50 hover:border-[#F2A12A]/40 transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu — z-[70] sits cleanly above the fixed header (z-50) & progress bar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-[70] lg:hidden bg-black/45 backdrop-blur-sm flex justify-end"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-[82%] max-w-sm bg-[#FFFCFA] h-[100dvh] p-6 flex flex-col justify-between shadow-2xl border-l border-[#F0E6EB] overflow-y-auto"
            >
              <div>
                {/* Drawer Top */}
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#F0E6EB]">
                  <div className="flex items-center">
                    <img
                      src="/logos/chandnis-academy-logo.png"
                      alt="Chandni's Academy Logo"
                      className="h-9 w-auto object-contain"
                    />
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close mobile menu"
                    className="w-9 h-9 rounded-full border border-[#F0E6EB] bg-white flex items-center justify-center text-[#737373] hover:text-[#171717] hover:border-[#F2A12A]/50 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Navigation Items */}
                <nav className="flex flex-col gap-1.5">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        handleLinkClick(link.href)
                      }}
                      className="px-3.5 py-3 rounded-xl text-base font-medium text-[#171717] hover:bg-[#FDE8CF]/50 hover:text-[#c27511] active:bg-[#FDE8CF] transition-colors flex items-center justify-between"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#F2A12A]/70" />
                    </a>
                  ))}
                </nav>
              </div>

              {/* Drawer Bottom Actions */}
              <div className="pt-6 border-t border-[#F0E6EB] flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onOpenEnquire()
                  }}
                  className="w-full py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#F2A12A] to-[#E08B12] shadow-md shadow-[#F2A12A]/30 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Enquire Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <div className="text-center text-xs text-[#737373] mt-1">
                  <p>📍 HSR Layout, Bengaluru</p>
                  <p className="mt-0.5">📞 +91 87548 29969</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
