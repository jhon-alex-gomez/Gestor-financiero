import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { CATEGORY_COLORS } from '../types'
import { formatMoney } from '../lib/money'

type CategoryDatum = { category: string; total: number }
type DailyDatum = { label: string; total: number }

function moneyFormatter(currency: string) {
  return (value: unknown): string => formatMoney(typeof value === 'number' ? value : 0, currency)
}

export function CategoryChart({ data, currency }: { data: CategoryDatum[]; currency: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-medium text-slate-500">Por categoría</h2>
      {data.length === 0 ? (
        <p className="py-12 text-center text-sm text-slate-400">Sin datos en este periodo</p>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie data={data} dataKey="total" nameKey="category" innerRadius={55} outerRadius={90} paddingAngle={2}>
              {data.map((item) => (
                <Cell key={item.category} fill={CATEGORY_COLORS[item.category] ?? '#64748b'} />
              ))}
            </Pie>
            <Tooltip formatter={moneyFormatter(currency)} />
          </PieChart>
        </ResponsiveContainer>
      )}
      <ul className="mt-2 grid gap-1 text-sm">
        {data.map((item) => (
          <li key={item.category} className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: CATEGORY_COLORS[item.category] ?? '#64748b' }}
              />
              {item.category}
            </span>
            <span className="tabular-nums text-slate-600">{formatMoney(item.total, currency)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function DailyChart({ data, currency }: { data: DailyDatum[]; currency: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-medium text-slate-500">Evolución del periodo</h2>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 16, right: 8, left: 8, bottom: 0 }}>
          <XAxis dataKey="label" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 11 }} width={60} />
          <Tooltip formatter={moneyFormatter(currency)} />
          <Bar dataKey="total" fill="#0f172a" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
