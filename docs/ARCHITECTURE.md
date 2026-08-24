# Riseup Rental Manager — Architecture

## Overview

Riseup Rental Manager is a **Next.js 15** application built with the **App Router**, designed with a clean separation between UI, API, services, and database layers. It is architected to serve both a web browser and a future React Native / native mobile client.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Runtime | Node.js |
| Language | TypeScript (strict mode) |
| UI | React 19 |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Client state | TanStack Query |
| ORM | Prisma |
| Database | PostgreSQL |
| Auth tokens | JWT via `jose` |
| Password hashing | `bcryptjs` |
| Logging | Pino |
| Package manager | pnpm |

---

## Directory Structure

```
src/
├── app/                        # Next.js App Router
│   ├── (auth)/                 # Unauthenticated routes
│   │   ├── login/page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/            # Authenticated shell routes
│   │   ├── layout.tsx          # Sidebar + DashboardShell wrapper
│   │   ├── dashboard/page.tsx
│   │   ├── properties/page.tsx
│   │   ├── tenants/page.tsx
│   │   └── ...
│   ├── api/v1/                 # REST API route handlers
│   │   ├── health/route.ts
│   │   ├── auth/login/route.ts
│   │   ├── auth/logout/route.ts
│   │   └── me/route.ts
│   ├── globals.css             # Design system CSS variables
│   ├── layout.tsx              # Root layout (fonts, providers)
│   └── page.tsx                # Root → redirects to /dashboard
│
├── components/
│   ├── ui/                     # shadcn/ui primitives
│   ├── layout/                 # AppSidebar, SidebarNav
│   └── shared/                 # ui-kit.tsx, QueryProvider
│
├── features/                   # Feature modules (auth, ...)
│   └── auth/
│       ├── components/         # LoginForm
│       ├── schemas/            # Zod validation schemas
│       ├── services/           # Business logic (authService)
│       ├── repositories/       # Prisma data access (userRepository)
│       └── types/              # TypeScript interfaces
│
├── server/                     # Server-only infrastructure
│   ├── auth/                   # JWT signing/verification, middleware
│   ├── database/               # Prisma client singleton
│   ├── storage/                # File storage abstraction
│   └── audit/                  # Audit log service
│
├── lib/
│   ├── api/                    # API client, types, error class
│   ├── errors/                 # AppError, ValidationError, etc.
│   ├── format.ts               # Currency, date, month formatting
│   ├── logger/                 # Pino logger
│   ├── utils.ts                # cn() Tailwind class merger
│   └── validation/             # Environment variable schema
│
├── config/
│   └── navigation.ts           # Navigation structure
│
├── hooks/                      # Custom React hooks
├── types/                      # Shared TypeScript types
└── middleware.ts               # Next.js edge middleware (auth guard)
```

---

## App Router

### Route Groups

- `(auth)` — Contains `/login`. No sidebar. Renders directly.
- `(dashboard)` — All authenticated pages. Wrapped in `AppSidebar` + `DashboardShell`.

### Authentication Guard

`src/middleware.ts` runs at the Next.js edge layer and:
1. Extracts token from `Authorization: Bearer` header or `rrm_access_token` cookie.
2. Verifies the JWT.
3. Redirects unauthenticated browser requests to `/login`.
4. Returns 401 JSON for unauthenticated API requests.

---

## API Architecture

### Mobile-Ready REST Design

The application exposes versioned REST APIs at `/api/v1/*`. This allows a future React Native app to use the same backend without requiring Server Actions or RSC-specific patterns.

```
              ┌──────────────────┐
              │   Next.js Web    │
              └────────┬─────────┘
                       │
                       ▼
              REST API  /api/v1
                       ▲
                       │
          ┌────────────┴────────────┐
          │                         │
   React Native App            Native Apps
     (Future)                    (Future)
```

### Route Handler Pattern

Route handlers are thin — they validate input with Zod, delegate to services, and format responses:

```
Route Handler → Service → Repository → Prisma → PostgreSQL
```

Business logic lives in `src/features/*/services/`. Route handlers never call Prisma directly.

### Response Format

See `src/lib/api/api-types.ts`:

```json
{ "success": true, "data": { ... } }                   // Single resource
{ "success": true, "data": [...], "meta": { ... } }     // Paginated list
{ "success": false, "error": { "code": "...", "message": "..." } }  // Error
```

---

## Authentication

### Dual-Mode Auth (Web + Mobile)

| Client | Token location |
|---|---|
| Web browser | `rrm_access_token` httpOnly cookie |
| Mobile / API | `Authorization: Bearer <token>` header |

Both are verified by `src/server/auth/middleware.ts` using the same `verifyAccessToken()` function.

### Token Lifecycle

```
POST /api/v1/auth/login
  → bcrypt verify password
  → issue JWT access token (15m)
  → issue JWT refresh token (30d)
  → store refresh token in Session table
  → set httpOnly cookies for web
  → return access token in JSON for mobile
```

### Security Properties

- Access tokens: short-lived (15m), stateless JWT
- Refresh tokens: long-lived (30d), stored in DB for revocation
- Passwords: bcrypt with 12 rounds
- httpOnly cookies prevent XSS token theft on web
- `AUTH_SECRET` environment variable must be ≥ 32 chars

### Future-Ready For

- Password reset (requires email service integration)
- Email verification
- 2FA (TOTP)
- Device management (via Session table)
- OAuth (Google, etc.)

---

## Services and Repositories

```
features/auth/services/auth.service.ts    ← business logic
features/auth/repositories/user.repository.ts  ← Prisma queries
```

**Rule**: Services may call repositories. Route handlers call services. Route handlers never query Prisma directly.

---

## File Storage Abstraction

`src/server/storage/storage.interface.ts` defines:

```typescript
interface StorageService {
  upload(key, buffer, contentType, originalName): Promise<UploadResult>
  delete(key): Promise<void>
  getSignedUrl(key, expiresInSeconds?): Promise<string>
  getMetadata(key): Promise<FileMetadata>
}
```

`src/server/storage/index.ts` returns the configured implementation based on `STORAGE_PROVIDER`:
- `local` → `LocalStorageService` (development)
- `s3` → Future `S3StorageService`
- `r2` → Future `R2StorageService`

---

## Audit Logging

`src/server/audit/audit.service.ts` writes to the `audit_logs` table. Key properties:
- Fire-and-forget pattern (errors don't crash the request)
- All significant actions tracked with `userId`, `entityType`, `entityId`, `ipAddress`
- Never logged: passwords, tokens, sensitive PII

---

## Error Handling

`src/lib/errors/app-errors.ts` defines the error hierarchy:

```
AppError (base)
├── ValidationError     → 400
├── UnauthorizedError   → 401
├── ForbiddenError      → 403
├── NotFoundError       → 404
├── ConflictError       → 409
└── RateLimitError      → 429
```

Route handlers catch `AppError` and format them using `errorResponse()`. Prisma internals and stack traces are never sent to clients.

---

## Logging

Structured logging via `pino`:
- Development: pretty-printed with `pino-pretty`
- Production: structured JSON
- Redaction: passwords, tokens, auth headers automatically redacted
- Level controlled by `LOG_LEVEL` environment variable

---

## Backend Extraction Strategy

If Riseup Rental Manager ever needs to be split into a separate backend API service, the code is already structured for it:
- All business logic is in `src/features/*/services/`
- All DB access is in `src/features/*/repositories/`
- `src/server/` contains infrastructure shared by services
- `src/lib/` contains pure utilities (no Next.js dependency)

The Next.js route handlers (`src/app/api/v1/`) are thin wrappers and can be replaced by Express/Fastify/Hono handlers with minimal changes.
