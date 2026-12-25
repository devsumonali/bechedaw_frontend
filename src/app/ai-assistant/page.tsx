import { AiShopping } from '@/components/home/ai-shopping';

export const metadata = {
    title: 'AI Shopping Assistant | Bechedaw.com',
    description: 'Find verified marketplace listings by budget, item, and location.',
};

export default function AiAssistantPage() {
    return (
        <main className="min-h-[70vh]">
            <div className="border-b border-border-subtle bg-gradient-to-r from-soft-mint via-main-background to-soft-peach">
                <div className="mx-auto max-w-container-max px-5 py-10 lg:px-xl lg:py-14">
                    <p className="font-label text-label-sm font-semibold uppercase tracking-[.16em] text-primary">Smart discovery</p>
                    <h1 className="mt-2 font-headline text-headline-md-mobile text-primary-text sm:text-headline-md">Find your next great deal</h1>
                    <p className="mt-2 max-w-[42rem] text-body-md text-body-muted">Describe what you need, your budget, and where you are. Bechedaw AI will look through current listings for a local match.</p>
                </div>
            </div>
            <AiShopping />
        </main>
    );
}
