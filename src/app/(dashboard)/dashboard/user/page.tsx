import type { Metadata } from 'next';
import { UserOverview } from '@/(dashboard)/dashboard/user/Overview';

export const metadata: Metadata = { title: 'My Dashboard' };

export default function Page() {
    return <UserOverview />;
}
