import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '@e-ayurveda/types';

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error('[Error]', err);

  if (err.name === 'ZodError' || Array.isArray(err.errors)) {
    const response: ApiResponse = {
      success: false,
      message: 'Validation failed',
      error: err.errors
        ? err.errors.map((e: any) => `${e.path?.join?.('.') || ''}: ${e.message}`).join(', ')
        : err.message,
      timestamp: new Date().toISOString(),
    };
    res.status(400).json(response);
    return;
  }

  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Internal Server Error';

  const response: ApiResponse = {
    success: false,
    message,
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    timestamp: new Date().toISOString(),
  };

  res.status(statusCode).json(response);
}
