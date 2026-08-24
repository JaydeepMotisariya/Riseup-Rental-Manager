import { NextResponse } from "next/server";
import { successResponse } from "@/lib/api/api-types";

export async function GET() {
  return NextResponse.json(
    successResponse({
      status: "ok",
      service: "riseup-rental-manager",
      timestamp: new Date().toISOString(),
      version: process.env.npm_package_version ?? "0.1.0",
    }),
    { status: 200 },
  );
}
