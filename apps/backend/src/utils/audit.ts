import { Request } from 'express';
import { dbStore } from '../services/store.service';

export async function logAuditEvent(
  req: Request | null,
  action: string,
  resourceType: string,
  resourceId?: string,
  details?: any
): Promise<void> {
  try {
    const actorUserId = (req as any)?.user?.userId;
    const actorRole = (req as any)?.user?.role || 'anonymous';
    const ipAddress = req?.ip || req?.socket?.remoteAddress;
    const userAgent = req?.headers['user-agent'];

    await dbStore.auditLogs.create({
      actorUserId,
      actorRole,
      action,
      resourceType,
      resourceId,
      ipAddress,
      userAgent,
      details,
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    console.error('[AuditLog] Failed to record audit log:', err.message);
  }
}
