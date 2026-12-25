import Link from 'next/link';
import { Icon } from '@/components/shared/icon';

export const metadata = { title: 'Access restricted | Bechedaw.com' };

export default function UnauthorizedPage() {
    return (
        <main className="grid min-h-[70vh] place-items-center px-5 py-16">
            <section className="w-full max-w-[36rem] rounded-card border border-border-subtle bg-white p-8 text-center shadow-sm sm:p-12">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-soft-peach text-primary"><Icon name="lock" className="size-7" /></span>
                <p className="mt-5 font-label text-label-sm font-semibold uppercase tracking-[.16em] text-primary">403 · Access restricted</p>
                <h1 className="mt-2 font-headline text-headline-md-mobile sm:text-headline-md">This page is for another account role</h1>
                <p className="mx-auto mt-3 max-w-[28rem] text-body-md leading-6 text-body-muted">Sign in with an account that has permission to view this page, or return to the marketplace.</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link href="/login" className="inline-flex h-12 items-center rounded-btn bg-primary px-6 font-label text-label-md font-semibold text-white hover:bg-primary-hover">Sign in</Link>
                    <Link href="/" className="inline-flex h-12 items-center rounded-btn border border-border-subtle px-6 font-label text-label-md font-semibold hover:border-primary hover:bg-soft-mint">Back to home</Link>
                </div>
            </section>
        </main>
    );
}
