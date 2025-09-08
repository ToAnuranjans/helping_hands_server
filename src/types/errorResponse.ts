export interface ErrorResponse {
    data?: unknown;
    status?: number;
    headers?: Record<string, string>;
    message?: string;
}
