import { Icon } from '@/components/shared/icon';
import { Reveal } from '@/components/shared/reveal';
import { ButtonLink } from '@/components/ui/button';
import { AssistantChat } from '@/components/home/assistant-chat';

export function AiShopping() {
    return (
        <section
            id="ai-shopping"
            className="bg-linear-to-br from-soft-mint via-light-green-surface to-white-surface py-2xl lg:py-section"
        >
            <div className="mx-auto grid max-w-container-max items-center gap-2xl px-lg lg:grid-cols-2 lg:px-xl">
                <Reveal className="flex flex-col items-start gap-md">
                    <h2 className="font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                        Meet Your Smart Shopping Companion
                    </h2>
                    <p className="text-body-lg text-body-muted">
                        Describe what you need in plain words. The Bechedaw Assistant reads your
                        budget, condition, and city, then recommends items that are for sale right
                        now.
                    </p>
                    <ButtonLink href="/ai-assistant" size="lg">
                        Open the Assistant
                        <Icon name="arrow" className="size-4" />
                    </ButtonLink>
                </Reveal>
                <AssistantChat />
            </div>
        </section>
    );
}
