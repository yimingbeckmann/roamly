'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

const goldEase = [0.76, 0, 0.24, 1] as const

const desktopLinks = [
  { label: 'About', href: '/' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Booking', href: '/booking' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Account', href: '/account' },
]

const mobileLinks = desktopLinks.filter((l) => l.label !== 'Account')

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname() || '/'
  const isHome = pathname === '/'
  const isTourDetail = pathname.startsWith('/destinations/') && pathname !== '/destinations'

  const starColor = open
    ? 'text-black'
    : isTourDetail
    ? 'text-white'
    : isHome
    ? 'max-[850px]:text-white min-[851px]:text-black'
    : 'text-black'

  const hamburgerColor = isHome || isTourDetail ? 'text-white' : 'text-black'

  return (
    <>
      <div
        className={`fixed ${starColor}`}
        style={{ top: 30, left: 30, zIndex: 1001 }}
      >
        <Star size={30} fill="currentColor" strokeWidth={0} />
      </div>

      <button
        aria-label="Open menu"
        onClick={() => setOpen(true)}
        className={`fixed top-7.5 right-7.5 z-300 transition-transform duration-300 ease-out hover:scale-110 ${hamburgerColor}`}
        style={{ top: 30, right: 30 }}
      >
        <Menu size={32} />
      </button>

      {!isTourDetail && (
        <nav className="fixed bottom-10 left-10 hidden min-[851px]:flex flex-col gap-1 z-50 text-[13px] tracking-widest font-medium">
          {desktopLinks.map((link, i) => {
            const active = pathname === link.href
            return (
              <motion.div
                key={link.href}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 + i * 0.08, duration: 0.6, ease: goldEase }}
              >
                <Link href={link.href} className="hover:opacity-60 transition-opacity">
                  {active && <span className="mr-0.5">/</span>}
                  {link.label}
                </Link>
              </motion.div>
            )
          })}
        </nav>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-overlay"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.75, ease: goldEase }}
            className="fixed inset-0 z-[2000] bg-white flex flex-col items-center justify-center"
          >
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute top-7 right-[30px] text-black transition-transform duration-300 hover:rotate-90"
            >
              <X size={32} />
            </button>

            <ul className="flex flex-col items-center gap-4">
              {mobileLinks.map((link, i) => {
                const active = pathname === link.href
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.07, duration: 0.55, ease: goldEase }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-5xl md:text-7xl font-light tracking-tighter hover:italic"
                    >
                      {active && <span className="mr-1">/</span>}
                      {link.label}
                    </Link>
                  </motion.li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
