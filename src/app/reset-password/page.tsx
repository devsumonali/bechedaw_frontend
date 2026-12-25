import { Suspense } from 'react';
import { ResetPasswordForm } from '../../(auth)/auth/PasswordRecovery';

export default function ResetPasswordPage() {
    return (
        <Suspense fallback={<main className="p-10">Loading password form…</main>}>
            <ResetPasswordForm />
        </Suspense>
    );
}
