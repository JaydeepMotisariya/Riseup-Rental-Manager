import { prisma } from "@/server/database/prisma";
import { logger } from "@/lib/logger/logger";
import type { Prisma } from "@prisma/client";

export type AuditAction =
  | "USER_LOGIN"
  | "USER_LOGOUT"
  | "USER_CREATED"
  | "USER_UPDATED"
  | "DOCUMENT_UPLOADED"
  | "DOCUMENT_VIEWED"
  | "DOCUMENT_DOWNLOADED"
  | "DOCUMENT_DELETED"
  | "SETTING_UPDATED"
  | string; // Allow future action strings

export interface CreateAuditLogInput {
  userId?: string;
  action: AuditAction;
  entityType?: string;
  entityId?: string;
  metadata?: Prisma.InputJsonValue;
  ipAddress?: string;
}

export const auditService = {
  async log(input: CreateAuditLogInput): Promise<void> {
    try {
      await prisma.auditLog.create({
        data: {
          userId: input.userId,
          action: input.action,
          entityType: input.entityType,
          entityId: input.entityId,
          metadata: input.metadata,
          ipAddress: input.ipAddress,
        },
      });
    } catch (err) {
      // Audit log failures must never crash the main request
      logger.error({ err, input }, "Failed to write audit log");
    }
  },
};
