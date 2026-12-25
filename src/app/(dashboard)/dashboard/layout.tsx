export default function DashboardLayout({ children }: LayoutProps<'/dashboard'>) {
    return <div className="min-h-screen bg-main-background">{children}</div>;
}
