import { ButtonLink } from '@/components/ui/button';
import { MessageCard } from '@/screens/errors/MessageCard';

export const metadata = { title: 'Access restricted' };

export default function UnauthorizedPage() {
    return (
        <MessageCard
            icon="shield"
            tone="bg-soft-peach text-[#8a4a1f]"
            label="Access Restricted • 403"
            title="Permission Required"
            text="Your account does not have permission to open this page. Go to your own dashboard, or return to the marketplace."
            actions={
                <>
                    <ButtonLink href="/dashboard">Open My Dashboard</ButtonLink>
                    <ButtonLink href="/" variant="secondary">
                        Return Home
                    </ButtonLink>
                </>
            }
        />
    );
}
