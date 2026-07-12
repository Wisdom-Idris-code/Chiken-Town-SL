import React from 'react'
import { Facebook, Instagram, Music2, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-100 bg-white py-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-xl font-bold">Chicken Town SL</h3>
            <p className="text-sm text-gray-600">39 Old Railway Line, Brookfields, Freetown</p>
            <p className="text-sm text-gray-600">Phone / WhatsApp: 392</p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="flex gap-6">
              <a href="#menu" className="text-sm text-gray-600 hover:text-brand-red">
                Menu
              </a>
              <a href="#locations" className="text-sm text-gray-600 hover:text-brand-red">
                Locations
              </a>
              <a href="#contact" className="text-sm text-gray-600 hover:text-brand-red">
                Contact
              </a>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <a href="https://www.facebook.com/chickentownsl" target="_blank" rel="noreferrer" className="rounded-full border border-gray-200 p-2 text-[#1877F2] transition hover:border-[#0f5bd1] hover:text-[#0f5bd1]" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://www.instagram.com/chickentownsl" target="_blank" rel="noreferrer" className="rounded-full border border-gray-200 p-2 text-[#E4405F] transition hover:border-[#b92f4c] hover:text-[#b92f4c]" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://www.tiktok.com/@chickentownsl" target="_blank" rel="noreferrer" className="rounded-full border border-gray-200 p-2 text-[#000000] transition hover:border-[#111111] hover:text-[#111111]" aria-label="TikTok">
                <Music2 size={18} />
              </a>
              <a href="https://twitter.com/chickentownsl" target="_blank" rel="noreferrer" className="rounded-full border border-gray-200 p-2 text-[#1DA1F2] transition hover:border-[#0d8bd8] hover:text-[#0d8bd8]" aria-label="X">
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 text-sm text-gray-500">© {new Date().getFullYear()} Chicken Town SL Ltd. All rights reserved.</div>
        <div className="mt-8 text-sm text-gray-500">
          Website designed & developed by{" "}
          <a
            href="https://wisdom-idris-code.github.io/My-Portfolio/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-red-600 hover:text-red-700 hover:underline transition-colors"
          >
            Wisdom Idris
          </a>
        </div>
      </div>
    </footer>

  )
}


