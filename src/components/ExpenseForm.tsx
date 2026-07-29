import { useState } from 'react'
import { CATEGORIES } from '../types'
import type { Expense } from '../types'
import { todayISO } from '../lib/dates'

type Props = {
  onAdd: (expense: Expense) => void
}

export function ExpenseForm({ onAdd }: Props) {
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState<string>(CATEGORIES[0])
  const [date, setDate] = useState(todayISO())
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = Number(amount.replace(',', '.'))
    if (!Number.isFinite(value) || value <= 0) {
      setError('Ingresa un monto mayor a 0')
      return
    }
    onAdd({ id: crypto.randomUUID(), amount: value, category, date, note: note.trim() })
    setAmount('')
    setNote('')
    setError('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[1fr_1fr_1fr_2fr_auto]"
    >
      <label className="grid gap-1 text-sm">
        <span className="text-slate-500">Monto</span>
        <input
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          inputMode="decimal"
          placeholder="0"
          aria-label="Monto"
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-900"
        />
      </label>
      <label className="grid gap-1 text-sm">
        <span className="text-slate-500">Categoría</span>
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label="Categoría"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-slate-900"
        >
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        <span className="text-slate-500">Fecha</span>
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          aria-label="Fecha"
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-900"
        />
      </label>
      <label className="grid gap-1 text-sm">
        <span className="text-slate-500">Nota</span>
        <input
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Opcional"
          aria-label="Nota"
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-900"
        />
      </label>
      <div className="grid items-end">
        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-5 py-2 font-medium text-white transition hover:bg-slate-700"
        >
          Agregar
        </button>
      </div>
      {error !== '' && <p className="text-sm text-red-600 sm:col-span-5">{error}</p>}
    </form>
  )
}
