import React from 'react'
import Gallery from '../components/Gallery'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function GalleryPage() {
  useDocumentTitle('Gallery | Chicken Town Restaurant & Grill')

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <Gallery
        title="Photo Gallery"
        subtitle="Browse high quality photos of our dishes, drinks, and favorites"
      />
    </div>
  )
}
