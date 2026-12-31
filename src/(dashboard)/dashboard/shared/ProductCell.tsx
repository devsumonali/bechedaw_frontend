import { Photo } from '@/components/ui/media';

/** The picture, title, and one line of detail that open a table row. */
export function ProductCell({
    image,
    title,
    children,
}: {
    image?: string;
    title: string;
    children?: React.ReactNode;
}) {
    return (
        <span className="flex items-center gap-3">
            <span className="relative size-12 shrink-0 overflow-hidden rounded-xl bg-soft-mint">
                <Photo src={image} alt="" sizes="48px" />
            </span>
            <span className="min-w-0">
                <span className="line-clamp-1 font-label text-label-lg">{title}</span>
                {children && (
                    <span className="block text-label-md font-normal text-body-muted">{children}</span>
                )}
            </span>
        </span>
    );
}
