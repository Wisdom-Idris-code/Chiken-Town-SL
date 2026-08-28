import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Utensils, Images, MapPin, MessageSquare } from 'lucide-react'
import Hero from '../components/Hero'
import MenuSection from '../components/MenuSection'
import Gallery from '../components/Gallery'
import ReviewsSection from '../components/ReviewsSection'
import { locations } from '../data/locations'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Home() {
  useDocumentTitle('Chicken Town Restaurant & Grill | Delicious Food & Easy Ordering')

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <Hero />

      {/* Quick Action CTAs */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Link
            to="/menu"
            className="group flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light text-brand-red transition group-hover:bg-brand-red group-hover:text-white">
              <Utensils className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-bold text-gray-900">View Menu</h3>
            <p className="mt-1 text-xs text-gray-500">Delicious items</p>
          </Link>

          <Link
            to="/gallery"
            className="group flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light text-brand-red transition group-hover:bg-brand-red group-hover:text-white">
              <Images className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-bold text-gray-900">Explore Gallery</h3>
            <p className="mt-1 text-xs text-gray-500">See our dishes</p>
          </Link>

          <Link
            to="/locations"
            className="group flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light text-brand-red transition group-hover:bg-brand-red group-hover:text-white">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-bold text-gray-900">Find Us</h3>
            <p className="mt-1 text-xs text-gray-500">3 Freetown branches</p>
          </Link>

          <Link
            to="/contact"
            className="group flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light text-brand-red transition group-hover:bg-brand-red group-hover:text-white">
              <MessageSquare className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-bold text-gray-900">Contact Us</h3>
            <p className="mt-1 text-xs text-gray-500">Get in touch</p>
          </Link>
        </div>
      </div>

      {/* Featured Menu Highlights */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <MenuSection
          limit={3}
          title="Popular Favorites"
          subtitle="Explore our top customer favorites and order directly on WhatsApp"
          showControls={false}
        />
        <div className="mt-8 text-center">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 rounded-full bg-brand-red px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/20 transition hover:bg-red-700 active:scale-95"
          >
            Explore Full Menu
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Gallery Highlight */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <Gallery
          limit={4}
          title="Food & Vibes"
          subtitle="A quick look at our mouth-watering chicken dishes and meals"
        />
        <div className="mt-8 text-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-8 py-3.5 text-sm font-semibold text-gray-800 shadow-sm transition hover:bg-gray-50 active:scale-95"
          >
            View Complete Gallery
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <ReviewsSection />
      </section>

      {/* Locations Teaser (Map & Directions permanently moved to /locations route) */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="rounded-3xl bg-white p-8 shadow-soft lg:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-light px-4 py-1.5 text-xs font-semibold text-brand-red">
                <MapPin className="h-4 w-4" /> 3 Branches in Freetown
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 lg:text-4xl">
                Visit Chicken Town
              </h2>
              <p className="mt-2 text-base text-gray-600">
                Experience our delicious meals at Brookfields, Lumley, and Wilberforce.
              </p>
            </div>
            <Link
              to="/locations"
              className="inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/20 transition hover:bg-red-700 active:scale-95"
            >
              View Maps & Directions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {locations.map((loc) => (
              <div key={loc.id} className="rounded-2xl border border-gray-100 bg-gray-50/70 p-5">
                <h3 className="font-bold text-gray-900">{loc.name}</h3>
                <p className="mt-2 text-xs text-gray-600">{loc.address}</p>
                <p className="mt-2 text-xs font-medium text-gray-500">Hours: {loc.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Contact Teaser */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-soft">
            <h2 className="text-2xl font-bold text-gray-900">About Chicken Town</h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              Chicken Town SL serves premium, flavorful chicken meals made with fresh
              ingredients and fast service. Order on WhatsApp for quick delivery or
              visit any of our branches in Freetown.
            </p>
            <div className="mt-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:underline"
              >
                Read our story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-brand-dark p-8 text-white shadow-soft">
            <h2 className="text-2xl font-bold">Quick WhatsApp Ordering</h2>
            <p className="mt-4 leading-relaxed text-gray-300">
              Ordering is simple: choose your favorite meal, customize quantity, and we'll prepare your hot meal right away!
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-red-700"
              >
                Contact Details <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
