import type { Expense, Settings } from '../types'

const EXPENSES_KEY = 'gastos.expenses.v1'
const SETTINGS_KEY = 'gastos.settings.v1'

export const DEFAULT_SETTINGS: Settings = { currency: 'COP', monthlyBudget: 0 }

function isExpense(value: unknown): value is Expense {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Record<string, unknown>
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.amount === 'number' &&
    Number.isFinite(candidate.amount) &&
    typeof candidate.category === 'string' &&
    typeof candidate.date === 'string' &&
    typeof candidate.note === 'string'
  )
}

export function parseExpenses(raw: string): Expense[] {
  const parsed: unknown = JSON.parse(raw)
  if (!Array.isArray(parsed)) throw new Error('El archivo no contiene una lista de gastos')
  const expenses = parsed.filter(isExpense)
  if (expenses.length !== parsed.length) throw new Error('Algunos gastos tienen un formato inválido')
  return expenses
}

export function loadExpenses(): Expense[] {
  const raw = localStorage.getItem(EXPENSES_KEY)
  if (raw === null) return []
  try {
    return parseExpenses(raw)
  } catch {
    return []
  }
}

export function saveExpenses(expenses: Expense[]): void {
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses))
}

export function loadSettings(): Settings {
  const raw = localStorage.getItem(SETTINGS_KEY)
  if (raw === null) return DEFAULT_SETTINGS
  try {
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return DEFAULT_SETTINGS
    const candidate = parsed as Record<string, unknown>
    return {
      currency: typeof candidate.currency === 'string' ? candidate.currency : DEFAULT_SETTINGS.currency,
      monthlyBudget:
        typeof candidate.monthlyBudget === 'number' && Number.isFinite(candidate.monthlyBudget)
          ? candidate.monthlyBudget
          : DEFAULT_SETTINGS.monthlyBudget,
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function saveSettings(settings: Settings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}
