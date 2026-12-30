import { ButtonLink } from '@/components/ui/button';

export function NotFound() {
    return (
        <main className="grid min-h-[60vh] place-items-center px-lg py-2xl">
            <section className="max-w-lg text-center">
                <p className="font-display text-[88px] font-extrabold leading-none text-primary">404</p>
                <h1 className="mt-4 font-headline text-headline-md-mobile lg:text-headline-md">
                    This page isn’t here
                </h1>
                <p className="mt-3 text-body-lg text-body-muted">
                    The link may be old, or the page may have been removed.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <ButtonLink href="/">Back to Home</ButtonLink>
                    <ButtonLink href="/explore" variant="secondary">
                        Browse Listings
                    </ButtonLink>
                </div>
            </section>
        </main>
    );
}
