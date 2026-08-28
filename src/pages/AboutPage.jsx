import React from 'react'
import { Link } from 'react-router-dom'
import { Utensils, Award, HeartHandshake, ArrowRight } from 'lucide-react'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import heroImage from '../utils/chickentown-home.png'

export default function AboutPage() {
  useDocumentTitle('About Us | Chicken Town Restaurant & Grill')

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <div className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 lg:text-4xl">About Chicken Town</h1>
        <p className="mt-2 text-base text-gray-600">Fresh taste, local pride, and exceptional quality in Sierra Leone</p>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
            <p>
              Chicken Town SL serves premium, flavorful chicken meals made with fresh
              ingredients and fast service. Order on WhatsApp for quick delivery or
              visit any of our branches in Freetown.
            </p>
            <p>
              We are dedicated to bringing the best culinary experience with signature crispy chicken, mouth-watering shawarmas, gourmet burgers, flavorful jollof rice, and freshly baked pizzas to our community.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-5 shadow-soft">
              <Utensils className="h-8 w-8 text-brand-red mb-3" />
              <h3 className="font-bold text-gray-900">Fresh Daily</h3>
              <p className="mt-1 text-xs text-gray-500">Prepared fresh with premium ingredients.</p>
            </div>
            <div className="rounded-2xl bg-white p-5 shadow-soft">
              <Award className="h-8 w-8 text-brand-red mb-3" />
              <h3 className="font-bold text-gray-900">Top Quality</h3>
              <p className="mt-1 text-xs text-gray-500">Unmatched flavor and seasoning.</p>
            </div>
            <div className="rounded-2xl bg-white p-5 shadow-soft">
              <HeartHandshake className="h-8 w-8 text-brand-red mb-3" />
              <h3 className="font-bold text-gray-900">Fast Service</h3>
              <p className="mt-1 text-xs text-gray-500">Instant WhatsApp ordering & delivery.</p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/30 transition hover:bg-red-700 active:scale-95"
            >
              Browse Our Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/locations"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3.5 text-sm font-semibold text-gray-800 shadow-sm transition hover:bg-gray-50 active:scale-95"
            >
              Find a Branch
            </Link>
          </div>
        </div>

        <div className="h-80 w-full overflow-hidden rounded-3xl shadow-soft lg:h-[450px]">
          <img
            src={heroImage}
            alt="Chicken Town restaurant"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  )
}
