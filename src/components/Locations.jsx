import React from 'react'
import { MapPin, Phone, Clock, Navigation } from 'lucide-react'
import { locations } from '../data/locations'
import Map from './Map'

export default function Locations({ showHeading = true, title = 'Our Locations', subtitle = 'Visit our branches across Freetown or order for delivery' }) {
  return (
    <div>
      {showHeading && (
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 lg:text-4xl">{title}</h2>
          {subtitle && <p className="mt-2 text-base text-gray-600">{subtitle}</p>}
        </div>
      )}

      <Map />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((loc) => (
          <div
            key={loc.id}
            className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-soft transition duration-300 hover:shadow-lg"
          >
            <div>
              <div className="flex items-center gap-2 text-brand-red">
                <MapPin className="h-5 w-5 shrink-0" />
                <h3 className="text-xl font-bold text-gray-900">{loc.name}</h3>
              </div>
              <p className="mt-3 text-sm text-gray-600">{loc.address}</p>

              <div className="mt-4 space-y-2 border-t border-gray-100 pt-3 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-400 shrink-0" />
                  <span>Phone: {loc.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gray-400 shrink-0" />
                  <span>Hours: {loc.hours}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-2">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(loc.address)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-red/20 transition hover:bg-red-700 active:scale-95"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
