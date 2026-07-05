import React from 'react'

export default function Map() {
  return (
    <div className="mb-6 h-72 w-full overflow-hidden rounded-xl shadow-soft">
      <iframe
        title="Chicken Town main location"
        src="https://maps.google.com/maps?q=8.4321,-13.2895&z=15&output=embed"
        className="h-full w-full border-0"
        allowFullScreen
        loading="lazy"
      />
    </div>
  )
}
