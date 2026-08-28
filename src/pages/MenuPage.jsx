import React from 'react'
import MenuSection from '../components/MenuSection'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function MenuPage() {
  useDocumentTitle('Menu | Chicken Town Restaurant & Grill')

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <MenuSection
        title="Our Full Menu"
        subtitle="Select any item to customize quantity and order directly through WhatsApp"
        showControls={true}
      />
    </div>
  )
}
