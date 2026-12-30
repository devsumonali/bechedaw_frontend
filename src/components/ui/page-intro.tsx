import Link from 'next/link';

/** The coloured band with a breadcrumb that opens every public page. */
export function PageIntro({
    title,
    description,
    trail,
    children,
}: {
    title: string;
    description?: React.ReactNode;
    trail?: Array<[string, string]>;
    children?: React.ReactNode;
}) {
    return (
        <section className="border-b border-border-subtle bg-linear-to-r from-soft-mint via-main-background to-soft-peach">
            <div className="mx-auto max-w-container-max px-lg py-xl lg:px-xl lg:py-2xl">
                <Breadcrumb trail={trail ?? []} current={title} />
                <h1 className="mt-3 font-headline text-headline-lg-mobile text-primary-text lg:text-headline-lg">
                    {title}
                </h1>
                {description && (
                    <p className="mt-2 max-w-2xl text-body-lg text-body-muted">{description}</p>
                )}
                {children}
            </div>
        </section>
    );
}

export function Breadcrumb({ trail, current }: { trail: Array<[string, string]>; current: string }) {
    return (
        <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 text-label-lg font-normal text-body-muted">
                {[['Home', '/'] as [string, string], ...trail].map(([label, href]) => (
                    <li key={href} className="flex items-center gap-2">
                        <Link href={href} className="hover:text-primary hover:underline">
                            {label}
                        </Link>
                        <span aria-hidden="true">/</span>
                    </li>
                ))}
                <li aria-current="page" className="max-w-64 truncate text-primary-text sm:max-w-md">
                    {current}
                </li>
            </ol>
        </nav>
    );
}
