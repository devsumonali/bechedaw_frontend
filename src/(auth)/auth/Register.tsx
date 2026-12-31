'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { AuthPanel } from '@/(auth)/auth/AuthPanel';
import { Icon } from '@/components/shared/icon';
import { PasswordField } from '@/components/shared/PasswordField';
import { Button } from '@/components/ui/button';
import { errorMessage } from '@/lib/format';
import { compressImage } from '@/lib/images';
import { passwordProblem, registerWithEmail, signInWithGoogle } from '@/services/authService';

export function RegisterForm({ defaultRole }: { defaultRole: 'buyer' | 'seller' }) {
    const [role, setRole] = useState(defaultRole);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    async function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setBusy(true);
        setError('');
        const form = new FormData(event.currentTarget);
        const password = String(form.get('password'));
        const problem = passwordProblem(password);
        if (problem) {
            setError(problem);
            setBusy(false);
            return;
        }
        if (password !== form.get('confirmPassword')) {
            setError('Your passwords do not match.');
            setBusy(false);
            return;
        }
        try {
            const file = form.get('image');
            const image =
                file instanceof File && file.size
                    ? await compressImage(file, 400, 200_000)
                    : undefined;
            await registerWithEmail({
                name: String(form.get('name')),
                email: String(form.get('email')),
                password,
                phone: String(form.get('phone')),
                accountType: role,
                ...(image ? { image } : {}),
            });
            window.location.assign('/dashboard');
        } catch (cause) {
            setError(errorMessage(cause, 'Your account could not be created.'));
            setBusy(false);
        }
    }
    async function continueWithGoogle() {
        try {
            window.location.assign(await signInWithGoogle(`${window.location.origin}/dashboard`));
        } catch (cause) {
            setError(errorMessage(cause, 'Google sign-in is not available.'));
        }
    }
    return (
        <main className="flex min-h-[calc(100vh-10rem)] items-center justify-center bg-main-background px-4 py-8">
            <section className="flex w-full max-w-5xl overflow-hidden rounded-card border border-border-subtle bg-white-surface shadow-[0_18px_70px_rgba(41,60,53,.08)]">
                <AuthPanel register />
                <div className="w-full p-6 sm:p-9 lg:w-[62%]">
                    <h1 className="font-headline text-headline-md text-primary-text">
                        Create Your Account
                    </h1>
                    <p className="mt-1 font-body text-body-md text-body-muted">
                        Choose your role and fill in your details.
                    </p>
                    <form onSubmit={submit} className="mt-5">
                        <div className="grid grid-cols-2 gap-3 max-[359px]:grid-cols-1">
                            <button
                                type="button"
                                aria-pressed={role === 'buyer'}
                                onClick={() => setRole('buyer')}
                                className={`rounded-media border p-3 text-left transition ${role === 'buyer' ? 'border-primary bg-[#f4faf6] ring-1 ring-primary' : 'border-border-subtle hover:border-primary/50'}`}
                            >
                                <span className="flex justify-between font-label text-label-md font-semibold">
                                    BUY <Icon name="bag" className="size-4 text-primary" />
                                </span>
                                <span className="mt-1 block text-label-md font-normal text-body-muted">
                                    Discover products and shop from trusted sellers.
                                </span>
                            </button>
                            <button
                                type="button"
                                aria-pressed={role === 'seller'}
                                onClick={() => setRole('seller')}
                                className={`rounded-media border p-3 text-left transition ${role === 'seller' ? 'border-primary bg-[#f4faf6] ring-1 ring-primary' : 'border-border-subtle hover:border-primary/50'}`}
                            >
                                <span className="flex justify-between font-label text-label-md font-semibold">
                                    SELL <Icon name="store" className="size-4 text-warm-coral" />
                                </span>
                                <span className="mt-1 block text-label-md font-normal text-body-muted">
                                    List your products and reach buyers. Needs admin approval.
                                </span>
                            </button>
                        </div>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            <label className="font-label text-label-lg">
                                Full Name
                                <input
                                    required
                                    name="name"
                                    minLength={2}
                                    autoComplete="name"
                                    placeholder="Your full name"
                                    className="field mt-1.5 font-normal"
                                />
                            </label>
                            <label className="font-label text-label-lg">
                                Phone Number
                                <input
                                    required
                                    name="phone"
                                    type="tel"
                                    autoComplete="tel"
                                    placeholder="+880 1711-000000"
                                    className="field mt-1.5 font-normal"
                                />
                            </label>
                            <label className="font-label text-label-lg">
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
                            <label className="font-label text-label-lg">
                                Profile Image
                                <input
                                    name="image"
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp"
                                    className="field mt-1.5 cursor-pointer py-1.5 pl-1.5! text-label-md font-normal text-body-muted file:mr-3 file:h-full file:cursor-pointer file:rounded-xl file:border-0 file:bg-soft-mint file:px-3 file:font-semibold file:text-primary-hover"
                                />
                            </label>
                            <label className="font-label text-label-lg">
                                Password
                                <PasswordField
                                    name="password"
                                    minLength={6}
                                    autoComplete="new-password"
                                    placeholder="6+ characters, Aa"
                                />
                            </label>
                            <label className="font-label text-label-lg">
                                Confirm Password
                                <PasswordField
                                    name="confirmPassword"
                                    minLength={6}
                                    autoComplete="new-password"
                                    placeholder="Re-enter password"
                                />
                            </label>
                        </div>
                        <label className="mt-4 flex items-start gap-2 text-label-lg font-normal text-body-muted">
                            <input required type="checkbox" className="mt-0.5 size-4 shrink-0 accent-primary" />
                            <span>
                                I agree to Bechedaw’s{' '}
                                <Link href="/terms" className="text-primary underline">
                                    Terms &amp; Conditions
                                </Link>{' '}
                                and{' '}
                                <Link href="/privacy" className="text-primary underline">
                                    Privacy Policy
                                </Link>
                                .
                            </span>
                        </label>
                        {role === 'seller' && (
                            <p className="mt-2 rounded-media bg-soft-mint px-4 py-3 text-label-lg font-normal text-primary-hover">
                                Seller accounts need NID verification and admin approval before
                                publishing listings.
                            </p>
                        )}
                        {error && (
                            <p
                                role="alert"
                                className="mt-3 rounded-media bg-soft-coral px-4 py-3 text-body-md"
                            >
                                {error}
                            </p>
                        )}
                        <Button type="submit" size="lg" busy={busy} className="mt-4 w-full">
                            {busy ? 'Creating Account' : 'Create Account'}
                        </Button>
                        {/* A Google account always starts as a buyer. */}
                        {role === 'buyer' && (
                            <>
                                <div className="my-3 flex items-center gap-3 font-label text-label-sm text-secondary-text">
                                    <span className="h-px flex-1 bg-border-subtle" />
                                    or
                                    <span className="h-px flex-1 bg-border-subtle" />
                                </div>
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    disabled={busy}
                                    onClick={() => void continueWithGoogle()}
                                    className="w-full"
                                >
                                    <FcGoogle aria-hidden="true" className="size-4" />
                                    Sign in with Google
                                </Button>
                            </>
                        )}
                    </form>
                    <p className="mt-4 text-center text-body-md text-body-muted">
                        Already have an account?{' '}
                        <Link href="/login" className="font-semibold text-primary hover:underline">
                            Login here
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    );
}
