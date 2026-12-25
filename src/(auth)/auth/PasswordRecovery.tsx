'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { apiRequest } from '@/services/api';
import { PasswordField } from '@/components/shared/PasswordField';

export function ForgotPasswordForm() {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [sent, setSent] = useState(false);
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setBusy(true);
        setError('');
        const email = String(new FormData(event.currentTarget).get('email'));
        try {
            await apiRequest('/api/auth/forget-password', {
                method: 'POST',
                body: JSON.stringify({
                    email,
                    redirectTo: `${window.location.origin}/reset-password`,
                }),
            });
            setSent(true);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Could not request a password reset.');
        } finally {
            setBusy(false);
        }
    }
    return (
        <main className="grid min-h-[calc(100vh-10rem)] place-items-center bg-main-background px-4 py-10">
            <section className="w-full max-w-[32rem] rounded-2xl border border-border-subtle bg-white p-7 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary">
                    Account recovery
                </p>
                <h1 className="mt-2 text-2xl font-bold">Forgot your password?</h1>
                <p className="mt-2 text-sm text-secondary-text">
                    Enter the email address on your Bechedaw account. We’ll send a secure reset
                    link.
                </p>
                {sent ? (
                    <p
                        role="status"
                        className="mt-5 rounded-xl bg-soft-mint p-4 text-sm text-primary-hover"
                    >
                        If an account exists for that email, a password reset link has been sent.
                    </p>
                ) : (
                    <form onSubmit={submit} className="mt-6 space-y-4">
                        {error && (
                            <p role="alert" className="rounded-xl bg-soft-coral p-3 text-sm">
                                {error}
                            </p>
                        )}
                        <label className="block text-sm">
                            Email address
                            <input
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="mt-1 h-11 w-full rounded-xl border border-border-subtle px-3"
                            />
                        </label>
                        <button
                            disabled={busy}
                            className="w-full rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white"
                        >
                            {busy ? 'Sending…' : 'Send reset link'}
                        </button>
                    </form>
                )}
                <Link href="/login" className="mt-5 inline-block text-sm text-primary underline">
                    Back to login
                </Link>
            </section>
        </main>
    );
}

export function ResetPasswordForm() {
    const params = useSearchParams();
    const token = params.get('token') || '';
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [done, setDone] = useState(false);
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const password = String(form.get('password') || '');
        if (password.length < 8) {
            setError('Password must have at least 8 characters.');
            return;
        }
        if (password !== form.get('confirmPassword')) {
            setError('Passwords do not match.');
            return;
        }
        setBusy(true);
        setError('');
        try {
            await apiRequest('/api/auth/reset-password', {
                method: 'POST',
                body: JSON.stringify({ newPassword: password, token }),
            });
            setDone(true);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'This reset link is invalid or expired.');
        } finally {
            setBusy(false);
        }
    }
    return (
        <main className="grid min-h-[calc(100vh-10rem)] place-items-center bg-main-background px-4 py-10">
            <section className="w-full max-w-[32rem] rounded-2xl border border-border-subtle bg-white p-7 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary">
                    Account recovery
                </p>
                <h1 className="mt-2 text-2xl font-bold">Set a new password</h1>
                {done ? (
                    <>
                        <p className="mt-3 text-sm text-secondary-text">
                            Your password has been changed.
                        </p>
                        <Link
                            href="/login"
                            className="mt-5 inline-block rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white"
                        >
                            Sign in
                        </Link>
                    </>
                ) : !token ? (
                    <p role="alert" className="mt-4 rounded-xl bg-soft-coral p-4 text-sm">
                        The reset token is missing. Request another reset link.
                    </p>
                ) : (
                    <form onSubmit={submit} className="mt-6 space-y-4">
                        {error && (
                            <p role="alert" className="rounded-xl bg-soft-coral p-3 text-sm">
                                {error}
                            </p>
                        )}
                        <label className="block text-sm">
                            New password
                            <PasswordField
                                name="password"
                                autoComplete="new-password"
                                minLength={8}
                                className="h-11 w-full rounded-xl border border-border-subtle bg-main-background px-3 pr-11 text-sm outline-none focus:border-primary"
                            />
                        </label>
                        <label className="block text-sm">
                            Confirm password
                            <PasswordField
                                name="confirmPassword"
                                autoComplete="new-password"
                                minLength={8}
                                className="h-11 w-full rounded-xl border border-border-subtle bg-main-background px-3 pr-11 text-sm outline-none focus:border-primary"
                            />
                        </label>
                        <button
                            disabled={busy}
                            className="w-full rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white"
                        >
                            {busy ? 'Updating…' : 'Update password'}
                        </button>
                    </form>
                )}
            </section>
        </main>
    );
}
