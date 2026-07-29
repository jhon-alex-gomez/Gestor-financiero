import type { Expense } from '../types'

function escapeCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`
}

export function toCSV(expenses: Expense[]): string {
  const header = ['fecha', 'categoria', 'monto', 'nota'].join(',')
  const rows = expenses.map((expense) =>
    [expense.date, expense.category, String(expense.amount), expense.note].map(escapeCell).join(','),
  )
  return [header, ...rows].join('\n')
}

export function downloadFile(name: string, content: string, type: string): void {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  URL.revokeObjectURL(url)
}
