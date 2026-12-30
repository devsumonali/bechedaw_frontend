import type { Metadata } from 'next';
import { RegisterForm } from '../../(auth)/auth/Register';

export const metadata: Metadata = { title: 'Create an Account' };

export default async function RegisterPage({ searchParams }: PageProps<'/register'>) {
    const { role } = await searchParams;
    return <RegisterForm defaultRole={role === 'seller' ? 'seller' : 'buyer'} />;
}
