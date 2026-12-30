'use client';

import { MotionConfig } from 'motion/react';
import { usePathname } from 'next/navigation';
import { Toaster } from 'sonner';
import { SiteFooter } from '@/components/shared/site-footer';
import { SiteHeader } from '@/components/shared/site-header';
import { SessionProvider } from '@/providers/session';

export function MainLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    // Dashboards bring their own navigation.
    const isDashboard = pathname === '/dashboard' || pathname.startsWith('/dashboard/');
    return (
        <MotionConfig reducedMotion="user">
            <SessionProvider>
                {!isDashboard && <SiteHeader />}
                <div className="flex-1">{children}</div>
                {!isDashboard && <SiteFooter />}
                <Toaster position="top-center" richColors closeButton />
            </SessionProvider>
        </MotionConfig>
    );
}
