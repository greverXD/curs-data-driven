export const CATEGORIES = [
  { value: 'Кроссовки', key: 'sneakers' },
  { value: 'Футболки', key: 'tshirts' },
  { value: 'Куртки', key: 'jackets' },
  { value: 'Штаны', key: 'pants' },
  { value: 'Худи', key: 'hoodies' },
  { value: 'Аксессуары', key: 'accessories' },
  { value: 'Шорты', key: 'shorts' },
  { value: 'Рубашки', key: 'shirts' }
] as const

export const ALL_CATEGORIES = 'Все'

export const categoryLabelKey = (value: string) => {
  if (value === ALL_CATEGORIES) return 'categories.all'

  const found = CATEGORIES.find((category) => category.value === value)

  return found ? `categories.${found.key}` : null
}

export const categoryLabel = (value: string, t: (key: string) => string) => {
  const key = categoryLabelKey(value)

  return key ? t(key) : value
}
