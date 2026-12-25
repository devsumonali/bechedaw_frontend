'use client';

import { useState, type FormEvent } from 'react';
import { apiRequest } from '@/services/api';

export default function ContactPage() {
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setBusy(true);
        setError('');
        setMessage('');
        const form = new FormData(event.currentTarget);
        try {
            const result = await apiRequest<{ message: string }>('/api/contact', {
                method: 'POST',
                body: JSON.stringify(Object.fromEntries(form.entries())),
            });
            setMessage(result.message);
            event.currentTarget.reset();
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Unable to send message.');
        } finally {
            setBusy(false);
        }
    }
    return (
        <main className="min-h-[65vh] bg-main-background px-5 py-12">
            <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[.8fr_1.2fr]">
                <section>
                    <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary">
                        We’re here to help
                    </p>
                    <h1 className="mt-3 text-3xl font-bold">Contact Bechedaw</h1>
                    <p className="mt-3 leading-6 text-secondary-text">
                        Send our team a question about an order, a listing, or your account. We’ll
                        follow up using the email address you provide.
                    </p>
                    <div className="mt-6 rounded-xl bg-soft-mint p-4 text-sm">
                        For order help, include your order ID in the message.
                    </div>
                </section>
                <form
                    onSubmit={submit}
                    className="space-y-4 rounded-2xl border border-border-subtle bg-white p-6"
                >
                    {error && (
                        <p role="alert" className="rounded-xl bg-soft-coral p-3 text-sm">
                            {error}
                        </p>
                    )}
                    {message && (
                        <p
                            role="status"
                            className="rounded-xl bg-soft-mint p-3 text-sm text-primary-hover"
                        >
                            {message}
                        </p>
                    )}
                    <label className="block text-sm">
                        Full name
                        <input
                            name="name"
                            minLength={2}
                            required
                            className="mt-1 h-11 w-full rounded-xl border px-3"
                        />
                    </label>
                    <label className="block text-sm">
                        Email address
                        <input
                            name="email"
                            type="email"
                            required
                            className="mt-1 h-11 w-full rounded-xl border px-3"
                        />
                    </label>
                    <label className="block text-sm">
                        Subject
                        <input
                            name="subject"
                            minLength={3}
                            required
                            className="mt-1 h-11 w-full rounded-xl border px-3"
                        />
                    </label>
                    <label className="block text-sm">
                        Message
                        <textarea
                            name="message"
                            minLength={10}
                            maxLength={4000}
                            rows={5}
                            required
                            className="mt-1 w-full rounded-xl border p-3"
                        />
                    </label>
                    <button
                        disabled={busy}
                        className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white disabled:opacity-50"
                    >
                        {busy ? 'Sending…' : 'Send Message'}
                    </button>
                </form>
            </div>
        </main>
    );
}
