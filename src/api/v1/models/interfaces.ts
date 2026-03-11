// project interface
export interface Project {
    id: number;
    name: string;
    status: string;
    createdAt: string;
}

// authorization option interface for middleware
export interface AuthorizationOptions {
    hasRole: Array<"admin" | "lead" | "developer">;
    allowSameUser?: boolean;
}

// api response
export interface ApiResponse<T> {
    status: string;
    data?: T;
    message?: string;
    error?: string;
    code?: string;
}

// success response
export const successResponse = <T>(
    data?: T,
    message?: string
): ApiResponse<T> => ({
    status: "success",
    data,
    message,
});

// error response
export const errorResponse = (message: string, code: string) => ({
    success: false,
    error: {
        message,
        code,
    },
    timestamp: new Date().toISOString(),
});