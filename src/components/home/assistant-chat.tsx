'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Icon } from '@/components/shared/icon';
import { Button, buttonClass } from '@/components/ui/button';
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

/** The assistant as a card on the home page, or as a full page with its suggestions on the left. */
export function AssistantChat({ isPage = false }: { isPage?: boolean }) {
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

    const chat = (
        <section
            aria-label="Chat"
            className={`flex min-w-0 flex-col overflow-hidden rounded-card border border-border-subtle bg-white-surface ${isPage ? '' : 'shadow-[0_24px_60px_rgba(41,60,53,0.1)]'}`}
        >
            <header
                className={`flex items-center gap-sm border-b border-border-subtle px-lg py-md ${isPage ? 'bg-light-green-surface' : ''}`}
            >
                {!isPage && <AssistantBadge />}
                <div className="min-w-0 flex-1">
                    <p className="font-title text-title-md">
                        {isPage ? 'Your Conversation' : 'Bechedaw Assistant'}
                    </p>
                    {!isPage && (
                        <p className="text-label-md font-normal text-body-muted">
                            Matches your budget and city
                        </p>
                    )}
                </div>
                <span className="shrink-0 rounded-full bg-soft-mint px-3 py-1 text-label-sm text-primary-hover">
                    Live Listings Only
                </span>
            </header>
            <div
                ref={logRef}
                role="log"
                aria-live="polite"
                aria-label="Conversation with the assistant"
                className={`space-y-md overflow-y-auto p-lg ${isPage ? 'h-[56vh] min-h-96' : 'h-80'}`}
            >
                <div className={`max-w-[90%] ${bubble}`}>
                    Hello! Tell me what you need, your budget, and your area. I can also explain how
                    buying and selling work here.
                </div>
                {!isPage && !messages.length && (
                    <Suggestions onAsk={ask} className="flex flex-wrap gap-2" />
                )}
                {messages.map((message, index) =>
                    message.role === 'user' ? (
                        <p
                            key={index}
                            className="ml-auto w-fit max-w-[85%] rounded-card rounded-br-sm bg-linear-to-r from-primary to-primary-hover px-lg py-3 text-body-md text-white"
                        >
                            {message.content}
                        </p>
                    ) : (
                        <div key={index} className="max-w-[95%]">
                            <p
                                className={`w-fit whitespace-pre-line ${bubble} ${message.isError ? 'bg-soft-coral' : ''}`}
                            >
                                {message.content}
                            </p>
                            {message.reply && <ReplyLinks reply={message.reply} />}
                        </div>
                    ),
                )}
                {busy && (
                    <p
                        role="status"
                        className={`flex w-fit items-center gap-2 text-body-muted ${bubble}`}
                    >
                        Checking current listings
                        <span
                            aria-hidden="true"
                            className="d-loading d-loading-dots size-5 text-primary"
                        />
                    </p>
                )}
            </div>
            <form
                onSubmit={(event: FormEvent) => {
                    event.preventDefault();
                    void ask(draft);
                }}
                className="flex items-center gap-sm border-t border-border-subtle p-md"
            >
                <input
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    maxLength={600}
                    aria-label="Message for the assistant"
                    placeholder="Ask about prices, condition, or delivery…"
                    className="h-12 min-w-0 flex-1 rounded-btn border border-border-subtle bg-main-background px-lg text-body-md outline-none placeholder:text-body-muted"
                />
                <Button
                    type="submit"
                    disabled={busy || draft.trim().length < 2}
                    aria-label="Send message"
                    className="h-12 max-sm:w-12 max-sm:px-0"
                >
                    <span className="max-sm:hidden">Send</span>
                    <Icon name="send" className="size-4" />
                </Button>
            </form>
        </section>
    );
    if (!isPage) return chat;
    return (
        <div className="grid items-start gap-lg lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)]">
            <aside className="rounded-card border border-border-subtle bg-white-surface p-lg">
                <div className="flex items-center gap-sm">
                    <AssistantBadge />
                    <div>
                        <h1 className="font-title text-title-lg">Bechedaw Assistant</h1>
                        <p className="text-label-md font-normal text-body-muted">
                            Smart Pre-Owned Finder
                        </p>
                    </div>
                </div>
                <p className="mt-md border-b border-border-subtle pb-md text-body-md text-body-muted">
                    Describe the item, your budget, and your city. I search the listings that are for
                    sale right now.
                </p>
                <p className="mb-2 mt-md font-label text-label-md text-body-muted">Try asking:</p>
                <Suggestions onAsk={ask} className="grid gap-2" />
            </aside>
            {chat}
        </div>
    );
}

const bubble =
    'rounded-card rounded-bl-sm border border-border-subtle bg-main-background px-lg py-3 text-body-md';

const AssistantBadge = () => (
    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-soft-mint text-primary">
        <Icon name="sparkle" className="size-5" />
    </span>
);

function Suggestions({
    onAsk,
    className,
}: {
    onAsk: (question: string) => Promise<void>;
    className: string;
}) {
    return (
        <div className={className}>
            {suggestions.map((suggestion) => (
                <button
                    key={suggestion}
                    type="button"
                    onClick={() => void onAsk(suggestion)}
                    className="rounded-media bg-light-green-surface px-4 py-2 text-left text-label-lg font-medium text-primary-text transition-colors hover:bg-soft-mint hover:text-primary-hover"
                >
                    “{suggestion}”
                </button>
            ))}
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
                                className="group flex items-center gap-md rounded-card border border-border-subtle bg-white-surface p-3 transition-colors hover:border-primary"
                            >
                                <span className="relative size-18 shrink-0 overflow-hidden rounded-media bg-soft-mint sm:size-22">
                                    <Photo src={listing.image} alt="" sizes="88px" />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="inline-block rounded-full bg-soft-mint px-3 py-0.5 text-label-sm">
                                        {conditionLabel(listing.condition)}
                                    </span>
                                    <span className="mt-1 line-clamp-2 font-title text-title-md">
                                        {listing.title}
                                    </span>
                                    <span className="line-clamp-1 text-label-md text-body-muted">
                                        {listing.sellerName ? `${listing.sellerName} • ` : ''}
                                        {listing.location}
                                    </span>
                                    <span className="mt-1 block font-title text-title-md tabular-nums sm:hidden">
                                        {money(listing.price)}
                                    </span>
                                </span>
                                <span className="flex shrink-0 flex-col items-end gap-2 max-sm:hidden">
                                    <span className="font-title text-title-lg tabular-nums">
                                        {money(listing.price)}
                                    </span>
                                    <span className={buttonClass({ size: 'sm' })}>View Listing</span>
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
                            href={`/categories/${encodeURIComponent(category._id)}`}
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
