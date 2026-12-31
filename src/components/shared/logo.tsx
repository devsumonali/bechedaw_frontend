import Link from 'next/link';
import { Icon } from '@/components/shared/icon';

export function Logo({ note, isCompact = false }: { note?: string; isCompact?: boolean }) {
    return (
        <Link href="/" aria-label="Bechedaw.com home" className="group flex shrink-0 items-center gap-sm">
            <span className="grid size-10 place-items-center rounded-xl bg-linear-to-br from-primary to-primary-hover text-white shadow-sm transition-transform duration-state-change group-hover:scale-105">
                <Icon name="bag" className="size-5" />
            </span>
            {/* The narrowest phones have no room for the name beside the signed-in buttons. */}
            <span className={isCompact ? 'max-[359px]:hidden' : ''}>
                <span className="block font-title text-title-lg leading-6 tracking-tight text-primary-text">
                    Bechedaw<span className="text-primary">.com</span>
                </span>
                {note && <span className="block text-label-sm text-body-muted">{note}</span>}
            </span>
        </Link>
    );
}
