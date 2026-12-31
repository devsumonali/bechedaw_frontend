import { ButtonLink } from '@/components/ui/button';
import { MessageCard } from './MessageCard';

export function NotFound() {
    return (
        <MessageCard
            tone="bg-soft-peach text-[#94403a]"
            label="Error 404"
            title="We couldn’t find that page."
            text="The listing may have been sold, removed by the seller, or the link might be mistyped."
            actions={
                <>
                    <ButtonLink href="/">Back to Homepage</ButtonLink>
                    <ButtonLink href="/explore" variant="secondary">
                        Browse Listings
                    </ButtonLink>
                </>
            }
        />
    );
}
