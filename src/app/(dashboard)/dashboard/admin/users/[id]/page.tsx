import type { Metadata } from 'next';
import { AdminUserDetails } from '@/(dashboard)/dashboard/admin/UserDetails';

export const metadata: Metadata = { title: 'User Details' };

export default async function Page({ params }: PageProps<'/dashboard/admin/users/[id]'>) {
    const { id } = await params;
    return <AdminUserDetails key={id} id={id} />;
}
