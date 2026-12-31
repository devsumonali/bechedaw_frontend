'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { AuthPanel } from '@/(auth)/auth/AuthPanel';
import { PasswordField } from '@/components/shared/PasswordField';
import { Button } from '@/components/ui/button';
import { FcGoogle } from 'react-icons/fc';
import { errorMessage } from '@/lib/format';
import { safeNext } from '@/lib/site';
import { signInWithEmail, signInWithGoogle } from '@/services/authService';

export function LoginForm() {
    const [busy, setBusy] = useState(false);
    const params = useSearchParams();
    // "/dashboard" opens the dashboard that belongs to the account's role.
    const destination = safeNext(params.get('next')) || '/dashboard';
    const [error, setError] = useState(
        params.get('error') ? 'Google sign-in was not completed. Please try again.' : '',
    );
    async function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setBusy(true);
        setError('');
        const form = new FormData(event.currentTarget);
        try {
            await signInWithEmail(
                String(form.get('email')),
                String(form.get('password')),
                form.get('remember') === 'on',
            );
            window.location.assign(destination);
        } catch (cause) {
            setError(errorMessage(cause, 'You could not be signed in.'));
            setBusy(false);
        }
    }
    return (
        <main className="flex min-h-[calc(100vh-10rem)] items-center justify-center bg-main-background px-4 py-10">
            <section className="flex w-full max-w-232 overflow-hidden rounded-card border border-border-subtle bg-white-surface shadow-[0_18px_70px_rgba(41,60,53,.08)]">
                <AuthPanel />
                <div className="flex w-full flex-col justify-center p-7 sm:p-10 lg:w-[62%] lg:px-12">
                    <h1 className="font-headline text-headline-md text-primary-text">
                        Sign in to Bechedaw
                    </h1>
                    <p className="mt-1 font-body text-body-md text-body-muted">
                        Enter your account details below to continue.
                    </p>
                    <form onSubmit={submit} className="mt-6 space-y-4">
                        <label className="block font-label text-label-lg text-primary-text">
                            Email Address
                            <input
                                required
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                className="field mt-1.5 font-normal"
                            />
                        </label>
                        <label className="block font-label text-label-lg text-primary-text">
                            Password
                            <PasswordField
                                name="password"
                                autoComplete="current-password"
                                placeholder="Enter your password"
                            />
                        </label>
                        <div className="flex items-center justify-between gap-3 font-label text-label-lg font-normal">
                            <label className="flex items-center gap-2 text-body-muted">
                                <input name="remember" type="checkbox" defaultChecked className="size-4 accent-primary" />
                                Remember me
                            </label>
                            <Link href="/forgot-password" className="text-primary hover:underline">
                                Forgot password?
                            </Link>
                        </div>
                        {error && (
                            <p
                                role="alert"
                                className="rounded-media bg-soft-coral px-4 py-3 text-body-md"
                            >
                                {error}
                            </p>
                        )}
                        <Button type="submit" busy={busy} className="w-full">
                            {busy ? 'Signing In' : 'Login to Account'}
                        </Button>
                    </form>
                    <div className="my-4 flex items-center gap-3 font-label text-label-sm text-secondary-text">
                        <span className="h-px flex-1 bg-border-subtle" />
                        or
                        <span className="h-px flex-1 bg-border-subtle" />
                    </div>
                    <Button
                        variant="secondary"
                        onClick={async () => {
                            try {
                                window.location.assign(
                                    await signInWithGoogle(`${window.location.origin}${destination}`),
                                );
                            } catch (cause) {
                                setError(errorMessage(cause, 'Google sign-in is not available.'));
                            }
                        }}
                        className="w-full"
                    >
                        <FcGoogle aria-hidden="true" className="size-4" />Continue with Google
                    </Button>
                    <p className="mt-5 text-center text-body-md text-body-muted">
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
