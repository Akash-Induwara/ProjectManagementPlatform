# ProjectHub

A full-stack project management workspace built with **.NET 10** and **React 19**.
Create projects, organise work on a Kanban board, assign tasks and keep an eye on
what needs attention.

[![.NET](https://img.shields.io/badge/.NET-10-512BD4?logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16+-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

![ProjectHub dashboard](docs/screenshots/dashboard.png)

## Demo

The API seeds a demo workspace on first run in Development, so there is nothing
to set up before looking around.

| Email                 | Password   |
| --------------------- | ---------- |
| `demo@projecthub.dev` | `Demo123!` |

The login page also has an **Explore the Demo** button.

## Screenshots

| Sign in                                           | Projects                                        |
| ------------------------------------------------- | ----------------------------------------------- |
| ![Sign in](docs/screenshots/login.png)            | ![Projects](docs/screenshots/projects.png)      |
| **Kanban board**                                  | **My tasks**                                    |
| ![Kanban board](docs/screenshots/project-board.png) | ![My tasks](docs/screenshots/tasks.png)       |
| **Team directory**                                |                                                 |
| ![Team](docs/screenshots/team.png)                |                                                 |

## Features

- **Authentication** — register and sign in with JWT, roles and a persisted session.
- **Dashboard** — project and task counts, workflow progress, upcoming deadlines,
  task distribution and priority charts, recent activity.
- **Projects** — create, edit and delete projects, status filters, search, sort and
  progress tracking.
- **Kanban board** — drag and drop tasks between columns, with a keyboard-accessible
  drag handle and server-backed status updates.
- **Task details** — edit title, description, status, priority, assignee, due date
  and story points; delete tasks.
- **My Tasks** — every task assigned to you, grouped by status, with an overdue notice.
- **Team** — role filters, search, member directory.
- **Account** — profile details, role permissions and session information.
- **UI details** — responsive layout, accessible dialogs and menus (Radix), loading
  skeletons, empty and error states, toast notifications, reduced-motion support.

## Tech stack

### Backend

| Technology         | Purpose                                |
| ------------------ | -------------------------------------- |
| .NET 10 Web API    | HTTP API and JWT authentication        |
| Entity Framework 10| Persistence and migrations             |
| PostgreSQL         | Relational database                    |
| AutoMapper         | Entity to DTO mapping                  |
| Scalar             | Interactive API reference              |

The API is split into **Domain**, **Application**, **Infrastructure** and **API**
projects. Controllers stay thin, services hold the business logic, and DTOs keep
entities out of the HTTP layer.

### Frontend

| Technology                 | Purpose                              |
| -------------------------- | ------------------------------------ |
| React 19 + TypeScript      | UI                                   |
| Vite                       | Dev server and build                 |
| React Router               | Routing with protected/public routes |
| TanStack Query             | Server state, caching and mutations  |
| Axios                      | HTTP client with auth interceptors   |
| React Hook Form + Zod      | Forms and validation                 |
| Tailwind CSS 4             | Styling and design tokens            |
| Radix UI                   | Accessible dialogs and menus         |
| dnd-kit                    | Kanban drag and drop                 |
| Recharts                   | Dashboard charts                     |
| date-fns                   | Date formatting                      |

## Run locally

### Prerequisites

- .NET 10 SDK
- Node.js 20+
- PostgreSQL 15+

### 1. Create the database

```sql
CREATE DATABASE projectmanagementdb;
```

Update the connection string in `backend/src/ProjectManagement.API/appsettings.json`
(or use user secrets) if your PostgreSQL username/password differ from the sample.

### 2. Start the API

```bash
dotnet dev-certs https --trust                 # once, to trust the local certificate
dotnet run --project backend/src/ProjectManagement.API --launch-profile https
```

- API: <https://localhost:7248>
- API reference (Scalar): <https://localhost:7248/scalar/v1>

On startup in Development the API applies pending migrations and seeds the demo
workspace if the demo user does not exist yet.

### 3. Start the web app

```bash
cd frontend
npm install
npm run dev
```

Open <http://localhost:3000>. The frontend reads the API URL from
`frontend/.env` (see `frontend/.env.example`).

### Build and test

```bash
# frontend
cd frontend
npm run lint
npm run build

# backend
dotnet build ProjectManagementPlatform.slnx
dotnet test ProjectManagementPlatform.slnx
```

## API overview

| Method | Endpoint                      | Description                            |
| ------ | ----------------------------- | -------------------------------------- |
| POST   | `/api/auth/register`          | Create an account                      |
| POST   | `/api/auth/login`             | Sign in and receive a JWT              |
| GET    | `/api/dashboard/stats`        | Counts, charts data and recent activity|
| GET    | `/api/projects`               | Projects visible to the current user   |
| POST   | `/api/projects`               | Create a project                       |
| PUT    | `/api/projects/{id}`          | Update a project                       |
| DELETE | `/api/projects/{id}`          | Soft-delete a project                  |
| GET    | `/api/tasks/project/{id}`     | Tasks in a project                     |
| GET    | `/api/tasks/my-tasks`         | Tasks assigned to the current user     |
| POST   | `/api/tasks`                  | Create a task                          |
| PUT    | `/api/tasks/{id}`             | Update a task                          |
| PATCH  | `/api/tasks/{id}/status`      | Move a task between Kanban columns     |
| DELETE | `/api/tasks/{id}`             | Soft-delete a task                     |
| GET    | `/api/users`                  | Team directory                         |

All project, task, dashboard and user endpoints require a bearer token.

## Notes on decisions

- **Server state lives in TanStack Query.** Mutations invalidate the affected
  queries (`projects`, `tasks`, `dashboard`) so every screen stays consistent.
- **Radix powers dialogs and the account menu.** Focus trapping, Escape handling
  and screen-reader wiring come from a tested primitive instead of custom code.
- **Pages are code-split.** Each route is loaded with `React.lazy`, keeping the
  initial bundle small.
- **Colour is never the only signal.** Status and priority badges pair a colour
  with a label and dot.
- **The dashboard does not invent data.** Deadline and overdue sections are derived
  from the tasks assigned to the signed-in user.

## Repository

Source: <https://github.com/Akash-Induwara/ProjectManagementPlatform>

## What I would do next

- Replace SHA-256 password hashing with ASP.NET Identity or BCrypt, and add refresh
  token rotation.
- Build the comments/activity feed on the existing `Comment` entity.
- Add role-based UI guards (only admins can archive or delete other people's work).
- Add Playwright end-to-end tests for login, project creation and drag and drop.
- Paginate long lists and add file attachments to tasks.

## Project structure

```text
backend/
  src/
    ProjectManagement.Domain/          # Entities and enums
    ProjectManagement.Application/     # DTOs, interfaces, mapping
    ProjectManagement.Infrastructure/  # EF Core, services, demo seeder
    ProjectManagement.API/             # Controllers, JWT setup, OpenAPI
  tests/                               # Unit and integration tests
frontend/
  src/
    components/                        # UI, layout, auth, dashboard, projects, tasks
    pages/                             # Route-level screens
    hooks/                             # React Query hooks
    services/                          # Axios API calls
    types/                             # Shared TypeScript types
    lib/                               # Axios client and query client
docs/screenshots/                      # README images
```

## License

This project is for learning and portfolio purposes.
