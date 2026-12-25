'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { Icon } from '@/components/shared/icon';
import { apiRequest } from '@/services/api';

type Match = { id: string; title: string; price: number; location: string };
export function AiShopping() {
    const [message, setMessage] = useState('');
    const [answer, setAnswer] = useState('');
    const [matches, setMatches] = useState<Match[]>([]);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    async function ask(event: FormEvent) {
        event.preventDefault();
        if (message.trim().length < 3 || busy) return;
        setBusy(true);
        setError('');
        setAnswer('');
        try {
            const result = await apiRequest<{ data: { answer: string; listings: Match[] } }>(
                '/api/assistant',
                { method: 'POST', body: JSON.stringify({ message }) },
            );
            setAnswer(result.data.answer);
            setMatches(result.data.listings || []);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Assistant is unavailable.');
        } finally {
            setBusy(false);
        }
    }
    return (
        <section
            id="ai-shopping"
            className="overflow-hidden bg-gradient-to-br from-soft-mint via-light-green-surface to-white-surface py-2xl lg:py-section"
        >
            <div className="mx-auto grid max-w-container-max items-center gap-2xl px-lg lg:grid-cols-2 lg:px-xl">
                <div className="flex flex-col items-start gap-md">
                    <span className="rounded-full bg-white-surface px-md py-xs font-label text-label-md font-semibold text-primary">
                        SMART DISCOVERY
                    </span>
                    <h2 className="font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                        Meet Your Smart Shopping Companion.
                    </h2>
                    <p className="font-body text-body-lg text-body-muted">
                        Tell us what you need. The assistant checks current Bechedaw listings and
                        helps you find a local match.
                    </p>
                    <Link
                        href="/ai-assistant"
                        className="flex h-14 items-center justify-center gap-sm rounded-btn bg-gradient-to-r from-primary to-primary-hover px-xl font-label text-label-lg text-white shadow-[0_10px_24px_rgba(22,133,107,0.2)] transition-all hover:from-primary-hover hover:to-primary"
                    >
                        Try AI Assistant
                        <Icon name="arrow" className="size-4" />
                    </Link>
                </div>
                <div className="mx-auto w-full max-w-[36rem] rounded-card border border-border-subtle bg-white-surface p-md shadow-[0_24px_60px_rgba(41,60,53,0.1)]">
                    <div className="flex items-center justify-between border-b border-border-subtle pb-md">
                        <div className="flex items-center gap-sm">
                            <span className="flex size-10 items-center justify-center rounded-full bg-soft-mint text-primary">
                                <Icon name="sparkle" className="size-5" />
                            </span>
                            <div>
                                <p className="font-title text-title-md text-primary-text">
                                    Bechedaw AI Assistant
                                </p>
                                <p className="font-label text-label-sm text-primary">
                                    Live marketplace inventory
                                </p>
                            </div>
                        </div>
                        <span className="rounded-full bg-light-green-surface px-sm py-xs font-label text-label-sm text-secondary-text">
                            Bangladesh
                        </span>
                    </div>
                    <div aria-live="polite" className="min-h-40 space-y-md py-lg">
                        <div className="ml-auto max-w-[85%] rounded-card rounded-br-sm bg-primary px-md py-sm font-body text-body-md text-white">
                            Ask for a product, budget, condition, or location.
                        </div>
                        {busy && (
                            <p className="max-w-[92%] rounded-card bg-light-green-surface px-md py-sm text-sm text-secondary-text">
                                Checking current listings…
                            </p>
                        )}
                        {error && (
                            <p role="alert" className="rounded-xl bg-soft-coral p-3 text-sm">
                                {error}
                            </p>
                        )}
                        {answer && (
                            <div className="max-w-[95%] rounded-card rounded-bl-sm bg-light-green-surface px-md py-sm">
                                <p className="text-sm leading-6">{answer}</p>
                                {matches.length > 0 && (
                                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                                        {matches.map((match) => (
                                            <Link
                                                key={match.id}
                                                href={`/listings/${match.id}`}
                                                className="rounded-md border border-border-subtle bg-white-surface p-sm"
                                            >
                                                <p className="line-clamp-1 text-xs font-semibold">
                                                    {match.title}
                                                </p>
                                                <p className="mt-1 font-title text-title-md text-primary">
                                                    ৳{Number(match.price).toLocaleString('en-BD')}
                                                </p>
                                                <p className="text-xs text-secondary-text">
                                                    {match.location}
                                                </p>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                    <form
                        onSubmit={ask}
                        className="flex items-center gap-sm rounded-btn border border-border-subtle bg-main-background px-md py-sm"
                    >
                        <input
                            value={message}
                            onChange={(event) => setMessage(event.target.value)}
                            minLength={3}
                            maxLength={1200}
                            placeholder="What are you looking for?"
                            className="min-w-0 flex-1 border-0 bg-transparent text-sm outline-none placeholder:text-muted-text"
                        />
                        <button
                            type="submit"
                            disabled={busy || message.trim().length < 3}
                            aria-label="Ask assistant"
                            className="flex size-9 items-center justify-center rounded-full bg-primary text-white disabled:opacity-50"
                        >
                            <Icon name="arrow" className="size-4" />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
