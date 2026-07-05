import React, { useState } from 'react'
import { menuItems } from '../data/menu'

export default function Gallery() {
  const images = menuItems.map((m) => ({ src: m.image, alt: m.name }))
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  return (
    <div>
      <h2 className="mb-6 text-3xl font-bold">Gallery</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((img, i) => (
          <button
            key={img.src}
            onClick={() => {
              setIndex(i)
              setOpen(true)
            }}
            className="overflow-hidden rounded-xl"
          >
            <img src={img.src} alt={img.alt} className="h-40 w-full object-cover" />
          </button>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <button className="absolute right-6 top-6 text-white" onClick={() => setOpen(false)}>
            Close
          </button>
          <img src={images[index].src} alt={images[index].alt} className="max-h-[80vh] max-w-[90vw] rounded-lg" />
        </div>
      )}
    </div>
  )
}
