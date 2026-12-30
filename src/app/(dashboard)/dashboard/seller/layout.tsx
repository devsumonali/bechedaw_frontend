import { SellerGate } from '@/(dashboard)/dashboard/seller/SellerGate';
import { DashboardShell } from '@/(dashboard)/dashboard/shared/Shell';

export default function SellerLayout({ children }: LayoutProps<'/dashboard/seller'>) {
    return (
        <DashboardShell role="seller">
            <SellerGate>{children}</SellerGate>
        </DashboardShell>
    );
}
