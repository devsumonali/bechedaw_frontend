import type { Metadata } from 'next';
import { FullPageSpinner } from '@/components/ui/feedback';
import { Suspense } from 'react';
import { ResetPasswordForm } from '../../(auth)/auth/PasswordRecovery';

export const metadata: Metadata = { title: 'Reset Password' };

export default function ResetPasswordPage() {
    return (
        <Suspense fallback={<FullPageSpinner label="Loading" />}>
            <ResetPasswordForm />
        </Suspense>
    );
}
