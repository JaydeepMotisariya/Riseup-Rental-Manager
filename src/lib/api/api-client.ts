import { ApiClientError } from "./api-error";
import type {
  ApiSuccessResponse,
  ApiListResponse,
  ApiErrorResponse,
} from "./api-types";

type ApiResponse<T> = ApiSuccessResponse<T> | ApiListResponse<T> | ApiErrorResponse;

interface RequestOptions extends RequestInit {
  /** If true, add Authorization: Bearer header from localStorage token (for mobile/API usage) */
  useBearer?: boolean;
}

async function request<T>(
  url: string,
  options: RequestOptions = {},
): Promise<T> {
  const { useBearer, ...fetchOptions } = options;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(fetchOptions.headers as Record<string, string>),
  };

  if (useBearer) {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("access_token") : null;
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  const response = await fetch(url, {
    ...fetchOptions,
    headers,
  });

  const json = (await response.json()) as ApiResponse<T>;

  if (!json.success) {
    const err = json as ApiErrorResponse;
    throw new ApiClientError(
      err.error.message,
      err.error.code,
      response.status,
      err.error.details,
    );
  }

  return (json as ApiSuccessResponse<T>).data;
}

export const apiClient = {
  get: <T>(url: string, options?: RequestOptions) =>
    request<T>(url, { ...options, method: "GET" }),

  post: <T>(url: string, body: unknown, options?: RequestOptions) =>
    request<T>(url, {
      ...options,
      method: "POST",
      body: JSON.stringify(body),
    }),

  put: <T>(url: string, body: unknown, options?: RequestOptions) =>
    request<T>(url, {
      ...options,
      method: "PUT",
      body: JSON.stringify(body),
    }),

  patch: <T>(url: string, body: unknown, options?: RequestOptions) =>
    request<T>(url, {
      ...options,
      method: "PATCH",
      body: JSON.stringify(body),
    }),

  delete: <T>(url: string, options?: RequestOptions) =>
    request<T>(url, { ...options, method: "DELETE" }),
};
