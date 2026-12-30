'use client';

import { useEffect } from 'react';
import { Button, ButtonLink } from '@/components/ui/button';

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
    useEffect(() => {
        console.error(error);
    }, [error]);
    return (
        <main className="grid min-h-[60vh] place-items-center px-lg py-2xl">
            <section className="max-w-lg text-center">
                <h1 className="font-headline text-headline-md-mobile lg:text-headline-md">
                    This page stopped working
                </h1>
                <p className="mt-3 text-body-lg text-body-muted">
                    Try again. If it keeps happening, contact our support team.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Button onClick={() => retry()}>Try Again</Button>
                    <ButtonLink href="/" variant="secondary">
                        Back to Home
                    </ButtonLink>
                </div>
            </section>
        </main>
    );
}
