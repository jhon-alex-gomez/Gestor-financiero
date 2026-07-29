export type Expense = {
  id: string
  amount: number
  category: string
  date: string
  note: string
}

export type Settings = {
  currency: string
  monthlyBudget: number
}

export type Period = 'day' | 'week' | 'month'

export const CATEGORIES = [
  'Comida',
  'Transporte',
  'Hogar',
  'Salud',
  'Educación',
  'Ocio',
  'Compras',
  'Servicios',
  'Otros',
] as const

export const CATEGORY_COLORS: Record<string, string> = {
  Comida: '#ef4444',
  Transporte: '#f97316',
  Hogar: '#eab308',
  Salud: '#22c55e',
  Educación: '#06b6d4',
  Ocio: '#6366f1',
  Compras: '#a855f7',
  Servicios: '#ec4899',
  Otros: '#64748b',
}
