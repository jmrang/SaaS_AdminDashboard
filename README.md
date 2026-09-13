# Business Analytics Dashboard

A responsive admin dashboard built with **React 18 + TypeScript (strict)**, **Vite**, **MUI v5**, **Recharts**, and **React Router v6**. All data is mocked locally in `src/data/mock.ts` behind typed interfaces (`src/data/types.ts`) so it can later be swapped for real API calls without touching UI code.


## Demo Website
[Business Analytics Dashboard](https://saas-admin-dashboard-sample.netlify.app/)


## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
npm run lint     # ESLint (0 warnings policy)
npm run format   # Prettier
```

Demo login: `demo@example.com` / `password123` — or any valid non-empty email + password of at least 8 characters (mocked auth).

## Features

- **Auth** — login page with validation, error states, "Remember me" (localStorage vs sessionStorage), protected routes, logout from profile menu.
- **App shell** — collapsible sidebar (icon-only mode), topbar with global search, dark/light toggle, notifications bell with unread badge and dropdown preview, profile menu; sidebar becomes a slide-out drawer below the `sm` breakpoint.
- **Dashboard** — KPI cards with trend indicators, revenue area chart with 7d/30d/90d/1y range toggle, revenue-by-category bar chart, traffic-sources donut chart, recent transactions widget.
- **Customers** — searchable/sortable table, status filter, client-side pagination via a reusable `usePagination` hook, row-click detail drawer.
- **Transactions** — full table with search/sort/pagination, status filter chips with counts, export stub button.
- **Notifications** — dedicated page grouped by Today/Earlier, read/unread state, mark-all-as-read; shared state with the topbar dropdown via context.
- **Profile & Settings** — editable profile form persisted in auth context, theme selection synced with topbar toggle, notification preference switches, change-password form (UI only).
- **Theming** — full light/dark MUI themes, persisted to localStorage, defaults to `prefers-color-scheme`.

## Structure

```
src/
  components/   # reusable UI (common/, layout/, dashboard/, customers/, transactions/)
  layouts/      # AppLayout (sidebar+topbar shell), AuthLayout
  pages/        # route-level pages
  context/      # AuthContext, ThemeContext, NotificationsContext
  data/         # mock.ts (mock data), types.ts (all model types)
  hooks/        # usePagination, useFilter, useDebounce
  theme/        # light/dark palettes, typography, component overrides
  routes/       # route definitions + ProtectedRoute
```

## Notes on responsiveness

| Breakpoint | Behavior |
| ---------- | -------- |
| `xs` (<600px) | Sidebar hidden → hamburger drawer; KPI cards stack; tables scroll horizontally |
| `sm` (≥600px) | Drawer still used for nav; cards pair up |
| `md` (≥900px) | Persistent sidebar; charts side by side |
| `lg` (≥1200px) | Full 4-column KPI row, wide chart grid |

Charts use Recharts `ResponsiveContainer` and resize fluidly at all widths.
