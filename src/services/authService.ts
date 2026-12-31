import type { SessionUser } from '@/lib/types';
import { apiRequest, apiSend, clearToken } from '@/services/api';

export async function getCurrentUser() {
    const session = await apiRequest<{ user?: SessionUser } | null>('/api/auth/get-session');
    return session?.user ?? null;
}

export async function signInWithEmail(email: string, password: string, rememberMe: boolean) {
    clearToken();
    await apiSend('POST', '/api/auth/sign-in/email', { email, password, rememberMe });
}

/** Returns the Google address to open. */
export async function signInWithGoogle(callbackURL: string) {
    const result = await apiSend<{ url?: string }>('POST', '/api/auth/sign-in/social', {
        provider: 'google',
        callbackURL,
        errorCallbackURL: `${window.location.origin}/login`,
    });
    if (!result?.url) throw new Error('Google sign-in is not available right now.');
    return result.url;
}

export async function registerWithEmail(input: {
    name: string;
    email: string;
    password: string;
    phone: string;
    accountType: 'buyer' | 'seller';
    image?: string;
}) {
    clearToken();
    await apiSend('POST', '/api/auth/sign-up/email', input);
}

export const requestPasswordReset = (email: string) =>
    apiSend('POST', '/api/auth/request-password-reset', {
        email,
        redirectTo: `${window.location.origin}/reset-password`,
    });

export const resetPassword = (newPassword: string, token: string) =>
    apiSend('POST', '/api/auth/reset-password', { newPassword, token });

/** Signs out every other device as well. */
export async function updatePassword(currentPassword: string, newPassword: string) {
    try {
        await apiSend('POST', '/api/auth/change-password', {
            currentPassword,
            newPassword,
            revokeOtherSessions: true,
        });
    } catch (error) {
        if (error instanceof Error && /credential account/i.test(error.message))
            throw new Error('This account signs in with Google, so it has no password to change.');
        throw error;
    }
    clearToken();
}

export async function signOut() {
    await apiSend('POST', '/api/auth/sign-out', {});
    clearToken();
}

export const passwordProblem = (password: string) =>
    password.length < 6 || !/[a-z]/.test(password) || !/[A-Z]/.test(password)
        ? 'Use at least 6 characters, with one uppercase and one lowercase letter.'
        : '';
