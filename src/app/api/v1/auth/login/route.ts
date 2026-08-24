import { type NextRequest, NextResponse } from "next/server";
import { authService } from "@/features/auth/services/auth.service";
import { loginSchema } from "@/features/auth/schemas/auth.schema";
import { successResponse, errorResponse } from "@/lib/api/api-types";
import { AppError, ValidationError } from "@/lib/errors/app-errors";
import { COOKIE_NAME } from "@/server/auth/middleware";
import { auditService } from "@/server/audit/audit.service";
import { logger } from "@/lib/logger/logger";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      throw new ValidationError("Validation failed", parsed.error.flatten());
    }

    const ipAddress =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-real-ip") ??
      "unknown";

    const { user, tokens } = await authService.login(parsed.data, ipAddress);

    await auditService.log({
      userId: user.id,
      action: "USER_LOGIN",
      entityType: "User",
      entityId: user.id,
      ipAddress,
    });

    const response = NextResponse.json(
      successResponse({ user, accessToken: tokens.accessToken }),
      { status: 200 },
    );

    // Set httpOnly cookie for web browser clients
    response.cookies.set(COOKIE_NAME, tokens.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60, // 15 minutes — matches JWT expiry
    });

    // Refresh token in a separate long-lived cookie
    response.cookies.set("rrm_refresh_token", tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/v1/auth/refresh",
      maxAge: 30 * 24 * 60 * 60, // 30 days
    });

    return response;
  } catch (err) {
    if (err instanceof AppError) {
      return NextResponse.json(
        errorResponse(err.code, err.message, err.details),
        { status: err.statusCode },
      );
    }
    logger.error({ err }, "Unexpected error during login");
    return NextResponse.json(
      errorResponse("INTERNAL_ERROR", "An unexpected error occurred"),
      { status: 500 },
    );
  }
}
