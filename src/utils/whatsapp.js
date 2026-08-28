export const CHICKEN_TOWN_PHONE = '23272116425'
export const CHICKEN_TOWN_PHONE_DISPLAY = '+232 72 116 425'

export function formatWhatsAppOrderMessage(item, quantity = 1) {
  const totalPrice = item.price * quantity
  return `Hello Chicken Town! I'd like to order:
${quantity} × ${item.name}
Price: NLe ${totalPrice}

Please let me know how I can proceed.`
}

export function sendWhatsAppOrder(item, quantity = 1) {
  const message = formatWhatsAppOrderMessage(item, quantity)
  const url = `https://wa.me/${CHICKEN_TOWN_PHONE}?text=${encodeURIComponent(message)}`
  window.open(url, '_blank')
}
