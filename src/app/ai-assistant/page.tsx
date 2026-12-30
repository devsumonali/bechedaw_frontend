import type { Metadata } from 'next';
import { AssistantChat } from '@/components/home/assistant-chat';
import { PageIntro } from '@/components/ui/page-intro';

export const metadata: Metadata = {
    title: 'Bechedaw Assistant',
    description: 'Find live listings by item, budget, condition, and city.',
};

export default function AiAssistantPage() {
    return (
        <main className="min-h-[70vh] bg-main-background">
            <PageIntro
                title="Bechedaw Assistant"
                description="Describe the item, your budget, and your city. The assistant searches the listings that are for sale right now."
            />
            <div className="mx-auto max-w-3xl px-lg py-xl">
                <AssistantChat isTall />
            </div>
        </main>
    );
}
