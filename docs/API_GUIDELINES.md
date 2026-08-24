# Riseup Rental Manager — API Guidelines

## Versioning

All APIs are versioned at the path level:

```
/api/v1/...
```

When breaking changes are required, a new version path (`/api/v2/...`) is introduced alongside the existing one with a documented deprecation period.

---

## Base URL

| Environment | Base URL |
|---|---|
| Development | `http://localhost:3000/api/v1` |
| Production | `https://<domain>/api/v1` |

---

## HTTP Methods

| Method | Usage |
|---|---|
| `GET` | Retrieve a resource or list |
| `POST` | Create a resource or perform an action |
| `PUT` | Full replacement of a resource |
| `PATCH` | Partial update of a resource |
| `DELETE` | Delete or soft-delete a resource |

---

## HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No content (DELETE success) |
| 400 | Bad request / validation error |
| 401 | Unauthenticated |
| 403 | Forbidden |
| 404 | Not found |
| 409 | Conflict |
| 429 | Rate limited |
| 500 | Internal server error |

---

## Response Format

### Success — Single Resource

```json
{
  "success": true,
  "data": {
    "id": "...",
    "email": "..."
  }
}
```

### Success — List (Paginated)

```json
{
  "success": true,
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "totalPages": 3
  }
}
```

### Error

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed",
    "details": {
      "fieldErrors": {
        "email": ["Invalid email address"]
      }
    }
  }
}
```

---

## Error Codes

| Code | HTTP | Description |
|---|---|---|
| `VALIDATION_ERROR` | 400 | Request body/query failed Zod schema |
| `UNAUTHORIZED` | 401 | No or invalid authentication token |
| `FORBIDDEN` | 403 | Authenticated but lacks permission |
| `NOT_FOUND` | 404 | Resource does not exist |
| `CONFLICT` | 409 | Resource already exists or state conflict |
| `RATE_LIMIT` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Unexpected server error |

---

## Authentication

### Web Clients

Access token is stored in an `httpOnly` cookie set by the login endpoint. No manual header required.

### Mobile / API Clients

Include the access token in the `Authorization` header:

```http
Authorization: Bearer <access-token>
```

### Login

```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "secret"
}
```

Response:

```json
{
  "success": true,
  "data": {
    "user": { "id": "...", "email": "...", "name": "...", "role": "ADMIN" },
    "accessToken": "<jwt>"
  }
}
```

### Logout

```http
POST /api/v1/auth/logout
```

---

## Pagination

Paginated list endpoints accept:

| Query param | Default | Description |
|---|---|---|
| `page` | `1` | Page number (1-indexed) |
| `limit` | `20` | Items per page (max: 100) |

---

## Filtering

Filtering uses query parameters. Examples:

```
GET /api/v1/tenants?status=Active
GET /api/v1/rent?month=2026-08
GET /api/v1/expenses?category=Maintenance&from=2026-01-01&to=2026-12-31
```

---

## Sorting

```
GET /api/v1/rent?sort=dueDate&order=asc
```

| Param | Values |
|---|---|
| `sort` | Field name |
| `order` | `asc` \| `desc` |

---

## Resource Naming

- Plural nouns for collections: `/tenants`, `/properties`, `/rent-charges`
- Kebab-case for multi-word: `/rent-charges`, `/utility-bills`
- Nested resources for belonging relationships: `/tenancies/:id/payments`

---

## DTO Conventions

- DTOs (Data Transfer Objects) are defined in `src/features/*/schemas/` using Zod.
- Prisma model objects must **never** be returned directly from API responses.
- Sensitive fields (e.g., `passwordHash`, `refreshToken`) must be stripped before serialization.

---

## Mobile API Requirements

The REST API at `/api/v1` is designed to be the source of truth for both web and mobile clients.

- All mobile clients must use `Authorization: Bearer` header authentication.
- Access tokens have a 15-minute expiry; mobile clients must implement silent refresh.
- Future: refresh token endpoint at `POST /api/v1/auth/refresh`.
- No business logic must be locked into Server Actions or RSC-only patterns.

---

## Future: OpenAPI / Swagger

A machine-readable API specification should be added as the API surface grows. Recommended: `zod-to-openapi` or `@anatine/zod-nestjs` pattern to derive OpenAPI from the existing Zod schemas.
