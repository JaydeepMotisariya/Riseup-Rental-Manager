import { PrismaClient } from "@prisma/client";

function makePrisma() {
  return new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });
}

type PrismaGlobal = { prisma?: PrismaClient };

const g = globalThis as unknown as PrismaGlobal;

export const prisma: PrismaClient = g.prisma ?? makePrisma();

if (process.env.NODE_ENV !== "production") {
  g.prisma = prisma;
}
