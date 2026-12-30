import type { Metadata } from 'next';
import './globals.css';
import { MainLayout } from '@/layouts/MainLayout';

export const metadata: Metadata = {
    title: {
        default: 'Bechedaw.com — Community Buy & Sell Marketplace in Bangladesh',
        template: '%s | Bechedaw.com',
    },
    description:
        'Discover pre-loved treasures, shop smarter, and give your unused items a new home with Bangladesh’s trusted community marketplace.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                {/* Global fonts are loaded once from the root App Router layout. */}
                {/* eslint-disable-next-line @next/next/no-page-custom-font */}
                <link
                    href="https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="flex min-h-full flex-col" suppressHydrationWarning>
                <MainLayout>{children}</MainLayout>
            </body>
        </html>
    );
}
