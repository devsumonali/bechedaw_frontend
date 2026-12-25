import { Icon } from '@/components/shared/icon';

export type CommunityStory = {
    quote: string;
    initials: string;
    name: string;
    city: string;
    role: string;
};

export function CommunityStories({ stories }: { stories: CommunityStory[] }) {
    if (!stories.length) return null;
    return (
        <section className="bg-white-surface py-2xl lg:py-section">
            <div className="mx-auto max-w-container-max px-lg lg:px-xl">
                <div className="mb-2xl text-center">
                    <h2 className="font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">
                        Real People. Real Finds.
                    </h2>
                    <p className="mt-xs font-body text-body-lg text-body-muted">
                        Stories from buyers and sellers across our community.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-lg md:grid-cols-3">
                    {stories.map((story) => (
                        <figure
                            key={story.name}
                            className="flex flex-col justify-between gap-xl rounded-card border border-border-subtle bg-main-background p-lg shadow-[0_8px_30px_rgba(41,60,53,0.04)]"
                        >
                            <div>
                                <div className="mb-md flex gap-1 text-warm-coral">
                                    {Array.from({ length: 5 }, (_, i) => (
                                        <Icon
                                            key={i}
                                            name="star"
                                            className="size-4 fill-warm-coral"
                                        />
                                    ))}
                                </div>
                                <blockquote className="font-body text-body-md leading-relaxed text-primary-text">
                                    “{story.quote}”
                                </blockquote>
                            </div>
                            <figcaption className="flex items-center gap-sm border-t border-border-subtle pt-md">
                                <span className="flex size-11 items-center justify-center rounded-full bg-soft-mint font-title text-title-md text-primary">
                                    {story.initials}
                                </span>
                                <span className="flex flex-1 flex-col">
                                    <strong className="font-title text-title-md text-primary-text">
                                        {story.name}
                                    </strong>
                                    <span className="font-label text-label-sm text-secondary-text">
                                        {story.city} · {story.role}
                                    </span>
                                </span>
                                <Icon name="badge" className="size-5 text-primary" />
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
