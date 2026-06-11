export {};

declare global {
  /* http */
  type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

  type RequestOptions<TBody = unknown> = {
    body?: TBody;
    headers?: HeadersInit;
    cache?: RequestCache;
    next?: NextFetchRequestConfig;
  };

  type ApiErrorResponse = {
    message?: string;
    error?: {
      message?: string;
    };
  };

  /* toast */
  type ToastProps = {
    title: string;
    description?: string;
  };

  /* auth */
  interface SignupParams {
    email: string;
    phone: string;
    password: string;
    lastName: string;
    firstName: string;
  }

  /* user */
  interface CurrentUser {
    id: string;
    email: string;
    phone: string;
    createdAt: Date;
    updatedAt: Date;
    lastName: string;
    firstName: string;
  }

  interface LoginParams {
    email: string;
    password: string;
  }

  interface LoginResponse {
    token: string;
  }
}
