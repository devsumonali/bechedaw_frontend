const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
let bearerToken = '';
let tokenExpiresAt = 0;

const needsAuthentication = (path: string) =>
    /^\/api\/(?:admin|dashboard|seller|seller-applications|orders|wishlist|account|payments|reviews)(?:\/|$)/.test(
        path,
    );

async function getBearerToken() {
    if (bearerToken && Date.now() < tokenExpiresAt) return bearerToken;
    const response = await fetch(`${apiBaseUrl}/api/auth/token`, { credentials: 'include' });
    if (!response.ok) return '';
    const result = (await response.json()) as { token?: string };
    bearerToken = result.token || '';
    tokenExpiresAt = Date.now() + 60_000;
    return bearerToken;
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
    const headers = new Headers(options.headers);
    if (options.body && !headers.has('Content-Type'))
        headers.set('Content-Type', 'application/json');
    if (needsAuthentication(path)) {
        const token = await getBearerToken();
        if (token) headers.set('Authorization', `Bearer ${token}`);
    }
    const response = await fetch(`${apiBaseUrl}${path}`, {
        ...options,
        credentials: 'include',
        headers,
    });
    const payload = await response.json();
    if (!response.ok) {
        if (response.status === 401) {
            bearerToken = '';
            tokenExpiresAt = 0;
        }
        throw new Error(payload.message || 'The API request failed.');
    }
    return payload as T;
}
