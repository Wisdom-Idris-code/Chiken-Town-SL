import { motion } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { CHICKEN_TOWN_PHONE } from '../utils/whatsapp'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Locations', path: '/locations' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const whatsAppUrl = `https://wa.me/${CHICKEN_TOWN_PHONE}?text=Hello%20Chicken%20Town%20SL%2C%20I%20would%20like%20to%20order.`

  return (
    <motion.header
      className={`fixed top-0 z-50 w-full transition duration-300 ${
        scrolled ? 'backdrop-blur-xl bg-white/80 shadow-soft' : 'bg-white/60'
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="flex items-center gap-3 text-xl font-semibold text-brand-dark">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-red text-white shadow-soft font-bold">
            C
          </span>
          Chicken Town SL
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive ? 'text-brand-red font-semibold' : 'text-[#444] hover:text-brand-red'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-full bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/20 transition hover:bg-red-700 active:scale-95"
          >
            <Phone className="mr-2 h-4 w-4" />
            Order on WhatsApp
          </a>
        </nav>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#ececec] bg-white text-brand-red shadow-soft md:hidden"
          onClick={() => setOpen((state) => !state)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <motion.div
          className="border-t border-[#f0f0f0] bg-white/95 md:hidden"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
        >
          <div className="space-y-3 px-6 py-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 text-base font-medium transition ${
                    isActive
                      ? 'bg-brand-light font-semibold text-brand-red'
                      : 'text-[#444] hover:bg-brand-light hover:text-brand-red'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="block rounded-2xl bg-brand-red px-4 py-3 text-center text-base font-semibold text-white transition hover:bg-red-700"
            >
              Order on WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
