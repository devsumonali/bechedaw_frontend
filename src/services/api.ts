const configured = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
const apiBaseUrl = configured === 'same-origin' ? '' : configured.replace(/\/+$/, '');

export class ApiRequestError extends Error {
    status: number;
    code?: string;
    constructor(message: string, status: number, code?: string) {
        super(message);
        this.name = 'ApiRequestError';
        this.status = status;
        this.code = code;
    }
}

const publicPaths =
    /^\/api\/(?:auth|home|categories|listings|assistant|contact|newsletter|health)(?:[/?]|$)/;

let bearerToken = '';
let tokenExpiresAt = 0;
let tokenRequest: Promise<string> | null = null;

export function clearToken() {
    bearerToken = '';
    tokenExpiresAt = 0;
}

/** Exchanges the session cookie for a short-lived JWT. Requests made together share one call. */
async function getBearerToken() {
    if (bearerToken && Date.now() < tokenExpiresAt) return bearerToken;
    tokenRequest ??= fetch(`${apiBaseUrl}/api/auth/token`, { credentials: 'include' })
        .then(async (response) => {
            if (!response.ok) return '';
            const result = (await response.json()) as { token?: string };
            bearerToken = result.token || '';
            tokenExpiresAt = Date.now() + 10 * 60_000;
            return bearerToken;
        })
        .finally(() => {
            tokenRequest = null;
        });
    return tokenRequest;
}

async function send(path: string, options: RequestInit, isRetry = false): Promise<Response> {
    const headers = new Headers(options.headers);
    if (options.body && !headers.has('Content-Type'))
        headers.set('Content-Type', 'application/json');
    let response: Response;
    const isPrivate = !publicPaths.test(path);
    try {
        if (isPrivate) {
            const token = await getBearerToken();
            if (token) headers.set('Authorization', `Bearer ${token}`);
        }
        response = await fetch(`${apiBaseUrl}${path}`, {
            ...options,
            credentials: 'include',
            headers,
        });
    } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') throw error;
        throw new ApiRequestError('Bechedaw could not be reached. Check your connection.', 0);
    }
    if (response.status === 401 && isPrivate && !isRetry) {
        clearToken();
        return send(path, options, true);
    }
    if (response.ok) return response;
    const payload = (await response.json().catch(() => null)) as {
        message?: string;
        code?: string;
    } | null;
    throw new ApiRequestError(
        payload?.message || 'Something went wrong. Please try again.',
        response.status,
        payload?.code,
    );
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
    const response = await send(path, options);
    return (await response.json().catch(() => null)) as T;
}

export const apiSend = <T>(method: 'POST' | 'PUT' | 'PATCH' | 'DELETE', path: string, body?: unknown) =>
    apiRequest<T>(path, { method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });

/** Downloads a protected file. A plain link cannot carry the access token. */
export async function downloadFile(path: string, fileName: string) {
    const response = await send(path, {});
    const url = URL.createObjectURL(await response.blob());
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
