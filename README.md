# Mis Gastos

Registro de gastos diarios, semanales y mensuales. Funciona 100% en el navegador: **sin base de datos ni backend**, los datos se guardan en `localStorage`.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- Recharts (gráficas) y date-fns (fechas, locale es)

## Requisitos

Node 22 (ver `.nvmrc`).

## Uso

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/ (sitio estático)
npm run preview
npm run lint
```

## Funcionalidades

- Alta rápida de gastos: monto, categoría, fecha y nota.
- Resumen de hoy, esta semana y este mes, más presupuesto mensual opcional.
- Navegación por periodo (día / semana / mes) hacia atrás y adelante.
- Filtro por categoría y búsqueda por nota.
- Gráfica de dona por categoría y barras de evolución diaria del periodo.
- Exportar a JSON/CSV, importar JSON y borrar todos los datos.

## Nota sobre los datos

Al no existir base de datos, los gastos viven solo en el navegador donde se registran. Usa **Exportar JSON** periódicamente como respaldo y **Importar JSON** para restaurarlos en otro navegador o dispositivo.

## Despliegue

`npm run build` produce un sitio estático en `dist/`, publicable en Vercel, Netlify, Cloudflare Pages o GitHub Pages.
