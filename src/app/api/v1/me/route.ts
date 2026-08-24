import { type NextRequest, NextResponse } from "next/server";
import { authenticateRequest } from "@/server/auth/middleware";
import { userRepository } from "@/features/auth/repositories/user.repository";
import { successResponse, errorResponse } from "@/lib/api/api-types";
import { UnauthorizedError } from "@/lib/errors/app-errors";

export async function GET(request: NextRequest) {
  try {
    const payload = await authenticateRequest(request);
    const user = await userRepository.findById(payload.userId);

    if (!user) {
      return NextResponse.json(errorResponse("NOT_FOUND", "User not found"), {
        status: 404,
      });
    }

    return NextResponse.json(
      successResponse({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        createdAt: user.createdAt.toISOString(),
      }),
    );
  } catch (err) {
    if (err instanceof UnauthorizedError) {
      return NextResponse.json(
        errorResponse(err.code, err.message),
        { status: 401 },
      );
    }
    return NextResponse.json(
      errorResponse("INTERNAL_ERROR", "Internal server error"),
      { status: 500 },
    );
  }
}
