'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from '@/components/shared/icon';
import { Button } from '@/components/ui/button';
import { useAction } from '@/hooks/use-action';
import { apiSend } from '@/services/api';

/** Writes a review for a delivered order, or changes one that is already published. */
export function ReviewForm({
    orderId,
    review,
    onDone,
    onCancel,
}: {
    orderId: string;
    review?: { _id: string; rating: number; comment: string };
    onDone: () => void;
    onCancel?: () => void;
}) {
    const { busy, run } = useAction();
    const [rating, setRating] = useState(review?.rating ?? 0);
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const comment = new FormData(event.currentTarget).get('comment');
        const isSent = await run(
            async () => {
                if (!rating) throw new Error('Choose a star rating first.');
                const body = { rating, comment };
                if (review)
                    await apiSend('PATCH', `/api/reviews/${encodeURIComponent(review._id)}`, body);
                else
                    await apiSend('POST', `/api/orders/${encodeURIComponent(orderId)}/review`, body);
            },
            review ? 'Review updated.' : 'Thank you. Your review is published.',
        );
        if (isSent) onDone();
    }
    return (
        <form onSubmit={submit} className="grid gap-md">
            <fieldset>
                <legend className="float-left mr-3 mt-2 font-label text-label-lg">Rating:</legend>
                <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((value) => (
                        <label
                            key={value}
                            className="cursor-pointer rounded-lg p-1.5 text-warm-coral focus-within:outline-2 focus-within:outline-primary"
                        >
                            <input
                                type="radio"
                                name="rating"
                                value={value}
                                checked={rating === value}
                                onChange={() => setRating(value)}
                                className="sr-only"
                            />
                            <span className="sr-only">
                                {value} {value === 1 ? 'star' : 'stars'}
                            </span>
                            <Icon name={value <= rating ? 'star-filled' : 'star'} className="size-6" />
                        </label>
                    ))}
                </div>
            </fieldset>
            <textarea
                required
                name="comment"
                aria-label="Your review"
                minLength={8}
                maxLength={2000}
                rows={4}
                defaultValue={review?.comment}
                placeholder="Write about product condition, packaging, and seller communication…"
                className="field font-normal"
            />
            <div className="flex flex-wrap justify-end gap-3">
                {onCancel && (
                    <Button variant="secondary" onClick={onCancel}>
                        Cancel
                    </Button>
                )}
                <Button type="submit" busy={busy}>
                    {review ? 'Save Review' : 'Submit Review'}
                </Button>
            </div>
        </form>
    );
}
