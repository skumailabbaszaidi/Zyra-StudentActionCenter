import { Request, Response, NextFunction } from 'express';
import httpStatus from 'http-status';
import ApiError from '../utils/ApiError';

const errorHandler = (err: Error, req: Request, res: Response, _next: NextFunction) => {
  const requestId = req.headers['x-request-id'] as string;

  let statusCode: number = httpStatus.INTERNAL_SERVER_ERROR;
  let message = 'Internal Server Error';

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
  }

  console.error(
    `[${new Date().toISOString()}] ERROR ${req.method} ${req.originalUrl} ${statusCode} | reqId=${requestId} | ${err.message}`
  );

  res.status(statusCode).json({
    code: statusCode,
    message,
    requestId,
  });
};

export default errorHandler;
