export function sendWhatsAppOrder(item) {
  const phone = '232392'
  const message = `Hello Chicken Town SL, I would like to order:\n- Item: ${item.name}\n- Price: ${item.price} SLL\n- Quantity: 1\n- Delivery Address: [Enter address]\n- Instructions: [Any special requests]`
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
  window.open(url, '_blank')
}
