import { type NextRequest, NextResponse } from "next/server";
import { successResponse } from "@/lib/api/api-types";
import { COOKIE_NAME } from "@/server/auth/middleware";
import { auditService } from "@/server/audit/audit.service";
import { verifyAccessToken } from "@/server/auth/jwt";

export async function POST(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;

  if (token) {
    try {
      const payload = await verifyAccessToken(token);
      await auditService.log({
        userId: payload.userId,
        action: "USER_LOGOUT",
        entityType: "User",
        entityId: payload.userId,
      });
    } catch {
      // Token may be expired; proceed with logout anyway
    }
  }

  const response = NextResponse.json(successResponse({ message: "Logged out successfully" }));
  response.cookies.delete(COOKIE_NAME);
  response.cookies.delete("rrm_refresh_token");
  return response;
}
