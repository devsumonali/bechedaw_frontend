import type { Metadata } from 'next';
import { AssistantChat } from '@/components/home/assistant-chat';

export const metadata: Metadata = {
    title: 'Bechedaw Assistant',
    description: 'Find live listings by item, budget, condition, and city.',
};

export default function AiAssistantPage() {
    return (
        <main className="min-h-[70vh] bg-main-background">
            <div className="mx-auto max-w-container-max px-lg py-xl lg:px-xl">
                <AssistantChat isPage />
            </div>
        </main>
    );
}
