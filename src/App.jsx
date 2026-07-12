import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import Gallery from './components/Gallery'
import ReviewsSection from './components/ReviewsSection'
import Locations from './components/Locations'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen text-gray-900">
      <Navbar />
      <main className="pt-24">
        <section id="home">
          <Hero />
        </section>

        <section id="menu" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <MenuSection />
        </section>

        <section id="gallery" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <Gallery />
        </section>

        <section id="reviews" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <ReviewsSection />
        </section>

        <section id="locations" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <Locations />
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <h2 className="mb-6 text-3xl font-bold">About Chicken Town</h2>
          <p className="max-w-3xl text-gray-700">
            Chicken Town SL serves premium, flavorful chicken meals made with fresh
            ingredients and fast service. Order on WhatsApp for quick delivery or
            visit any of our branches in Freetown.
          </p>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <h2 className="mb-6 text-3xl font-bold">Contact</h2>
          <p className="text-gray-700">Phone / WhatsApp: 392</p>
          <p className="text-gray-700">Email: feedback@chickentownsl.com</p>
        </section>
      </main>

      <Footer />
    </div>
  )
}
