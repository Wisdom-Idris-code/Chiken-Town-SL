import React, { useMemo, useState } from 'react'
import { menuItems } from '../data/menu'
import MenuItem from './MenuItem'
import OrderModal from './OrderModal'

const categories = ['All', ...Array.from(new Set(menuItems.map((m) => m.category)))]

export default function MenuSection({ showControls = true, limit, title = 'Our Menu', subtitle = 'Freshly prepared and made to order' }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [selectedItem, setSelectedItem] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleOrder = (item) => {
    setSelectedItem(item)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedItem(null)
  }

  const filtered = useMemo(() => {
    let list = menuItems.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category
      const matchesQuery = query === '' || item.name.toLowerCase().includes(query.toLowerCase())
      return matchesCategory && matchesQuery
    })
    if (limit) {
      list = list.slice(0, limit)
    }
    return list
  }, [category, query, limit])

  return (
    <div>
      <div className="mb-8 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 lg:text-4xl">{title}</h2>
          {subtitle && <p className="mt-2 text-base text-gray-600">{subtitle}</p>}
        </div>

        {showControls && (
          <div className="flex w-full max-w-md items-center gap-3 md:w-auto">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search menu items..."
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm shadow-sm focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm shadow-sm focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 py-12 text-center">
          <p className="text-gray-500">No menu items found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <MenuItem key={item.id} item={item} onOrder={handleOrder} />
          ))}
        </div>
      )}

      {/* Order Modal */}
      <OrderModal
        item={selectedItem}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  )
}
