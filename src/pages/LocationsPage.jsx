import React from 'react'
import Locations from '../components/Locations'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function LocationsPage() {
  useDocumentTitle('Locations | Chicken Town Restaurant & Grill')

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <Locations
        title="Our Locations in Freetown"
        subtitle="Visit any of our 3 branches or use Google Maps for instant directions"
      />
    </div>
  )
}
