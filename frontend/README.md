# ProjectHub — Frontend

React 19 + TypeScript + Vite client for ProjectHub. It talks to the .NET API in
`../backend` and expects it at `https://localhost:7248` by default.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

Copy `.env.example` to `.env` if your API runs somewhere else.

## Structure

```text
src/
  components/
    auth/       Auth shell, protected/public route guards
    dashboard/  Stats, charts, activity, deadlines
    layout/     Sidebar, header and main layout
    projects/   Project cards and project modals
    tasks/      Kanban board, task cards and task modals
    ui/         Button, Input, Select, Textarea, Card, Badge, Avatar, Modal
  pages/        One component per route
  hooks/        TanStack Query hooks and mutations
  services/     Typed API calls
  types/        Shared TypeScript types
  lib/          Axios client, query client, class helper
```

## Notes

- Protected routes are wrapped in `ProtectedRoute`; signed-in users are redirected
  away from `/login` and `/register`.
- Access tokens are stored in `localStorage` and attached by an Axios request
  interceptor. A `401` response clears the session and redirects to sign in.
- Each route is lazy-loaded so charts and the Kanban bundle only load when needed.
- Design tokens live in `src/index.css` (`@theme`). The UI uses one blue accent,
  slate neutrals and consistent spacing instead of per-component colours.
