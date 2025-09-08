export interface ApiError {
    message: string;
    code?: number;
    stack?: string;
    response?: {
        data?: unknown;
        status?: number;
        headers?: Record<string, string>;
    };
}
