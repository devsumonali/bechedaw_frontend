import { Icon } from '@/components/shared/icon';
import { ButtonLink } from '@/components/ui/button';

export const metadata = { title: 'Access restricted' };

export default function UnauthorizedPage() {
    return (
        <main className="grid min-h-[70vh] place-items-center px-5 py-16">
            <section className="w-full max-w-[36rem] rounded-card border border-border-subtle bg-white p-8 text-center shadow-sm sm:p-12">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-soft-peach text-primary"><Icon name="lock" className="size-7" /></span>
                                <h1 className="mt-5 font-headline text-headline-md-mobile sm:text-headline-md">This page is for another account role</h1>
                <p className="mx-auto mt-3 max-w-[28rem] text-body-md leading-6 text-body-muted">Your account does not have permission to open this page. You can go back to the marketplace or to your own dashboard.</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <ButtonLink href="/">Back to Home</ButtonLink>
                    <ButtonLink href="/dashboard" variant="secondary">Open My Dashboard</ButtonLink>
                </div>
            </section>
        </main>
    );
}
