# Riseup Rental Manager — Security

## Authentication

### Password Handling
- Passwords hashed with **bcrypt** (12 rounds).
- Plaintext passwords are never logged, stored, or returned from APIs.
- Minimum password length: 8 characters, with uppercase + numeric requirements.

### JWT Tokens
- Signed with **HMAC-SHA256** using `AUTH_SECRET`.
- Access tokens expire in **15 minutes**.
- Refresh tokens expire in **30 days** and are stored in the `sessions` table.
- Tokens can be revoked by deleting the `Session` record.

### Cookie Security
- Access token stored in `httpOnly` cookie: prevents XSS-based token theft.
- `Secure` flag enabled in production: HTTPS-only.
- `SameSite: lax`: prevents CSRF in most scenarios.
- Refresh token cookie scoped to `/api/v1/auth/refresh` path only.

### Mobile Bearer Tokens
- Mobile clients receive access tokens in the JSON response body.
- Must send `Authorization: Bearer <token>` on each request.
- Mobile clients must implement silent refresh before token expiry.

---

## Authorization

- Current initial scope: single admin user with full access.
- `UserRole` enum in Prisma (`ADMIN`, `MANAGER`, `VIEWER`) is prepared for future RBAC.
- Route handlers must verify role claims from the JWT payload before taking action.

---

## Secret Handling

- `AUTH_SECRET`: ≥ 32 characters, generated with `openssl rand -base64 64`.
- Never commit `.env.local` or any real secret to version control.
- `.env.example` contains only placeholder values.
- In production: use environment variable injection from secrets manager (AWS Secrets Manager, Doppler, etc.).

---

## PII Protection

The following sensitive information must **never** be stored:
- Online banking passwords
- Credit card numbers or CVVs
- SIN (Social Insurance Number)
- Banking login credentials

The following is allowed:
- Bank account nicknames (e.g., "TD Chequing")
- Tenant personal information required for legitimate rental administration

---

## Logging Restrictions

Pino is configured to redact:
- `password`, `*.password`
- `token`, `*.token`
- `accessToken`, `*.accessToken`
- `refreshToken`, `*.refreshToken`
- `authorization` HTTP header

Never log complete HTTP request bodies containing user credentials.

---

## File Security

- Uploaded files are not served statically from the public directory.
- File access must go through the application API with authentication.
- Signed URLs with short expiry (default: 1 hour) are used for file downloads.
- File types are validated on upload (MIME type + extension).
- Maximum file size limits must be enforced server-side.

---

## Encryption

### In Transit
- All production traffic must use **TLS 1.2+** (HTTPS).
- HTTP to HTTPS redirect at the load balancer level.

### At Rest
- Database encryption at rest via the managed PostgreSQL provider.
- File storage encryption at rest via S3/R2 server-side encryption.

---

## Security Headers

The following headers are set on all responses via `next.config.ts`:

| Header | Value |
|---|---|
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `X-XSS-Protection` | `1; mode=block` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |

Production deployments should additionally set:
- `Content-Security-Policy`
- `Strict-Transport-Security` (HSTS)
- `Permissions-Policy`

---

## Rate Limiting

Rate limiting is not yet implemented in the application layer.

For production deployments, implement at the edge (Cloudflare, Vercel Edge, NGINX) to protect:
- `/api/v1/auth/login` (max 5 requests per minute per IP)
- All authenticated API endpoints

---

## OWASP Top 10 Considerations

| Risk | Mitigation |
|---|---|
| Injection | Prisma parameterized queries; Zod input validation |
| Broken Authentication | JWT with expiry; httpOnly cookies; bcrypt |
| Sensitive Data Exposure | Redacted logs; encrypted transport; no PII in URLs |
| Insecure Direct Object References | Resource ownership checked in services |
| Security Misconfiguration | Security headers; no debug mode in production |
| XSS | React auto-escaping; httpOnly cookies |
| CSRF | SameSite cookie; same-origin API |

---

## Backups

- **Database:** Automated daily backups from managed PostgreSQL. Point-in-time recovery recommended.
- **Files:** S3/R2 versioning or lifecycle policies.
- Recovery procedures should be tested quarterly.

---

## Future: Two-Factor Authentication

The architecture is prepared for 2FA:
- `Session` table can store `mfaVerified: Boolean` flag.
- JWT can include `mfa_verified` claim.
- TOTP (Time-based One-Time Password) via `otpauth` library recommended.

---

## Responsible Disclosure

Security issues should be reported directly to the project owner rather than publicly disclosed before a fix is available.
