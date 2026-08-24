# Riseup Rental Manager

A production-ready **Next.js 15** application for managing rental properties, tenants, rent, utilities, documents and notices — designed for individual homeowners who rent part of their property.

> **Simple enough for one homeowner, structured enough to grow into a complete rental-management platform.**

---

## Overview

Riseup Rental Manager eliminates scattered spreadsheets, WhatsApp messages and manual calculations by bringing everything into one secure, organized application.

### Core capabilities (roadmap)

- Tenant profiles, employment information and documents
- Lease management with full history
- Monthly rent tracking and payment recording
- Automatic utility share calculation (electricity, gas, water)
- Monthly utility statement generation (PDF + WhatsApp sharing)
- Notices and communication history
- Maintenance and inspection tracking
- Expense management
- Comprehensive reports for accounting
- Complete audit trail of all actions

---

## Technology Stack

| Category | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Runtime | Node.js |
| Language | TypeScript (strict) |
| UI | React 19 |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Client data | TanStack Query |
| ORM | Prisma |
| Database | PostgreSQL |
| Auth | Custom JWT (jose + bcryptjs) |
| Logging | Pino |
| Package manager | pnpm |
| Testing | Vitest + Playwright |

---

## Architecture

The application uses a **feature-oriented architecture** with strict layer separation:

```
Route Handler (thin)
        ↓
Service (business logic)
        ↓
Repository (data access)
        ↓
Prisma
        ↓
PostgreSQL
```

The REST API at `/api/v1` is designed to serve both the web UI and a future React Native mobile application.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for full details.

---

## Local Requirements

- **Node.js** 20+
- **pnpm** 10+
- **Docker** (for local PostgreSQL)

---

## Installation

```bash
# Install dependencies
pnpm install
```

---

## Environment Setup

```bash
# Copy the example environment file
cp .env.example .env.local

# Edit .env.local with your values
# Required: DATABASE_URL, AUTH_SECRET
```

Generate a secure `AUTH_SECRET`:

```bash
openssl rand -base64 64
```

---

## PostgreSQL Setup

```bash
# Start local PostgreSQL (runs in the background)
docker compose up -d

# Verify it started
docker compose ps
```

The container exposes PostgreSQL on port `5432` with:
- Database: `riseup_rental_manager`
- User: `postgres`
- Password: `password`

---

## Prisma Setup

```bash
# Generate Prisma client
pnpm db:generate

# Run migrations (creates tables)
pnpm db:migrate

# Seed with initial data (default admin user + settings)
pnpm db:seed
```

Default seed credentials:
- Email: `admin@riseup.local`
- Password: `Admin123!`

---

## Running Development

```bash
# Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) — you will be redirected to `/login`.

---

## Testing

```bash
# Run unit/integration tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run end-to-end tests (requires dev server running)
pnpm test:e2e
```

---

## Linting & Formatting

```bash
# Lint
pnpm lint

# Type check
pnpm typecheck

# Format
pnpm format

# Check formatting
pnpm format:check
```

---

## Production Build

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

---

## Prisma Commands

```bash
# Generate Prisma client (run after schema changes)
pnpm db:generate

# Create and apply a new migration
pnpm db:migrate

# Open Prisma Studio (visual DB browser)
pnpm db:studio

# Run seed script
pnpm db:seed
```

---

## Directory Structure

```
.
├── docs/                       # Architecture and design documentation
│   ├── ARCHITECTURE.md
│   ├── API_GUIDELINES.md
│   ├── DATABASE.md
│   ├── SECURITY.md
│   └── UI_DESIGN_SYSTEM.md
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── seed.ts                 # Seed script
├── public/
│   └── images/
│       └── auth-side.jpg       # Login page background image
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/login/       # Login page
│   │   ├── (dashboard)/        # Authenticated routes
│   │   ├── api/v1/             # REST API endpoints
│   │   ├── globals.css         # Design tokens (CSS variables)
│   │   └── layout.tsx          # Root layout + font loading
│   ├── components/
│   │   ├── layout/             # AppSidebar, SidebarNav
│   │   └── shared/             # ui-kit, QueryProvider
│   ├── config/
│   │   └── navigation.ts       # Navigation structure
│   ├── features/
│   │   └── auth/               # Auth feature (login, schemas, service, repo)
│   ├── lib/
│   │   ├── api/                # API client + types
│   │   ├── errors/             # AppError hierarchy
│   │   ├── format.ts           # Currency + date formatting
│   │   ├── logger/             # Pino logger
│   │   ├── utils.ts            # cn() utility
│   │   └── validation/         # Env validation with Zod
│   ├── server/
│   │   ├── auth/               # JWT + middleware
│   │   ├── database/           # Prisma singleton
│   │   ├── storage/            # File storage abstraction
│   │   └── audit/              # Audit log service
│   └── middleware.ts           # Auth guard (edge)
├── tests/
│   └── e2e/                    # Playwright E2E tests
├── docker-compose.yml
├── next.config.ts
├── prisma/schema.prisma
└── package.json
```

---

## API Endpoints

| Method | Path | Auth | Description |
|---|---|---|---|
| `GET` | `/api/v1/health` | No | Health check |
| `POST` | `/api/v1/auth/login` | No | Authenticate |
| `POST` | `/api/v1/auth/logout` | Cookie | Sign out |
| `GET` | `/api/v1/me` | Yes | Current user |

See [docs/API_GUIDELINES.md](docs/API_GUIDELINES.md) for full REST API conventions.

---

## Database Models (Foundation)

| Model | Description |
|---|---|
| `User` | Application users (landlord/admin) |
| `Session` | Auth sessions + refresh tokens |
| `FileAsset` | Uploaded file tracking |
| `AuditLog` | Immutable action history |
| `AppSetting` | Key-value configuration |

See [docs/DATABASE.md](docs/DATABASE.md) for money/percentage architecture and migration workflow.

---

## UI Design System

The visual design is based on the original prototype (`Easy Rent Manager/`). Key design tokens:

- **Background:** `oklch(0.974 0.008 92)` — warm paper/cream
- **Primary:** `oklch(0.4 0.085 166)` — deep spruce green
- **Sidebar:** `oklch(0.24 0.035 170)` — very dark spruce green
- **Fonts:** Public Sans (UI), Fraunces (headings), IBM Plex Mono (numbers)

The original prototype in `Easy Rent Manager/` is preserved as the visual reference and must not be deleted.

See [docs/UI_DESIGN_SYSTEM.md](docs/UI_DESIGN_SYSTEM.md) for full token reference.

---

## Documentation

| Document | Description |
|---|---|
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Full application architecture |
| [API_GUIDELINES.md](docs/API_GUIDELINES.md) | REST API conventions and standards |
| [DATABASE.md](docs/DATABASE.md) | PostgreSQL, Prisma, money, migrations |
| [SECURITY.md](docs/SECURITY.md) | Authentication, secrets, PII, backups |
| [UI_DESIGN_SYSTEM.md](docs/UI_DESIGN_SYSTEM.md) | Colors, typography, layout tokens |
