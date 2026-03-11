import { Request, Response, NextFunction } from "express";
import { DecodedIdToken } from "firebase-admin/auth";
import { AuthenticationError } from "../errors/errors";
import { auth } from "../../../config/firebaseConfig";

/**
 * Extracts error message from unknown error types
 * @param error - The error object
 * @returns The error message as a string
 */
const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) {
        return error.message;
    }
    return String(error);
};

/**
 * Extracts error code from Firebase or other errors
 * @param error - The error object
 * @returns The error code as a string
 */
const getErrorCode = (error: unknown): string => {
    if (error instanceof Error) {
        const firebaseError = error as any;
        return firebaseError.code || "TOKEN_INVALID";
    }
    return "TOKEN_INVALID";
};

/**
 * Middleware to authenticate a user using a Firebase ID token.
 *
 * This middleware:
 * - Extracts the token from the Authorization header (Bearer <token>)
 * - Verifies the token with Firebase Auth
 * - Stores uid and role in res.locals for downstream middleware
 * - Passes a standardized AuthenticationError to next() on any failure
 *
 * @param {Request} req - The request object.
 * @param {Response} res - The response object.
 * @param {NextFunction} next - The next middleware function.
 * @returns {Promise<void>}
 */
const authenticate = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const authHeader = req.headers.authorization;
        const token: string | undefined = authHeader?.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : undefined;

        if (!token) {
            throw new AuthenticationError(
                "Unauthorized: No token provided",
                "TOKEN_NOT_FOUND"
            );
        }

        const decodedToken: DecodedIdToken = await auth.verifyIdToken(token);
        res.locals.uid = decodedToken.uid;
        res.locals.role = decodedToken.role;
        next();
    } catch (error: unknown) {
        if (error instanceof AuthenticationError) {
            next(error);
        } else if (error instanceof Error) {
            next(
                new AuthenticationError(
                    `Unauthorized: ${getErrorMessage(error)}`,
                    getErrorCode(error)
                )
            );
        } else {
            next(
                new AuthenticationError(
                    "Unauthorized: Invalid token",
                    "TOKEN_INVALID"
                )
            );
        }
    }
};

export default authenticate;