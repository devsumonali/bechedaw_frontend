'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { errorMessage } from '@/lib/format';
import { passwordProblem, requestPasswordReset, resetPassword } from '@/services/authService';
import { Button, ButtonLink } from '@/components/ui/button';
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
            await requestPasswordReset(email);
            setSent(true);
        } catch (e) {
            setError(errorMessage(e, 'Could not request a password reset.'));
        } finally {
            setBusy(false);
        }
    }
    return (
        <main className="grid min-h-[calc(100vh-10rem)] place-items-center bg-main-background px-4 py-10">
            <section className="w-full max-w-lg rounded-card border border-border-subtle bg-white-surface p-6 sm:p-10">
                <h1 className="font-headline text-headline-md-mobile sm:text-headline-md">Forgot your password?</h1>
                <p className="mt-2 text-body-md text-body-muted">
                    Enter the email address on your Bechedaw account. We’ll send a secure reset
                    link.
                </p>
                {sent ? (
                    <p
                        role="status"
                        className="mt-5 rounded-media bg-soft-mint px-4 py-3 text-body-md"
                    >
                        If an account exists for that email, a password reset link has been sent.
                    </p>
                ) : (
                    <form onSubmit={submit} className="mt-6 space-y-4">
                        {error && (
                            <p role="alert" className="rounded-media bg-soft-coral px-4 py-3 text-body-md">
                                {error}
                            </p>
                        )}
                        <label className="block font-label text-label-lg">
                            Email address
                            <input
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="field mt-1.5 font-normal"
                            />
                        </label>
                        <Button type="submit" busy={busy} className="w-full">
                            Send Reset Link
                        </Button>
                    </form>
                )}
                <Link href="/login" className="mt-5 inline-block font-label text-label-lg text-primary hover:underline">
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
        const problem = passwordProblem(password);
        if (problem) {
            setError(problem);
            return;
        }
        if (password !== form.get('confirmPassword')) {
            setError('Passwords do not match.');
            return;
        }
        setBusy(true);
        setError('');
        try {
            await resetPassword(password, token);
            setDone(true);
        } catch (e) {
            setError(errorMessage(e, 'This reset link is invalid or expired.'));
        } finally {
            setBusy(false);
        }
    }
    return (
        <main className="grid min-h-[calc(100vh-10rem)] place-items-center bg-main-background px-4 py-10">
            <section className="w-full max-w-lg rounded-card border border-border-subtle bg-white-surface p-6 sm:p-10">
                <h1 className="font-headline text-headline-md-mobile sm:text-headline-md">Set a new password</h1>
                {done ? (
                    <>
                        <p className="mt-3 text-body-md text-body-muted">
                            Your password has been changed.
                        </p>
                        <ButtonLink href="/login" className="mt-5">
                            Login
                        </ButtonLink>
                    </>
                ) : !token ? (
                    <p role="alert" className="mt-4 rounded-media bg-soft-coral px-4 py-3 text-body-md">
                        The reset token is missing. Request another reset link.
                    </p>
                ) : (
                    <form onSubmit={submit} className="mt-6 space-y-4">
                        {error && (
                            <p role="alert" className="rounded-media bg-soft-coral px-4 py-3 text-body-md">
                                {error}
                            </p>
                        )}
                        <label className="block font-label text-label-lg">
                            New password
                            <PasswordField
                                name="password"
                                autoComplete="new-password"
                                minLength={6}
                            />
                        </label>
                        <label className="block font-label text-label-lg">
                            Confirm password
                            <PasswordField
                                name="confirmPassword"
                                autoComplete="new-password"
                                minLength={6}
                            />
                        </label>
                        <Button type="submit" busy={busy} className="w-full">
                            Update Password
                        </Button>
                    </form>
                )}
            </section>
        </main>
    );
}
