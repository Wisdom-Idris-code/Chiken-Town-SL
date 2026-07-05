import React from 'react'
import { sendWhatsAppOrder } from '../utils/whatsapp'

export default function MenuItem({ item }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-soft">
      <img src={item.image} alt={item.name} className="mb-4 h-40 w-full rounded-lg object-cover" />
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{item.name}</h3>
          <p className="text-sm text-gray-600">{item.description}</p>
        </div>
        <div className="ml-4 text-right">
          <div className="text-md font-bold">{item.price} SLL</div>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <button
          onClick={() => sendWhatsAppOrder(item)}
          className="rounded-full bg-brand-red px-4 py-2 text-sm font-semibold text-white"
        >
          Order Now
        </button>
        <button className="text-sm text-gray-600">Add to favourites</button>
      </div>
    </div>
  )
}
