import type { Expense } from '../types'
import { CATEGORY_COLORS } from '../types'
import { formatDate } from '../lib/dates'
import { formatMoney } from '../lib/money'

type Props = {
  expenses: Expense[]
  currency: string
  onDelete: (id: string) => void
}

export function ExpenseList({ expenses, currency, onDelete }: Props) {
  if (expenses.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-400">
        No hay gastos registrados en este periodo.
      </div>
    )
  }

  return (
    <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {expenses.map((expense) => (
        <li key={expense.id} className="flex items-center gap-3 px-4 py-3">
          <span
            className="h-8 w-1 shrink-0 rounded-full"
            style={{ backgroundColor: CATEGORY_COLORS[expense.category] ?? '#64748b' }}
          />
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{expense.note === '' ? expense.category : expense.note}</p>
            <p className="text-xs text-slate-500">
              {expense.category} · {formatDate(expense.date)}
            </p>
          </div>
          <span className="tabular-nums font-semibold">{formatMoney(expense.amount, currency)}</span>
          <button
            type="button"
            onClick={() => onDelete(expense.id)}
            aria-label={`Eliminar ${expense.category}`}
            className="rounded-lg px-2 py-1 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  )
}
