'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Icon } from '@/components/shared/icon';
import { Photo } from '@/components/ui/media';
import { conditionLabel, errorMessage, money } from '@/lib/format';
import type { ListingCardData } from '@/lib/types';
import { apiSend } from '@/services/api';

type Reply = {
    answer: string;
    listings: ListingCardData[];
    categories: Array<{ _id: string; name: string }>;
};
type Message = { role: 'user' | 'assistant'; content: string; reply?: Reply; isError?: boolean };

const suggestions = [
    'Used iPhone under 30,000 BDT in Dhaka',
    'A study desk below 15,000 BDT',
    'How does buyer protection work?',
    'How do I become a seller?',
];

export function AssistantChat({ isTall = false }: { isTall?: boolean }) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [draft, setDraft] = useState('');
    const [busy, setBusy] = useState(false);
    const logRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const log = logRef.current;
        if (messages.length && log) log.scrollTo({ top: log.scrollHeight, behavior: 'smooth' });
    }, [messages, busy]);

    async function ask(question: string) {
        const message = question.trim();
        if (message.length < 2 || busy) return;
        const history = messages
            .filter((item) => !item.isError)
            .slice(-6)
            .map(({ role, content }) => ({ role, content }));
        setMessages((current) => [...current, { role: 'user', content: message }]);
        setDraft('');
        setBusy(true);
        try {
            const { data } = await apiSend<{ data: Reply }>('POST', '/api/assistant', {
                message,
                history,
            });
            setMessages((current) => [
                ...current,
                { role: 'assistant', content: data.answer, reply: data },
            ]);
        } catch (error) {
            setMessages((current) => [
                ...current,
                { role: 'assistant', content: errorMessage(error), isError: true },
            ]);
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="mx-auto flex w-full flex-col rounded-card border border-border-subtle bg-white-surface p-md shadow-[0_24px_60px_rgba(41,60,53,0.1)]">
            <div className="flex items-center gap-sm border-b border-border-subtle pb-md">
                <span className="grid size-10 place-items-center rounded-full bg-soft-mint text-primary">
                    <Icon name="sparkle" className="size-5" />
                </span>
                <div>
                    <p className="font-title text-title-md text-primary-text">Bechedaw Assistant</p>
                    <p className="text-label-md font-normal text-body-muted">
                        Recommends live listings only
                    </p>
                </div>
            </div>
            <div
                ref={logRef}
                role="log"
                aria-live="polite"
                aria-label="Conversation with the assistant"
                className={`space-y-md overflow-y-auto py-md ${isTall ? 'h-[28rem]' : 'h-80'}`}
            >
                <div className="max-w-[90%] rounded-card rounded-bl-sm bg-light-green-surface px-md py-sm text-body-md">
                    Hello! Tell me what you need, your budget, and your area. I can also explain how
                    buying and selling work here.
                </div>
                {!messages.length && (
                    <div className="flex flex-wrap gap-2">
                        {suggestions.map((suggestion) => (
                            <button
                                key={suggestion}
                                type="button"
                                onClick={() => void ask(suggestion)}
                                className="rounded-btn border border-border-subtle px-4 py-2 text-left text-label-lg font-normal text-primary-text transition-colors hover:border-primary hover:bg-soft-mint"
                            >
                                {suggestion}
                            </button>
                        ))}
                    </div>
                )}
                {messages.map((message, index) =>
                    message.role === 'user' ? (
                        <p
                            key={index}
                            className="ml-auto w-fit max-w-[85%] rounded-card rounded-br-sm bg-primary px-md py-sm text-body-md text-white"
                        >
                            {message.content}
                        </p>
                    ) : (
                        <div
                            key={index}
                            className={`max-w-[95%] rounded-card rounded-bl-sm px-md py-sm ${message.isError ? 'bg-soft-coral' : 'bg-light-green-surface'}`}
                        >
                            <p className="whitespace-pre-line text-body-md">{message.content}</p>
                            {message.reply && <ReplyLinks reply={message.reply} />}
                        </div>
                    ),
                )}
                {busy && (
                    <p
                        role="status"
                        className="flex w-fit items-center gap-2 rounded-card rounded-bl-sm bg-light-green-surface px-md py-sm text-body-md text-body-muted"
                    >
                        <span aria-hidden="true" className="d-loading d-loading-dots size-5" />
                        Checking current listings
                    </p>
                )}
            </div>
            <form
                onSubmit={(event: FormEvent) => {
                    event.preventDefault();
                    void ask(draft);
                }}
                className="flex items-center gap-sm rounded-btn border border-border-subtle bg-main-background p-1.5 pl-4 focus-within:border-primary"
            >
                <input
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    maxLength={600}
                    aria-label="Message for the assistant"
                    placeholder="What are you looking for?"
                    className="min-w-0 flex-1 bg-transparent text-body-md outline-none placeholder:text-body-muted"
                />
                <button
                    type="submit"
                    disabled={busy || draft.trim().length < 2}
                    aria-label="Send message"
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <Icon name="send" className="size-4" />
                </button>
            </form>
        </div>
    );
}

function ReplyLinks({ reply }: { reply: Reply }) {
    return (
        <>
            {reply.listings.length > 0 && (
                <ul className="mt-3 grid gap-2">
                    {reply.listings.map((listing) => (
                        <li key={listing._id}>
                            <Link
                                href={`/listings/${listing._id}`}
                                className="flex items-center gap-3 rounded-media border border-border-subtle bg-white-surface p-2 transition-colors hover:border-primary"
                            >
                                <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-soft-mint">
                                    <Photo src={listing.image} alt="" sizes="64px" />
                                </span>
                                <span className="min-w-0">
                                    <span className="line-clamp-1 font-title text-label-lg">
                                        {listing.title}
                                    </span>
                                    <span className="block font-title text-title-md text-primary">
                                        {money(listing.price)}
                                    </span>
                                    <span className="line-clamp-1 text-label-sm text-body-muted">
                                        {conditionLabel(listing.condition)} · {listing.location}
                                    </span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
            {reply.categories.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-label-md font-normal text-body-muted">Try browsing</span>
                    {reply.categories.map((category) => (
                        <Link
                            key={category._id}
                            href={`/explore?category=${encodeURIComponent(category._id)}`}
                            className="rounded-btn border border-border-subtle bg-white-surface px-3 py-1.5 text-label-md hover:border-primary hover:text-primary"
                        >
                            {category.name}
                        </Link>
                    ))}
                </div>
            )}
        </>
    );
}
