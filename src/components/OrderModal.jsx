import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, Phone } from 'lucide-react'
import { sendWhatsAppOrder } from '../utils/whatsapp'

export default function OrderModal({ item, isOpen, onClose }) {
  const [quantity, setQuantity] = useState(1)

  // Reset quantity whenever a new item is selected or opened
  useEffect(() => {
    if (isOpen) {
      setQuantity(1)
    }
  }, [isOpen, item])

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen || !item) return null

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1)
    }
  }

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1)
  }

  const handleOrder = () => {
    sendWhatsAppOrder(item, quantity)
    onClose()
  }

  const totalPrice = item.price * quantity

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-modal-title"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition hover:bg-black/60"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Item Image */}
          <div className="relative h-60 w-full overflow-hidden bg-gray-100 sm:h-72">
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-6 right-6">
              <span className="inline-block rounded-full bg-brand-red px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-sm">
                {item.category || 'Special'}
              </span>
              <h2 id="order-modal-title" className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                {item.name}
              </h2>
            </div>
          </div>

          {/* Modal Content */}
          <div className="p-6 sm:p-8">
            {item.description && (
              <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                {item.description}
              </p>
            )}

            {/* Price & Quantity Selection */}
            <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-brand-light p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-xs uppercase font-medium text-gray-500">Unit Price</span>
                <div className="text-lg font-bold text-gray-900">{item.price} Nle</div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase font-medium text-gray-500 mr-1 sm:hidden">Quantity:</span>
                <button
                  onClick={handleDecrease}
                  disabled={quantity <= 1}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-300 bg-white text-gray-700 shadow-sm transition hover:bg-gray-100 disabled:opacity-40"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-lg font-bold text-gray-900">
                  {quantity}
                </span>
                <button
                  onClick={handleIncrease}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-300 bg-white text-gray-700 shadow-sm transition hover:bg-gray-100"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Total Price & Confirmation */}
            <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
              <div>
                <p className="text-xs text-gray-500">Total Order Amount</p>
                <p className="text-2xl font-black text-brand-red">NLe {totalPrice}</p>
              </div>

              <button
                onClick={handleOrder}
                className="inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/30 transition hover:bg-red-700 active:scale-95"
              >
                <Phone className="h-4 w-4" />
                Order on WhatsApp
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
