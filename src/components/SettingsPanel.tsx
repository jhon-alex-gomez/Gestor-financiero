import { useRef } from 'react'
import type { Settings } from '../types'

type Props = {
  settings: Settings
  onChange: (settings: Settings) => void
  onExportJSON: () => void
  onExportCSV: () => void
  onImport: (file: File) => void
  onClear: () => void
}

const CURRENCIES = ['COP', 'USD', 'EUR', 'MXN', 'ARS', 'CLP', 'PEN']

export function SettingsPanel({ settings, onChange, onExportJSON, onExportCSV, onImport, onClear }: Props) {
  const fileInput = useRef<HTMLInputElement>(null)

  return (
    <section className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[1fr_1fr_auto]">
      <label className="grid gap-1 text-sm">
        <span className="text-slate-500">Moneda</span>
        <select
          value={settings.currency}
          onChange={(event) => onChange({ ...settings, currency: event.target.value })}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-slate-900"
        >
          {CURRENCIES.map((code) => (
            <option key={code} value={code}>
              {code}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        <span className="text-slate-500">Presupuesto mensual</span>
        <input
          value={settings.monthlyBudget === 0 ? '' : String(settings.monthlyBudget)}
          onChange={(event) => {
            const value = Number(event.target.value.replace(',', '.'))
            onChange({ ...settings, monthlyBudget: Number.isFinite(value) ? value : 0 })
          }}
          inputMode="decimal"
          placeholder="0"
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-900"
        />
      </label>
      <div className="flex flex-wrap items-end gap-2">
        <button type="button" onClick={onExportJSON} className="rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50">
          Exportar JSON
        </button>
        <button type="button" onClick={onExportCSV} className="rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50">
          Exportar CSV
        </button>
        <button
          type="button"
          onClick={() => fileInput.current?.click()}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50"
        >
          Importar JSON
        </button>
        <button
          type="button"
          onClick={onClear}
          className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
        >
          Borrar todo
        </button>
        <input
          ref={fileInput}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (file !== undefined) onImport(file)
            event.target.value = ''
          }}
        />
      </div>
    </section>
  )
}
