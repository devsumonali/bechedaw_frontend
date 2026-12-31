import Link from 'next/link';
import { Icon } from '@/components/shared/icon';

/** The coloured band with a breadcrumb that opens a public page. */
export function PageIntro({
    title,
    description,
    trail,
    aside,
}: {
    title: string;
    description?: React.ReactNode;
    trail?: Array<[string, string]>;
    /** Sits on the right of the title, or under it on small screens. */
    aside?: React.ReactNode;
}) {
    return (
        <section className="border-b border-border-subtle bg-linear-to-br from-main-background via-light-green-surface to-soft-mint">
            <div className="mx-auto flex max-w-container-max flex-col gap-lg px-lg py-xl lg:flex-row lg:items-end lg:justify-between lg:px-xl lg:py-2xl">
                <div className="min-w-0">
                    <Breadcrumb trail={trail ?? []} current={title} />
                    <h1 className="mt-3 font-headline text-headline-lg-mobile text-primary-text lg:text-headline-lg">
                        {title}
                    </h1>
                    {description && (
                        <p className="mt-2 max-w-2xl text-body-lg text-body-muted">{description}</p>
                    )}
                </div>
                {aside && <div className="w-full shrink-0 lg:w-110">{aside}</div>}
            </div>
        </section>
    );
}

export function Breadcrumb({ trail, current }: { trail: Array<[string, string]>; current: string }) {
    return (
        <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 text-label-md font-normal text-body-muted">
                {[['Home', '/'] as [string, string], ...trail].map(([label, href]) => (
                    <li key={href} className="flex min-w-0 items-center gap-2">
                        <Link href={href} className="max-w-56 truncate hover:text-primary hover:underline sm:max-w-md">
                            {label}
                        </Link>
                        <Icon name="right" className="size-3.5 shrink-0" />
                    </li>
                ))}
                <li aria-current="page" className="max-w-64 truncate font-semibold text-primary-text sm:max-w-md">
                    {current}
                </li>
            </ol>
        </nav>
    );
}
