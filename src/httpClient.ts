import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
import { ApiError } from './types/apiError';
import { ErrorResponse } from './types/errorResponse';

interface RequestOptions extends AxiosRequestConfig {
    retryCount?: number;
    retryDelay?: number;
}

/**
 * HTTP request methods supported by the sendAsync utility
 */
export enum HttpMethod {
    GET = 'GET',
    POST = 'POST',
    PUT = 'PUT',
    DELETE = 'DELETE',
}

/**
 * Custom error class for HTTP requests
 */
export class HttpError extends Error {
    /**
     * Creates a new HttpError instance
     * @param statusCode - HTTP status code
     * @param message - Error message
     * @param response - Optional error response data
     */
    constructor(
        public readonly statusCode: number,
        public readonly message: string,
        public readonly response?: ErrorResponse,
    ) {
        super(message);
        this.name = 'HttpError';

        // Maintains proper stack trace for where our error was thrown (only available on V8)
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, HttpError);
        }
    }

    /**
     * Returns a string representation of the error
     */
    public toString(): string {
        return `[${this.name}] ${this.statusCode}: ${this.message}`;
    }

    /**
     * Serializes the error for logging/debugging
     */
    public toJSON(): Record<string, unknown> {
        return {
            name: this.name,
            statusCode: this.statusCode,
            message: this.message,
            response: this.response,
            stack: this.stack,
        };
    }
}

/**
 * Generic HTTP client utility for making API requests
 */
export class HttpClient {
    private static readonly DEFAULT_TIMEOUT = 30000; // 30 seconds
    private static readonly DEFAULT_RETRY_COUNT = 3;
    private static readonly DEFAULT_RETRY_DELAY = 1000; // 1 second

    /**
     * Send an HTTP request with automatic retries and error handling
     * @param url - The endpoint URL
     * @param method - HTTP method (GET, POST, PUT, DELETE)
     * @param data - Request payload (optional)
     * @param options - Additional request options
     * @returns Promise with the response data
     */
    public static async sendAsync<T, D>(
        url: string,
        method: HttpMethod,
        data?: D,
        options: RequestOptions = {},
    ): Promise<T> {
        const retryCount = options.retryCount ?? this.DEFAULT_RETRY_COUNT;
        const retryDelay = options.retryDelay ?? this.DEFAULT_RETRY_DELAY;

        let lastError: Error | null = null;

        for (let attempt = 0; attempt < retryCount; attempt++) {
            try {
                const config: AxiosRequestConfig = {
                    url,
                    method,
                    data,
                    timeout: options.timeout ?? this.DEFAULT_TIMEOUT,
                    headers: {
                        'Content-Type': 'application/json',
                        ...options.headers,
                    },
                    ...options,
                };

                const response: AxiosResponse<T> = await axios(config);
                return response.data;
            } catch (error: unknown) {
                lastError = this.handleError(error as Error | ApiError);

                // Don't retry if it's a client error (4xx)
                if (axios.isAxiosError(error) && error.response?.status.toString().startsWith('4')) {
                    throw lastError;
                }

                // On last attempt, throw the error
                if (attempt === retryCount - 1) {
                    throw lastError;
                }

                // Wait before retrying
                await this.delay(retryDelay);
            }
        }

        // This should never happen due to the throw in the loop
        throw lastError || new Error('Unknown error occurred');
    }

    /**
     * Helper method to handle different types of errors
     */
    private static handleError(error: Error | ApiError): HttpError {
        if (axios.isAxiosError(error)) {
            const statusCode = error.response?.status ?? 500;
            const message = error.response?.data?.message || error.message;
            return new HttpError(statusCode, message, error.response?.data);
        }
        return new HttpError(500, error.message || 'Unknown error occurred');
    }

    /**
     * Helper method to create a delay
     */
    private static delay(ms: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}
