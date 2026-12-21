'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AuthPanel } from '@/components/auth/auth-panel';
import { Icon } from '@/components/shared/icon';

const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export function LoginForm() {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    async function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setBusy(true);
        setError('');
        const form = new FormData(event.currentTarget);
        try {
            const result = await fetch(`${api}/api/auth/sign-in/email`, {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: form.get('email'),
                    password: form.get('password'),
                    rememberMe: form.get('remember') === 'on',
                }),
            });
            const payload = await result.json();
            if (!result.ok)
                throw new Error(
                    payload.message || 'Unable to sign in. Check your email and password.',
                );
            const session = await fetch(`${api}/api/auth/get-session`, {
                credentials: 'include',
            }).then((response) => response.json());
            const role = session?.user?.role;
            window.location.assign(
                role === 'admin'
                    ? '/dashboard/admin'
                    : role === 'seller'
                      ? '/dashboard/seller'
                      : '/dashboard/buyer',
            );
        } catch (cause) {
            setError(cause instanceof Error ? cause.message : 'Unable to connect to the API.');
        } finally {
            setBusy(false);
        }
    }
    return (
        <main className="flex min-h-screen items-center justify-center bg-main-background px-4 py-10">
            <section className="flex w-full max-w-[58rem] overflow-hidden rounded-2xl border border-border-subtle bg-white-surface shadow-[0_18px_70px_rgba(41,60,53,.08)]">
                <AuthPanel />
                <div className="flex w-full flex-col justify-center p-7 sm:p-10 lg:w-[62%] lg:px-12">
                    <div className="mb-7 lg:hidden">
                        <Link href="/" className="font-title text-title-md font-bold">
                            Bechedaw<span className="text-primary">.com</span>
                        </Link>
                    </div>
                    <h2 className="font-headline text-headline-md text-primary-text">
                        Sign in to Bechedaw
                    </h2>
                    <p className="mt-1 font-body text-label-lg text-secondary-text">
                        Enter your account details below to continue.
                    </p>
                    <form onSubmit={submit} className="mt-6 space-y-4">
                        <label className="block font-label text-label-sm text-primary-text">
                            Email Address
                            <input
                                required
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                className="mt-1.5 h-11 w-full rounded-input border border-border-subtle bg-main-background px-4 font-body text-body-md outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                            />
                        </label>
                        <label className="block font-label text-label-sm text-primary-text">
                            Password
                            <span className="relative mt-1.5 block">
                                <input
                                    required
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    className="h-11 w-full rounded-input border border-border-subtle bg-main-background px-4 pr-12 font-body text-body-md outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                                />
                                <button
                                    type="button"
                                    aria-label="Toggle password visibility"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-3 text-secondary-text"
                                >
                                    <Icon name="eye" className="size-4" />
                                </button>
                            </span>
                        </label>
                        <div className="flex items-center justify-between font-label text-label-sm">
                            <label className="flex items-center gap-2 text-body-muted">
                                <input name="remember" type="checkbox" className="accent-primary" />
                                Remember me
                            </label>
                            <button
                                type="button"
                                onClick={() =>
                                    setError(
                                        'Password reset email is not configured yet. Contact the marketplace administrator.',
                                    )
                                }
                                className="text-primary hover:underline"
                            >
                                Forgot password?
                            </button>
                        </div>
                        {error && (
                            <p
                                role="alert"
                                className="rounded-lg bg-soft-coral px-3 py-2 font-body text-label-md text-[#9a3e2b]"
                            >
                                {error}
                            </p>
                        )}
                        <button
                            disabled={busy}
                            className="h-11 w-full rounded-btn bg-primary font-label text-label-md font-semibold text-white transition hover:bg-primary-hover disabled:opacity-60"
                        >
                            {busy ? 'Signing in…' : 'Login to Account'}
                        </button>
                    </form>
                    <div className="my-4 flex items-center gap-3 font-label text-label-sm text-secondary-text">
                        <span className="h-px flex-1 bg-border-subtle" />
                        or
                        <span className="h-px flex-1 bg-border-subtle" />
                    </div>
                    <button type="button" onClick={async () => { try { const response = await fetch(`${api}/api/auth/sign-in/social`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ provider: 'google', callbackURL: `${window.location.origin}/dashboard/buyer` }) }); const data = await response.json(); if (!response.ok) throw new Error(data.message || 'Google sign-in is not configured.'); if (data.url) window.location.assign(data.url); } catch (cause) { setError(cause instanceof Error ? cause.message : 'Google sign-in is not configured.'); } }} className="flex h-10 w-full items-center justify-center gap-2 rounded-btn border border-border-subtle font-label text-label-md text-primary-text hover:bg-main-background"><span className="font-bold text-primary">◎</span>Continue with Google</button>
                    <p className="mt-5 text-center font-body text-label-md text-body-muted">
                        Don’t have an account?{' '}
                        <Link
                            href="/register"
                            className="font-semibold text-primary hover:underline"
                        >
                            Create an account
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    );
}
