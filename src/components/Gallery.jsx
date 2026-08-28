import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { menuItems } from '../data/menu'

export default function Gallery({ limit, showHeading = true, title = 'Our Gallery', subtitle = 'A glimpse of our freshly made specialties' }) {
  const allImages = menuItems.map((m) => ({ src: m.image, alt: m.name, category: m.category }))
  const images = limit ? allImages.slice(0, limit) : allImages

  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const handlePrev = (e) => {
    e.stopPropagation()
    setIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleNext = (e) => {
    e.stopPropagation()
    setIndex((prev) => (prev + 1) % images.length)
  }

  return (
    <div>
      {showHeading && (
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 lg:text-4xl">{title}</h2>
          {subtitle && <p className="mt-2 text-base text-gray-600">{subtitle}</p>}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((img, i) => (
          <div
            key={img.alt + i}
            onClick={() => {
              setIndex(i)
              setOpen(true)
            }}
            className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gray-100 shadow-sm transition duration-300 hover:shadow-lg"
          >
            <div className="aspect-square w-full overflow-hidden">
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4 opacity-0 transition duration-300 group-hover:opacity-100">
              <span className="text-xs font-medium uppercase text-white/80">{img.category}</span>
              <p className="text-sm font-bold text-white">{img.alt}</p>
              <div className="mt-2 inline-flex items-center gap-1 text-xs text-white">
                <ZoomIn className="h-3.5 w-3.5" /> View Photo
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setOpen(false)}
          >
            <button
              className="absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition hover:bg-white/40"
              onClick={() => setOpen(false)}
              aria-label="Close image lightbox"
            >
              <X className="h-5 w-5" />
            </button>

            {images.length > 1 && (
              <>
                <button
                  className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition hover:bg-white/40"
                  onClick={handlePrev}
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition hover:bg-white/40"
                  onClick={handleNext}
                  aria-label="Next image"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <div
              className="relative max-h-[85vh] max-w-[90vw] overflow-hidden rounded-2xl bg-black"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[index].src}
                alt={images[index].alt}
                className="max-h-[80vh] w-auto max-w-[90vw] object-contain rounded-2xl"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-center">
                <p className="text-lg font-semibold text-white">{images[index].alt}</p>
                <p className="text-xs text-gray-300">
                  {index + 1} of {images.length}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
