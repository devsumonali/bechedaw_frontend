'use client';

import { useState, type FormEvent } from 'react';
import { apiRequest } from '@/services/api';

export function NewsletterForm() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    async function submit(event: FormEvent) {
        event.preventDefault();
        setBusy(true);
        setMessage('');
        setError('');
        try {
            const result = await apiRequest<{ message: string }>('/api/newsletter', {
                method: 'POST',
                body: JSON.stringify({ email }),
            });
            setMessage(result.message);
            setEmail('');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Could not subscribe.');
        } finally {
            setBusy(false);
        }
    }
    return (
        <div>
            <form
                onSubmit={submit}
                className="flex rounded-btn border border-border-subtle bg-main-background p-xs"
            >
                <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    aria-label="Email for weekly updates"
                    placeholder="Your email address"
                    className="min-w-0 flex-1 border-0 bg-transparent px-sm text-label-md outline-none focus:ring-0"
                />
                <button
                    disabled={busy}
                    className="rounded-btn bg-primary px-md py-sm font-label text-label-md text-white hover:bg-primary-hover disabled:opacity-50"
                >
                    {busy ? 'Saving…' : 'Subscribe'}
                </button>
            </form>
            {error && (
                <p role="alert" className="mt-2 text-xs text-red-700">
                    {error}
                </p>
            )}
            {message && (
                <p role="status" className="mt-2 text-xs text-primary">
                    {message}
                </p>
            )}
        </div>
    );
}
