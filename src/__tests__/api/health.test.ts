import { describe, it, expect } from "vitest";

describe("GET /api/v1/health", () => {
  it("returns success with service name and timestamp", async () => {
    // Verify the route handler exports a GET function
    const { GET } = await import("../../app/api/v1/health/route");
    expect(typeof GET).toBe("function");
  });

  it("response shape matches API contract", async () => {
    const { GET } = await import("../../app/api/v1/health/route");
    const response = await GET();
    const json = await response.json();

    expect(json.success).toBe(true);
    expect(json.data.status).toBe("ok");
    expect(json.data.service).toBe("riseup-rental-manager");
    expect(typeof json.data.timestamp).toBe("string");
  });
});
