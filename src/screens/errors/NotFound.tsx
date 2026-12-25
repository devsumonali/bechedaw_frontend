import Link from 'next/link';

export function NotFound() {
    return (
        <main className="grid min-h-[60vh] place-items-center px-5 py-12">
            <section className="max-w-[36rem] text-center">
                <p className="font-label text-label-sm font-semibold uppercase tracking-[.18em] text-primary">
                    404 · Page not found
                </p>
                <h1 className="mt-3 font-headline text-headline-md">This page isn’t here</h1>
                <p className="mt-3 font-body text-body-md text-body-muted">
                    The link may have changed, or the page may no longer be available.
                </p>
                <Link
                    href="/"
                    className="mt-6 inline-flex rounded-btn bg-primary px-6 py-3 font-label text-label-md font-semibold text-white hover:bg-primary-hover"
                >
                    Back to home
                </Link>
            </section>
        </main>
    );
}
