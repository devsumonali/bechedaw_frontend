import type { Metadata } from 'next';
import { ProfilePage } from '@/(dashboard)/dashboard/shared/AccountPages';

export const metadata: Metadata = { title: 'Profile Settings' };

export default function Page() {
    return <ProfilePage />;
}
