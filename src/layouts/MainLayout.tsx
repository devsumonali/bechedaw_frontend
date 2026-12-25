'use client';

import { usePathname } from 'next/navigation';
import { SiteHeader } from '@/components/shared/site-header';
import { SiteFooter } from '@/components/shared/site-footer';

export function MainLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const bare = pathname.startsWith('/dashboard/');
    return (
        <>
            <div className={bare ? 'hidden' : 'contents'}>
                <SiteHeader />
            </div>
            <div className="flex-1">{children}</div>
            <div className={bare ? 'hidden' : 'contents'}>
                <SiteFooter />
            </div>
        </>
    );
}
