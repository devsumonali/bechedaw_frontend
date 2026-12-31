import { AssistantChat } from '@/components/home/assistant-chat';
import { Icon } from '@/components/shared/icon';
import { Reveal } from '@/components/shared/reveal';
import { ButtonLink } from '@/components/ui/button';

export function AiShopping() {
    return (
        <section
            id="ai-shopping"
            className="border-b border-border-subtle bg-linear-to-br from-main-background via-light-green-surface to-soft-mint py-2xl lg:py-section"
        >
            <div className="mx-auto grid max-w-container-max items-center gap-2xl px-lg lg:grid-cols-[5fr_7fr] lg:px-xl">
                <Reveal className="flex flex-col items-start gap-md">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-white-surface px-md py-1.5 font-label text-label-md">
                        <Icon name="sparkle" className="size-4 text-primary" />
                        Smart Discovery
                    </span>
                    <h2 className="max-w-96 font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                        Meet Your Smart Shopping Companion.
                    </h2>
                    <p className="max-w-lg text-body-lg text-body-muted">
                        Tell us what you need. The Bechedaw Assistant finds products that match
                        your budget and preferences across Bangladesh.
                    </p>
                    <ButtonLink href="/ai-assistant" size="lg">
                        <Icon name="sparkle" className="size-4" />
                        Try AI Assistant
                    </ButtonLink>
                </Reveal>
                <AssistantChat />
            </div>
        </section>
    );
}
