import React from 'react'
import { motion } from 'framer-motion'

const whatsAppUrl = 'https://wa.me/232392?text=Hello%20Chicken%20Town%20SL%2C%20I%20would%20like%20to%20order.'

export default function Hero() {
  return (
    <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          <h1 className="mb-4 text-4xl font-extrabold leading-tight md:text-5xl">
            Sierra Leone’s best chicken meals
          </h1>
          <p className="mb-6 max-w-lg text-lg text-gray-700">
            Delicious, fast, and affordable. Order on WhatsApp for quick delivery.
          </p>
          <div className="flex items-center gap-4">
            <a href="#menu" className="rounded-full bg-white px-6 py-3 text-sm font-semibold shadow-lg">
              View Menu
            </a>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-brand-red px-6 py-3 text-sm font-semibold text-white shadow-lg"
            >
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
              src="https://images.unsplash.com/photo-1604004432548-d2174f0875a5?auto=format&fit=crop&w=1200&q=80"
              alt="Chicken Town hero"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
