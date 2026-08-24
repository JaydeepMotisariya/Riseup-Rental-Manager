# Riseup Rental Manager — Database

## Stack

| Component | Choice |
|---|---|
| Database | PostgreSQL 17 |
| ORM | Prisma |
| Local development | Docker Compose |

---

## Schema Location

```
prisma/
├── schema.prisma    ← model definitions
├── migrations/      ← auto-generated migration files
└── seed.ts          ← seed script for initial data
```

---

## IDs

All primary keys use **UUID v4** (`@default(uuid())`).

- Avoids exposing predictable sequential IDs in public APIs.
- Safe to include in URLs, QR codes, share links.
- Compatible with future multi-region/distributed setups.

```prisma
model User {
  id String @id @default(uuid())
}
```

---

## Timestamps

All entities that represent mutable state include:

| Field | Prisma | SQL Type | Notes |
|---|---|---|---|
| `createdAt` | `@default(now())` | `TIMESTAMPTZ` | Set on insert |
| `updatedAt` | `@updatedAt` | `TIMESTAMPTZ` | Auto-updated by Prisma |
| `deletedAt` | manual | `TIMESTAMPTZ NULL` | Soft delete marker |

All timestamps are stored in **UTC** in PostgreSQL.

The REST API serializes timestamps as **ISO 8601** strings:
```
2026-08-24T10:30:00.000Z
```

---

## Monetary Values (Money Architecture)

### Decision: Integer Cents

All monetary amounts are stored as **integer cents** (i.e., the amount × 100).

| Display | Stored value |
|---|---|
| $1,800.00 | `180000` |
| $55.92 | `5592` |
| $119.70 | `11970` |

**Rationale:**
- JavaScript `number` (IEEE 754 double) cannot represent all decimal values exactly.
- `0.1 + 0.2 = 0.30000000000000004` — wrong for financial calculations.
- Integer arithmetic is lossless and exact.
- Avoids requiring `Decimal.js` on the client.

**Implementation:**
- Prisma field type: `Int`
- Conversion helpers in `src/lib/format.ts`:
  - `dollarsToCents(dollars)` — convert user input to storage value
  - `centsToDisplay(cents)` — convert storage value to display string

**Rounding:** All utility share calculations must use `Math.round(amount * percentage)` at the cents level, not at the dollar level.

---

## Percentage / Utility Share Architecture

### Decision: Basis Points

Utility sharing percentages are stored as **basis points** (bp):

| Percentage | Stored value |
|---|---|
| 30% | `3000` |
| 33.5% | `3350` |
| 100% | `10000` |

**Formula:**
```
tenantShareCents = Math.round(totalBillCents * basisPoints / 10000)
```

**Example:**
```
$186.40 electricity bill at 30% tenant share
= 18640 cents × 3000 / 10000
= 5592 cents
= $55.92 ✓
```

This avoids floating-point errors in percentage calculations.

---

## Soft Deletes

Important financial and tenant records must not be hard-deleted to preserve historical integrity.

Records with a `deletedAt` field are soft-deleted:
- Set `deletedAt = now()` instead of `DELETE`.
- Exclude from normal queries using `where: { deletedAt: null }`.
- Historical reports include soft-deleted records where relevant.

Entities that should use soft delete:
- `User`
- `Tenant`
- `Tenancy`
- `Lease`
- `RentCharge`
- `RentPayment`
- `UtilityBill`
- `UtilityStatement`
- `UtilityPayment`
- `FileAsset`

---

## Migration Workflow

```bash
# Create a new named migration from schema changes
pnpm db:migrate

# Apply migrations in production
npx prisma migrate deploy

# Reset database (development only — destroys data)
npx prisma migrate reset

# Regenerate Prisma client after schema change
pnpm db:generate
```

**Rule:** Never edit migration files after they have been applied to any environment. Create a new migration instead.

---

## Seed Workflow

```bash
pnpm db:seed
```

The seed script (`prisma/seed.ts`) creates:
1. Default admin user (`admin@riseup.local` / `Admin123!`)
2. Default app settings (currency, timezone, default utility share)

---

## Local Database (Docker)

```bash
docker compose up -d
```

This starts a PostgreSQL 17 container on port `5432` with:
- Database: `riseup_rental_manager`
- User: `postgres`
- Password: `password`

Connection string (also in `.env.local`):
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/riseup_rental_manager
```

---

## Production Considerations

- Use managed PostgreSQL (e.g., AWS RDS, Supabase, Neon, Railway).
- Enable connection pooling (PgBouncer or Prisma Accelerate).
- Automated daily backups with point-in-time recovery.
- Financial tables: enable table-level audit logging at the DB level for extra safety.
