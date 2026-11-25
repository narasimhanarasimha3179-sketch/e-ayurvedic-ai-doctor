import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken, TokenPayload } from '../utils/token';
import { UserRole, ApiResponse } from '@e-ayurveda/types';
import { dbStore } from '../services/store.service';

export interface AuthenticatedRequest extends Request {
  user?: TokenPayload;
}

export async function authenticate(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    const response: ApiResponse = {
      success: false,
      message: 'Access denied: No Bearer token provided',
      timestamp: new Date().toISOString(),
    };
    res.status(401).json(response);
    return;
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = verifyAccessToken(token);

    // Verify user still exists and is active
    const user = await dbStore.users.findById(payload.userId);
    if (!user || !user.isActive) {
      const response: ApiResponse = {
        success: false,
        message: 'Account is deactivated or does not exist',
        timestamp: new Date().toISOString(),
      };
      res.status(401).json(response);
      return;
    }

    req.user = payload;
    next();
  } catch (err: any) {
    const response: ApiResponse = {
      success: false,
      message: 'Invalid or expired authentication token',
      error: err.message,
      timestamp: new Date().toISOString(),
    };
    res.status(401).json(response);
    return;
  }
}

export function requireRole(...roles: UserRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      const response: ApiResponse = {
        success: false,
        message: 'Authentication required',
        timestamp: new Date().toISOString(),
      };
      res.status(401).json(response);
      return;
    }

    if (!roles.includes(req.user.role)) {
      const response: ApiResponse = {
        success: false,
        message: `Forbidden: Requires one of [${roles.join(', ')}] role`,
        timestamp: new Date().toISOString(),
      };
      res.status(403).json(response);
      return;
    }

    next();
  };
}
