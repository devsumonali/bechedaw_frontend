import { Icon, type IconName } from '@/components/shared/icon';

/** The centred card for payment results, missing pages, and pages that are not allowed. */
export function MessageCard({
    icon,
    tone = 'bg-soft-mint text-primary',
    label,
    title,
    text,
    children,
    actions,
}: {
    icon?: IconName;
    tone?: string;
    label: string;
    title: string;
    text: string;
    children?: React.ReactNode;
    actions: React.ReactNode;
}) {
    return (
        <main className="grid min-h-[calc(100vh-10rem)] place-items-center bg-main-background px-lg py-2xl">
            <section className="w-full max-w-xl rounded-card border border-border-subtle bg-white-surface p-lg text-center shadow-[0_18px_60px_rgba(41,60,53,0.08)] sm:p-2xl">
                {icon && (
                    <span className={`mx-auto mb-lg grid size-20 place-items-center rounded-full ${tone}`}>
                        <Icon name={icon} className="size-9" />
                    </span>
                )}
                <p className={`inline-block rounded-full px-4 py-1 font-label text-label-md font-semibold ${tone}`}>
                    {label}
                </p>
                <h1 className="mt-3 text-balance font-headline text-headline-lg-mobile sm:text-[32px] sm:leading-10">
                    {title}
                </h1>
                <p className="mx-auto mt-3 max-w-md text-body-lg text-body-muted">{text}</p>
                {children}
                <div className="mt-lg flex flex-wrap justify-center gap-3 *:max-sm:w-full">{actions}</div>
            </section>
        </main>
    );
}
