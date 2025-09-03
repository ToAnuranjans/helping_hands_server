import { Request, Response, NextFunction } from 'express';

/**
 * Extended Error interface with optional status code
 */
export interface AppError extends Error {
    status?: number;
}

/**
 * Error response structure
 */
interface ErrorResponse {
    message: string;
}

/**
 * Global error handler middleware
 * @param err - Error object with optional status
 * @param req - Express request object
 * @param res - Express response object
 * @param _next - Express next function (unused)
 */
export const errorHandler = (err: AppError, req: Request, res: Response, _: NextFunction): void => {
    // Log the error for debugging
    console.error('Error:', {
        message: err.message,
        stack: err.stack,
        status: err.status,
    });

    const response: ErrorResponse = {
        message: err.message || 'Internal Server Error',
    };

    res.status(err.status || 500).json(response);
};
