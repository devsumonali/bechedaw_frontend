'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AuthPanel } from '@/(auth)/auth/AuthPanel';
import { Icon } from '@/components/shared/icon';
import { assignAccountRole, registerWithEmail } from '@/services/authService';

export function RegisterForm() {
    const [role, setRole] = useState<'buyer' | 'seller'>('buyer');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    async function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setBusy(true);
        setError('');
        const form = new FormData(event.currentTarget);
        const password = String(form.get('password'));
        if (password.length < 8 || !/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
            setError('Use at least 8 characters, including uppercase and lowercase letters.');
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
            let image: string | undefined;
            if (file instanceof File && file.size) {
                if (!file.type.startsWith('image/') || file.size > 1_500_000)
                    throw new Error('Choose an image smaller than 1.5 MB.');
                image = await new Promise<string>((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(String(reader.result));
                    reader.onerror = () => reject(new Error('Unable to read this image.'));
                    reader.readAsDataURL(file);
                });
            }
            await registerWithEmail({
                name: String(form.get('name')),
                email: String(form.get('email')),
                password,
                ...(image ? { image } : {}),
            });
            const setupData = await assignAccountRole(role, String(form.get('phone')));
            window.location.assign(
                setupData.role === 'admin'
                    ? '/dashboard/admin'
                    : setupData.role === 'seller'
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
        <main className="flex min-h-[calc(100vh-10rem)] items-center justify-center bg-main-background px-4 py-8">
            <section className="flex w-full max-w-[60rem] overflow-hidden rounded-2xl border border-border-subtle bg-white-surface shadow-[0_18px_70px_rgba(41,60,53,.08)]">
                <AuthPanel register />
                <div className="w-full p-6 sm:p-9 lg:w-[62%]">
                    <h1 className="font-headline text-headline-md text-primary-text">
                        Create Your Account
                    </h1>
                    <p className="mt-1 font-body text-label-lg text-secondary-text">
                        Choose your role and fill in your details.
                    </p>
                    <form onSubmit={submit} className="mt-5">
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setRole('buyer')}
                                className={`rounded-2xl border p-3 text-left transition ${role === 'buyer' ? 'border-primary bg-[#f4faf6] ring-1 ring-primary' : 'border-border-subtle hover:border-primary/50'}`}
                            >
                                <span className="flex justify-between font-label text-label-md font-semibold">
                                    BUY <Icon name="camera" className="size-4 text-primary" />
                                </span>
                                <span className="mt-1 block font-body text-label-sm text-body-muted">
                                    Discover products and shop from trusted sellers.
                                </span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole('seller')}
                                className={`rounded-2xl border p-3 text-left transition ${role === 'seller' ? 'border-primary bg-[#f4faf6] ring-1 ring-primary' : 'border-border-subtle hover:border-primary/50'}`}
                            >
                                <span className="flex justify-between font-label text-label-md font-semibold">
                                    SELL <Icon name="badge" className="size-4 text-warm-coral" />
                                </span>
                                <span className="mt-1 block font-body text-label-sm text-body-muted">
                                    List your products and reach local buyers.
                                </span>
                            </button>
                        </div>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            <label className="font-label text-label-sm">
                                Full Name
                                <input
                                    required
                                    name="name"
                                    minLength={2}
                                    autoComplete="name"
                                    placeholder="Your full name"
                                    className="mt-1 h-10 w-full rounded-input border border-border-subtle bg-main-background px-3 font-body text-label-md outline-none focus:border-primary"
                                />
                            </label>
                            <label className="font-label text-label-sm">
                                Phone Number
                                <input
                                    required
                                    name="phone"
                                    type="tel"
                                    autoComplete="tel"
                                    placeholder="+880 1711-000000"
                                    className="mt-1 h-10 w-full rounded-input border border-border-subtle bg-main-background px-3 font-body text-label-md outline-none focus:border-primary"
                                />
                            </label>
                            <label className="font-label text-label-sm">
                                Email Address
                                <input
                                    required
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    className="mt-1 h-10 w-full rounded-input border border-border-subtle bg-main-background px-3 font-body text-label-md outline-none focus:border-primary"
                                />
                            </label>
                            <label className="font-label text-label-sm">
                                Profile Image
                                <input
                                    name="image"
                                    type="file"
                                    accept="image/*"
                                    className="mt-1 h-10 w-full rounded-input border border-border-subtle bg-main-background px-2 py-1.5 font-body text-[11px]"
                                />
                            </label>
                            <label className="font-label text-label-sm">
                                Password
                                <input
                                    required
                                    name="password"
                                    type="password"
                                    minLength={8}
                                    autoComplete="new-password"
                                    placeholder="At least 8 characters"
                                    className="mt-1 h-10 w-full rounded-input border border-border-subtle bg-main-background px-3 font-body text-label-md outline-none focus:border-primary"
                                />
                            </label>
                            <label className="font-label text-label-sm">
                                Confirm Password
                                <input
                                    required
                                    name="confirmPassword"
                                    type="password"
                                    minLength={8}
                                    autoComplete="new-password"
                                    placeholder="Re-enter password"
                                    className="mt-1 h-10 w-full rounded-input border border-border-subtle bg-main-background px-3 font-body text-label-md outline-none focus:border-primary"
                                />
                            </label>
                        </div>
                        <label className="mt-3 flex items-start gap-2 font-label text-label-sm text-body-muted">
                            <input required type="checkbox" className="mt-0.5 accent-primary" />I
                            agree to Bechedaw’s{' '}
                            <Link href="/terms" className="text-primary underline">
                                Terms &amp; Conditions
                            </Link>{' '}
                            and{' '}
                            <Link href="/privacy" className="text-primary underline">
                                Privacy Policy
                            </Link>
                            .
                        </label>
                        {role === 'seller' && (
                            <p className="mt-2 rounded-lg bg-soft-mint px-3 py-2 font-label text-label-sm text-primary-hover">
                                Seller accounts need NID verification and admin approval before
                                publishing listings.
                            </p>
                        )}
                        {error && (
                            <p
                                role="alert"
                                className="mt-3 rounded-lg bg-soft-coral px-3 py-2 font-body text-label-md text-[#9a3e2b]"
                            >
                                {error}
                            </p>
                        )}
                        <button
                            disabled={busy}
                            className="mt-4 h-11 w-full rounded-btn bg-primary font-label text-label-md font-semibold text-white transition hover:bg-primary-hover disabled:opacity-60"
                        >
                            {busy ? 'Creating account…' : 'Create Account'}
                        </button>
                    </form>
                    <p className="mt-4 text-center font-body text-label-md text-body-muted">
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
