import React from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Instagram, Music2, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link to="/" className="text-xl font-bold text-gray-900 transition hover:text-brand-red">
              Chicken Town SL
            </Link>
            <p className="mt-1 text-sm text-gray-600">39 Old Railway Line, Brookfields, Freetown</p>
            <p className="text-sm text-gray-600">Phone / WhatsApp: +232 72 116 425</p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-6">
              <Link to="/" className="text-sm text-gray-600 hover:text-brand-red transition">
                Home
              </Link>
              <Link to="/menu" className="text-sm text-gray-600 hover:text-brand-red transition">
                Menu
              </Link>
              <Link to="/gallery" className="text-sm text-gray-600 hover:text-brand-red transition">
                Gallery
              </Link>
              <Link to="/locations" className="text-sm text-gray-600 hover:text-brand-red transition">
                Locations
              </Link>
              <Link to="/about" className="text-sm text-gray-600 hover:text-brand-red transition">
                About
              </Link>
              <Link to="/contact" className="text-sm text-gray-600 hover:text-brand-red transition">
                Contact
              </Link>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <a
                href="https://www.facebook.com/chickentownsl"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-gray-200 p-2 text-[#1877F2] transition hover:border-[#0f5bd1] hover:text-[#0f5bd1]"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/chickentownsl"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-gray-200 p-2 text-[#E4405F] transition hover:border-[#b92f4c] hover:text-[#b92f4c]"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.tiktok.com/@chickentownsl"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-gray-200 p-2 text-[#000000] transition hover:border-[#111111] hover:text-[#111111]"
                aria-label="TikTok"
              >
                <Music2 size={18} />
              </a>
              <a
                href="https://twitter.com/chickentownsl"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-gray-200 p-2 text-[#1DA1F2] transition hover:border-[#0d8bd8] hover:text-[#0d8bd8]"
                aria-label="X"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-gray-100 pt-8 sm:flex-row sm:items-center">
          <div className="text-sm text-gray-500">
            © {new Date().getFullYear()} Chicken Town SL Ltd. All rights reserved.
          </div>
          <div className="text-sm text-gray-500">
            Website designed & developed by{' '}
            <a
              href="https://wisdom-designs.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-red-600 hover:text-red-700 hover:underline transition-colors"
            >
              Wisdom Designs
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
