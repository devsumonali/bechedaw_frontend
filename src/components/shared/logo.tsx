import Link from 'next/link';
import { Icon } from '@/components/shared/icon';

export function Logo({ note }: { note?: string }) {
    return (
        <Link href="/" aria-label="Bechedaw.com home" className="group flex shrink-0 items-center gap-sm">
            <span className="grid size-10 place-items-center rounded-md bg-linear-to-br from-primary to-primary-hover text-white shadow-sm transition-transform duration-state-change group-hover:scale-105">
                <Icon name="camera" className="size-5" />
            </span>
            <span>
                <span className="block font-title text-title-lg leading-6 tracking-tight text-primary-text">
                    Bechedaw<span className="text-primary">.com</span>
                </span>
                {note && <span className="block text-label-sm text-body-muted">{note}</span>}
            </span>
        </Link>
    );
}
