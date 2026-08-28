import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight } from 'lucide-react'
import { CHICKEN_TOWN_PHONE } from '../utils/whatsapp'
import heroImage from '../utils/chickentown-home.png'

export default function Hero() {
  const whatsAppUrl = `https://wa.me/${CHICKEN_TOWN_PHONE}?text=Hello%20Chicken%20Town%20SL%2C%20I%20would%20like%20to%20order.`

  return (
    <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-light px-4 py-1.5 text-xs font-semibold text-brand-red w-fit">
            <span>✨</span> Sierra Leone's #1 Fried Chicken & Grill
          </div>
          <h1 className="mb-6 text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
            Sierra Leone’s best chicken meals
          </h1>
          <p className="mb-8 max-w-lg text-lg leading-relaxed text-gray-700">
            Delicious, fast, and affordable. Order on WhatsApp for quick delivery or visit our locations across Freetown.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/30 transition hover:bg-red-700 active:scale-95"
            >
              View Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-gray-200 px-6 py-3.5 text-sm font-semibold text-gray-800 shadow-md transition hover:bg-gray-50 active:scale-95"
            >
              <Phone className="h-4 w-4 text-brand-red" />
              Order on WhatsApp
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative flex items-center justify-center"
        >
          <div className="h-72 w-full overflow-hidden rounded-3xl shadow-soft md:h-96">
            <img
              src={heroImage}
              alt="Chicken Town hero"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
