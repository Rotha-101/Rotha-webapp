export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: Record<string, string> | unknown;

  constructor(
    message: string,
    status = 500,
    code = "INTERNAL_ERROR",
    details?: Record<string, string> | unknown,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export class ValidationError extends ApiError {
  constructor(
    message = "Validation failed.",
    details?: Record<string, string>,
  ) {
    super(message, 400, "VALIDATION_ERROR", details);
    this.name = "ValidationError";
  }
}

export class UnauthorizedError extends ApiError {
  constructor(message = "Authentication required.") {
    super(message, 401, "UNAUTHORIZED");
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends ApiError {
  constructor(message = "You do not have permission to perform this action.") {
    super(message, 403, "FORBIDDEN");
    this.name = "ForbiddenError";
  }
}

export class NotFoundError extends ApiError {
  constructor(message = "Resource not found.") {
    super(message, 404, "NOT_FOUND");
    this.name = "NotFoundError";
  }
}

export class ConflictError extends ApiError {
  constructor(message = "Resource conflict or concurrent modification.") {
    super(message, 409, "CONFLICT");
    this.name = "ConflictError";
  }
}

export class RateLimitError extends ApiError {
  readonly retryAfterSeconds: number;

  constructor(
    message = "Too many requests. Please slow down and try again shortly.",
    retryAfterSeconds = 60,
  ) {
    super(message, 429, "TOO_MANY_REQUESTS", { retryAfterSeconds });
    this.name = "RateLimitError";
    this.retryAfterSeconds = retryAfterSeconds;
  }
}