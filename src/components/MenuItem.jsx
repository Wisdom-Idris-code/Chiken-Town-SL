import React from 'react'

export default function MenuItem({ item, onOrder }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl bg-white p-4 shadow-soft transition duration-300 hover:shadow-lg">
      <div>
        <div className="mb-4 h-44 w-full overflow-hidden rounded-xl bg-gray-100">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="mb-3 flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
            {item.description && (
              <p className="mt-1 text-sm text-gray-600 line-clamp-2">{item.description}</p>
            )}
          </div>
          <div className="ml-4 shrink-0 text-right">
            <div className="text-base font-bold text-brand-red">{item.price} Nle</div>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
        <button
          onClick={() => onOrder && onOrder(item)}
          className="rounded-full bg-brand-red px-5 py-2 text-sm font-semibold text-white shadow-md shadow-brand-red/20 transition hover:bg-red-700 active:scale-95"
        >
          Order Now
        </button>
        <button className="text-xs font-medium text-gray-500 hover:text-gray-800 transition">
          Add to favourites
        </button>
      </div>
    </div>
  )
}
