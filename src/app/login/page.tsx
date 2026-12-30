import type { Metadata } from 'next';
import { Suspense } from 'react';
import { FullPageSpinner } from '@/components/ui/feedback';
import { LoginForm } from '../../(auth)/auth/Login';

export const metadata: Metadata = { title: 'Login' };

export default function LoginPage() {
    return (
        <Suspense fallback={<FullPageSpinner label="Loading" />}>
            <LoginForm />
        </Suspense>
    );
}
