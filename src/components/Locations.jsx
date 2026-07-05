import React from 'react'
import { locations } from '../data/locations'
import Map from './Map'

export default function Locations() {
  return (
    <div>
      <h2 className="mb-6 text-3xl font-bold">Locations</h2>
      <Map />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((loc) => (
          <div key={loc.id} className="rounded-2xl bg-white p-4 shadow-soft">
            <h3 className="text-lg font-semibold">{loc.name}</h3>
            <p className="text-sm text-gray-600">{loc.address}</p>
            <p className="mt-2 text-sm">Phone: {loc.phone}</p>
            <p className="text-sm">Hours: {loc.hours}</p>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(loc.address)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block rounded-full bg-brand-red px-4 py-2 text-sm font-semibold text-white"
            >
              Get Directions
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
