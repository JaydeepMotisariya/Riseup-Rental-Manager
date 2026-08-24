import { type NextRequest } from "next/server";
import { verifyAccessToken, type AccessTokenPayload } from "./jwt";
import { UnauthorizedError } from "@/lib/errors/app-errors";

const COOKIE_NAME = "rrm_access_token";

/**
 * Extract bearer/cookie token from the request.
 * Supports both:
 *   - Web: httpOnly cookie `rrm_access_token`
 *   - Mobile/API: `Authorization: Bearer <token>`
 */
export function extractToken(req: NextRequest): string | null {
  // 1. Try Authorization header (mobile / API clients)
  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }
  // 2. Try httpOnly cookie (web browser)
  return req.cookies.get(COOKIE_NAME)?.value ?? null;
}

/**
 * Authenticate a request. Returns the decoded token payload.
 * Throws UnauthorizedError if no valid token is present.
 */
export async function authenticateRequest(
  req: NextRequest,
): Promise<AccessTokenPayload> {
  const token = extractToken(req);
  if (!token) throw new UnauthorizedError();

  try {
    return await verifyAccessToken(token);
  } catch {
    throw new UnauthorizedError("Invalid or expired token");
  }
}

export { COOKIE_NAME };
