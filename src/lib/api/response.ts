export interface ApiResponse<T = unknown> {
  readonly success: boolean;
  readonly data?: T;
  readonly error?: {
    readonly code: string;
    readonly message: string;
    readonly details?: Record<string, string> | unknown;
    readonly ref?: string;
  };
  readonly meta?: {
    readonly timestamp: string;
    readonly durationMs?: number;
    readonly total?: number;
    readonly [key: string]: unknown;
  };
}

export function apiSuccess<T>(
  data: T,
  init?: {
    status?: number;
    headers?: HeadersInit;
    meta?: Record<string, unknown>;
  },
): Response {
  const body: ApiResponse<T> = {
    success: true,
    data,
    meta: {
      timestamp: new Date().toISOString(),
      ...(init?.meta ?? {}),
    },
  };

  return Response.json(body, {
    status: init?.status ?? 200,
    headers: init?.headers,
  });
}

export function apiError(
  message: string,
  init?: {
    status?: number;
    code?: string;
    details?: Record<string, string> | unknown;
    ref?: string;
    headers?: HeadersInit;
  },
): Response {
  const status = init?.status ?? 500;
  const body: ApiResponse<never> = {
    success: false,
    error: {
      code: init?.code ?? (status === 404 ? "NOT_FOUND" : status === 400 ? "BAD_REQUEST" : "INTERNAL_ERROR"),
      message,
      ...(init?.details ? { details: init.details } : {}),
      ...(init?.ref ? { ref: init.ref } : {}),
    },
    meta: {
      timestamp: new Date().toISOString(),
    },
  };

  return Response.json(body, {
    status,
    headers: init?.headers,
  });
}