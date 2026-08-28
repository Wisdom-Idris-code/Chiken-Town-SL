import React, { useState } from 'react'
import { Phone, Mail, MapPin, Send, MessageCircle, Clock, CheckCircle } from 'lucide-react'
import { CHICKEN_TOWN_PHONE } from '../utils/whatsapp'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function ContactPage() {
  useDocumentTitle('Contact | Chicken Town Restaurant & Grill')

  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Open WhatsApp with their message as well or show success
    const whatsappMsg = `Hello Chicken Town! My name is ${formData.name}. Message: ${formData.message}`
    window.open(`https://wa.me/${CHICKEN_TOWN_PHONE}?text=${encodeURIComponent(whatsappMsg)}`, '_blank')
    setFormSubmitted(true)
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <div className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 lg:text-4xl">Contact Us</h1>
        <p className="mt-2 text-base text-gray-600">
          We'd love to hear from you. Reach out via WhatsApp, phone, or send us a message below.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Contact Information & Channels */}
        <div className="space-y-6">
          <div className="rounded-3xl bg-white p-8 shadow-soft">
            <h2 className="text-xl font-bold text-gray-900">Get In Touch</h2>
            <p className="mt-2 text-sm text-gray-600">
              For direct orders, catering, or questions, our team is ready to help.
            </p>

            <div className="mt-6 space-y-4">
              <a
                href={`https://wa.me/${CHICKEN_TOWN_PHONE}?text=Hello%20Chicken%20Town%20SL`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-brand-light p-4 transition hover:bg-red-100"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-red text-white">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Order on WhatsApp</h3>
                  <p className="text-sm text-gray-600">Phone / WhatsApp: +232 72 116 425</p>
                </div>
              </a>

              <a
                href="mailto:feedback@chickentownsl.com"
                className="flex items-center gap-4 rounded-2xl bg-gray-50 p-4 transition hover:bg-gray-100"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-900 text-white">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Email Us</h3>
                  <p className="text-sm text-gray-600">feedback@chickentownsl.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl bg-gray-50 p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-900 text-white">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Head Office</h3>
                  <p className="text-sm text-gray-600">39 Old Railway Line, Brookfields, Freetown</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-gray-50 p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-900 text-white">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Opening Hours</h3>
                  <p className="text-sm text-gray-600">Monday – Sunday: 10:00 AM – 10:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Send Message Form */}
        <div className="rounded-3xl bg-white p-8 shadow-soft">
          <h2 className="text-xl font-bold text-gray-900">Send Us a Direct Message</h2>
          <p className="mt-2 text-sm text-gray-600">
            Fill out the form below to connect with our management or customer service.
          </p>

          {formSubmitted ? (
            <div className="mt-8 rounded-2xl bg-green-50 p-6 text-center text-green-800">
              <CheckCircle className="mx-auto h-12 w-12 text-green-600 mb-3" />
              <h3 className="text-lg font-bold">Thank you for contacting us!</h3>
              <p className="mt-2 text-sm text-green-700">
                Your message has been sent. We will respond promptly.
              </p>
              <button
                onClick={() => setFormSubmitted(false)}
                className="mt-6 rounded-full bg-green-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-700">Your Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. John Doe"
                  className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-700">Phone / WhatsApp</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+232 ..."
                  className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-700">Email (Optional)</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-700">Message</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we help you today?"
                  className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/20 transition hover:bg-red-700 active:scale-95"
              >
                <Send className="h-4 w-4" />
                Submit Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
