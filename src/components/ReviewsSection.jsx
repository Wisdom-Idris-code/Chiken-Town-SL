import React, { useState, useEffect } from 'react'
import { reviewsData } from '../data/reviews'

export default function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviewsData.reviews.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isPaused])

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + reviewsData.reviews.length) % reviewsData.reviews.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviewsData.reviews.length)
  }

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
            ★
          </span>
        ))}
      </div>
    )
  }

  return (
    <div className="py-12">
      {/* Header */}
      <div className="mb-12 text-center">
        <h2 className="mb-4 text-3xl font-bold lg:text-4xl">What Our Customers Say</h2>
        <p className="mb-6 text-gray-600">Trusted by hundreds of happy diners across Freetown</p>

        {/* Overall Rating */}
        <div className="mx-auto flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
          <div className="flex items-center gap-3">
            <svg className="h-6 w-6 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
            <span className="text-sm font-semibold text-gray-700">Google Reviews</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold text-gray-900">{reviewsData.rating}</div>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-xl text-yellow-400">
                  ★
                </span>
              ))}
            </div>
            <span className="text-sm text-gray-600">({reviewsData.totalReviews} reviews)</span>
          </div>
        </div>
      </div>

      {/* Carousel */}
      <div
        className="relative mx-auto max-w-4xl"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Review Card */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300">
          <div className="p-8 md:p-12">
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={reviewsData.reviews[currentIndex].image}
                  alt={reviewsData.reviews[currentIndex].name}
                  className="h-14 w-14 rounded-full object-cover shadow-md"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{reviewsData.reviews[currentIndex].name}</h3>
                  <p className="text-sm text-gray-500">{reviewsData.reviews[currentIndex].date}</p>
                </div>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={i < reviewsData.reviews[currentIndex].rating ? 'text-yellow-400' : 'text-gray-300'}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>

            {/* Verified Badge */}
            <div className="mb-4 flex items-center gap-2">
              <svg className="h-4 w-4 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              <span className="text-xs font-semibold text-blue-600">Verified Google Review</span>
            </div>

            {/* Review Text */}
            <p className="mb-6 text-gray-700">{reviewsData.reviews[currentIndex].text}</p>

            {/* Action Button */}
            <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-all duration-200 hover:bg-blue-700 hover:shadow-md">
              <span>Read more on Google</span>
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </button>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-0 top-1/2 -translate-x-16 -translate-y-1/2 rounded-full bg-white p-3 shadow-lg transition-all duration-200 hover:bg-gray-100 md:-translate-x-20"
          aria-label="Previous review"
        >
          <svg className="h-6 w-6 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={goToNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 rounded-full bg-white p-3 shadow-lg transition-all duration-200 hover:bg-gray-100 md:translate-x-20"
          aria-label="Next review"
        >
          <svg className="h-6 w-6 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots Indicator */}
        <div className="mt-6 flex justify-center gap-2">
          {reviewsData.reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 transition-all duration-300 ${
                index === currentIndex ? 'w-8 bg-red-600' : 'w-2 bg-gray-300 hover:bg-gray-400'
              } rounded-full`}
              aria-label={`Go to review ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-12 text-center">
        <p className="mb-4 text-gray-600">Enjoyed your experience? Share your thoughts!</p>
        <button className="rounded-lg bg-red-600 px-8 py-3 font-semibold text-white transition-all duration-200 hover:bg-red-700 hover:shadow-lg">
          Leave a Review on Google Maps
        </button>
      </div>
    </div>
  )
}
