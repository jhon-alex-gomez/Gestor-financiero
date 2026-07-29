import {
  addDays,
  addMonths,
  addWeeks,
  endOfDay,
  endOfMonth,
  endOfWeek,
  format,
  isWithinInterval,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from 'date-fns'
import { es } from 'date-fns/locale'
import type { Expense, Period } from '../types'

const WEEK_OPTIONS = { weekStartsOn: 1 } as const

export function todayISO(): string {
  return format(new Date(), 'yyyy-MM-dd')
}

export function periodRange(period: Period, anchor: Date): { start: Date; end: Date } {
  if (period === 'day') return { start: startOfDay(anchor), end: endOfDay(anchor) }
  if (period === 'week') {
    return { start: startOfWeek(anchor, WEEK_OPTIONS), end: endOfWeek(anchor, WEEK_OPTIONS) }
  }
  return { start: startOfMonth(anchor), end: endOfMonth(anchor) }
}

export function shiftAnchor(period: Period, anchor: Date, direction: number): Date {
  if (period === 'day') return addDays(anchor, direction)
  if (period === 'week') return addWeeks(anchor, direction)
  return addMonths(anchor, direction)
}

export function periodLabel(period: Period, anchor: Date): string {
  const { start, end } = periodRange(period, anchor)
  if (period === 'day') return format(start, "EEEE d 'de' MMMM yyyy", { locale: es })
  if (period === 'week') {
    return `${format(start, 'd MMM', { locale: es })} – ${format(end, 'd MMM yyyy', { locale: es })}`
  }
  return format(start, 'MMMM yyyy', { locale: es })
}

export function filterByPeriod(expenses: Expense[], period: Period, anchor: Date): Expense[] {
  const interval = periodRange(period, anchor)
  return expenses.filter((expense) => isWithinInterval(parseISO(expense.date), interval))
}

export function formatDate(date: string): string {
  return format(parseISO(date), "d 'de' MMM yyyy", { locale: es })
}

export function dailyTotals(expenses: Expense[], start: Date, end: Date): { label: string; total: number }[] {
  const days: { label: string; total: number }[] = []
  for (let cursor = startOfDay(start); cursor <= end; cursor = addDays(cursor, 1)) {
    const key = format(cursor, 'yyyy-MM-dd')
    const total = expenses
      .filter((expense) => expense.date === key)
      .reduce((sum, expense) => sum + expense.amount, 0)
    days.push({ label: format(cursor, 'd MMM', { locale: es }), total })
  }
  return days
}
