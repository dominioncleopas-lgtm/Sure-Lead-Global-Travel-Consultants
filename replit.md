# SURE LEAD GLOBAL

International Education & Scholarship Portal — helps students secure admissions, scholarships, internships, and study financing opportunities worldwide.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/sure-lead run dev` — run the frontend (port 24777)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Required env: `SESSION_SECRET` — JWT signing secret

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, ShadCN UI, Framer Motion
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Auth: JWT (bcryptjs + jsonwebtoken)
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for all API contracts)
- `lib/db/src/schema/` — Drizzle schema files (one file per entity)
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/sure-lead/src/pages/` — React pages (Home, About, Services, Opportunities, Blog, etc.)
- `artifacts/sure-lead/src/components/` — Shared UI components (Navbar, Footer, AdminLayout, etc.)

## Architecture decisions

- Contract-first: OpenAPI spec → Orval codegen → typed React Query hooks + Zod schemas
- All API body schemas use entity-shaped names (e.g. `ScholarshipInput`, not `CreateScholarshipBody`) to avoid Orval TS2308 collisions
- JWT tokens stored in `localStorage`; admin routes check token client-side and redirect to `/admin/login`
- Stats endpoint returns fixed milestone numbers; dashboard stats aggregate from the DB in real-time
- Dates: `timestamp` for instants (createdAt), plain `text` for user-supplied dates (deadline, preferredDate)

## Product

- **Public site**: Home, About, Services, Opportunities Portal (scholarships/universities/internships with filters+search), Success Stories, Blog, Consultation Booking, Contact
- **Admin portal**: Secure login + dashboard + full CRUD for all entities (scholarships, universities, internships, blog posts, testimonials, consultations, leads)
- **Lead generation**: WhatsApp floating button, Book Consultation CTAs on every page, lead capture forms

## Default admin credentials

- Email: `admin@sureleadglobal.com`
- Password: `admin123`

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- After editing OpenAPI spec, always re-run `pnpm --filter @workspace/api-spec run codegen` before using updated types
- API server must be restarted (workflow restart) after any route changes since it compiles with esbuild
- Frontend uses `wouter` for routing with `BASE_URL` prefix

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
