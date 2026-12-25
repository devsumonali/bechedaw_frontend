import { apiRequest } from '@/services/api';

type AuthResponse = {
    user?: { id: string; name: string; email: string; role?: string; sellerStatus?: string };
    session?: unknown;
    url?: string;
    message?: string;
};

export function signInWithEmail(email: string, password: string, rememberMe: boolean) {
    return apiRequest<AuthResponse>('/api/auth/sign-in/email', {
        method: 'POST',
        body: JSON.stringify({ email, password, rememberMe }),
    });
}

export function signInWithGoogle(callbackURL: string) {
    return apiRequest<AuthResponse>('/api/auth/sign-in/social', {
        method: 'POST',
        body: JSON.stringify({ provider: 'google', callbackURL }),
    });
}

export function getCurrentSession() {
    return apiRequest<AuthResponse>('/api/auth/get-session');
}

export function registerWithEmail(input: {
    name: string;
    email: string;
    password: string;
    image?: string;
}) {
    return apiRequest<AuthResponse>('/api/auth/sign-up/email', {
        method: 'POST',
        body: JSON.stringify(input),
    });
}

export function assignAccountRole(role: 'buyer' | 'seller', phone: string) {
    return apiRequest<{ role: 'buyer' | 'seller' | 'admin'; sellerStatus: string }>(
        '/api/auth/register-role',
        { method: 'POST', body: JSON.stringify({ role, phone }) },
    );
}

export function signOut() {
    return apiRequest<{ success?: boolean }>('/api/auth/sign-out', { method: 'POST' });
}
