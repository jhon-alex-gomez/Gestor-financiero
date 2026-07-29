import { useEffect, useMemo, useState } from 'react'
import { ExpenseForm } from './components/ExpenseForm'
import { ExpenseList } from './components/ExpenseList'
import { SummaryCards } from './components/SummaryCards'
import { CategoryChart, DailyChart } from './components/Charts'
import { SettingsPanel } from './components/SettingsPanel'
import { dailyTotals, filterByPeriod, periodLabel, periodRange, shiftAnchor } from './lib/dates'
import { downloadFile, toCSV } from './lib/csv'
import { loadExpenses, loadSettings, parseExpenses, saveExpenses, saveSettings } from './lib/storage'
import { CATEGORIES } from './types'
import type { Expense, Period, Settings } from './types'

const PERIOD_LABELS: Record<Period, string> = { day: 'Día', week: 'Semana', month: 'Mes' }

function sum(expenses: Expense[]): number {
  return expenses.reduce((total, expense) => total + expense.amount, 0)
}

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>(loadExpenses)
  const [settings, setSettings] = useState<Settings>(loadSettings)
  const [period, setPeriod] = useState<Period>('month')
  const [anchor, setAnchor] = useState(() => new Date())
  const [categoryFilter, setCategoryFilter] = useState('todas')
  const [search, setSearch] = useState('')
  const [showSettings, setShowSettings] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    saveExpenses(expenses)
  }, [expenses])

  useEffect(() => {
    saveSettings(settings)
  }, [settings])

  const today = new Date()
  const periodExpenses = useMemo(() => filterByPeriod(expenses, period, anchor), [expenses, period, anchor])

  const visibleExpenses = useMemo(() => {
    const query = search.trim().toLowerCase()
    return periodExpenses
      .filter((expense) => categoryFilter === 'todas' || expense.category === categoryFilter)
      .filter(
        (expense) =>
          query === '' ||
          expense.note.toLowerCase().includes(query) ||
          expense.category.toLowerCase().includes(query),
      )
      .sort((a, b) => (a.date === b.date ? 0 : a.date < b.date ? 1 : -1))
  }, [periodExpenses, categoryFilter, search])

  const byCategory = useMemo(() => {
    const totals = new Map<string, number>()
    for (const expense of visibleExpenses) {
      totals.set(expense.category, (totals.get(expense.category) ?? 0) + expense.amount)
    }
    return [...totals.entries()]
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total)
  }, [visibleExpenses])

  const daily = useMemo(() => {
    const { start, end } = periodRange(period, anchor)
    return dailyTotals(visibleExpenses, start, end)
  }, [visibleExpenses, period, anchor])

  function addExpense(expense: Expense) {
    setExpenses((current) => [expense, ...current])
  }

  function deleteExpense(id: string) {
    setExpenses((current) => current.filter((expense) => expense.id !== id))
  }

  function importFile(file: File) {
    void file.text().then((text) => {
      try {
        setExpenses(parseExpenses(text))
        setMessage('Datos importados correctamente')
      } catch (error) {
        setMessage(error instanceof Error ? error.message : 'No se pudo importar el archivo')
      }
    })
  }

  function clearAll() {
    if (window.confirm('¿Borrar todos los gastos guardados?')) {
      setExpenses([])
      setMessage('Se borraron todos los gastos')
    }
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-5 px-4 py-8">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Mis Gastos</h1>
          <p className="text-sm text-slate-500">Registro diario, semanal y mensual · guardado en este navegador</p>
        </div>
        <button
          type="button"
          onClick={() => setShowSettings((value) => !value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm hover:bg-slate-50"
        >
          {showSettings ? 'Ocultar ajustes' : 'Ajustes'}
        </button>
      </header>

      {showSettings && (
        <SettingsPanel
          settings={settings}
          onChange={setSettings}
          onExportJSON={() => downloadFile('gastos.json', JSON.stringify(expenses, null, 2), 'application/json')}
          onExportCSV={() => downloadFile('gastos.csv', toCSV(expenses), 'text/csv')}
          onImport={importFile}
          onClear={clearAll}
        />
      )}

      {message !== '' && (
        <p className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white">
          {message}{' '}
          <button type="button" onClick={() => setMessage('')} className="ml-2 underline">
            cerrar
          </button>
        </p>
      )}

      <ExpenseForm onAdd={addExpense} />

      <SummaryCards
        currency={settings.currency}
        today={sum(filterByPeriod(expenses, 'day', today))}
        week={sum(filterByPeriod(expenses, 'week', today))}
        month={sum(filterByPeriod(expenses, 'month', today))}
        monthlyBudget={settings.monthlyBudget}
      />

      <section className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex rounded-lg bg-slate-100 p-1">
          {(Object.keys(PERIOD_LABELS) as Period[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setPeriod(item)
                setAnchor(new Date())
              }}
              className={`rounded-md px-3 py-1.5 text-sm transition ${
                period === item ? 'bg-white font-medium shadow-sm' : 'text-slate-500'
              }`}
            >
              {PERIOD_LABELS[item]}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Periodo anterior"
            onClick={() => setAnchor((current) => shiftAnchor(period, current, -1))}
            className="rounded-lg border border-slate-300 px-2 py-1 hover:bg-slate-50"
          >
            ‹
          </button>
          <span className="min-w-44 text-center text-sm font-medium capitalize">{periodLabel(period, anchor)}</span>
          <button
            type="button"
            aria-label="Periodo siguiente"
            onClick={() => setAnchor((current) => shiftAnchor(period, current, 1))}
            className="rounded-lg border border-slate-300 px-2 py-1 hover:bg-slate-50"
          >
            ›
          </button>
        </div>
        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          aria-label="Filtrar por categoría"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="todas">Todas las categorías</option>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar nota…"
          aria-label="Buscar"
          className="min-w-40 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <span className="ml-auto text-sm text-slate-500">
          {visibleExpenses.length} gasto{visibleExpenses.length === 1 ? '' : 's'}
        </span>
      </section>

      <section className="grid gap-3 lg:grid-cols-2">
        <CategoryChart data={byCategory} currency={settings.currency} />
        <DailyChart data={daily} currency={settings.currency} />
      </section>

      <ExpenseList expenses={visibleExpenses} currency={settings.currency} onDelete={deleteExpense} />
    </div>
  )
}
