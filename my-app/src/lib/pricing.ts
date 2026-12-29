import { i18n } from '../i18n'

export const CURRENCY = 'USD'

export const DELIVERY_PRICES = {
  courier: 6,
  freeFrom: 60,
  post: 4,
  pickup: 3
}

export const getDiscountPrice = (
  price: number,
  discountPercent: number
) => {
  if (!discountPercent) return price

  return Math.round(
    price * (1 - discountPercent / 100)
  )
}

export const formatPrice = (
  value: number | string | null | undefined
) => {
  const amount = Number(value) || 0

  return new Intl.NumberFormat(i18n.global.locale.value, {
    style: 'currency',
    currency: CURRENCY,
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2
  }).format(amount)
}
