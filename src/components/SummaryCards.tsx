import { formatMoney } from '../lib/money'

type Props = {
  currency: string
  today: number
  week: number
  month: number
  monthlyBudget: number
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
    </div>
  )
}

export function SummaryCards({ currency, today, week, month, monthlyBudget }: Props) {
  const remaining = monthlyBudget - month
  const progress = monthlyBudget > 0 ? Math.min(100, (month / monthlyBudget) * 100) : 0

  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Card title="Hoy" value={formatMoney(today, currency)} />
      <Card title="Esta semana" value={formatMoney(week, currency)} />
      <Card title="Este mes" value={formatMoney(month, currency)} />
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-sm text-slate-500">Presupuesto del mes</p>
        {monthlyBudget > 0 ? (
          <>
            <p
              className={`mt-1 text-2xl font-semibold tabular-nums ${remaining < 0 ? 'text-red-600' : 'text-emerald-600'}`}
            >
              {formatMoney(remaining, currency)}
            </p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full ${remaining < 0 ? 'bg-red-500' : 'bg-emerald-500'}`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </>
        ) : (
          <p className="mt-1 text-sm text-slate-400">Define un presupuesto en Ajustes</p>
        )}
      </div>
    </section>
  )
}
