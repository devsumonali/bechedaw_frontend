import { Reveal } from '@/components/shared/reveal';
import { Avatar } from '@/components/ui/media';
import { Stars } from '@/components/ui/panel';

export type CommunityStory = {
    _id: string;
    quote: string;
    rating: number;
    name: string;
    listingTitle?: string;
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
                    <p className="mt-xs text-body-lg text-body-muted">
                        Reviews written by buyers after their orders arrived.
                    </p>
                </div>
                <div className="grid gap-lg md:grid-cols-3">
                    {stories.map((story, index) => (
                        <Reveal key={story._id} delay={index * 0.06}>
                            <figure className="flex h-full flex-col justify-between gap-lg rounded-card border border-border-subtle bg-linear-to-b from-main-background to-white-surface p-lg shadow-[0_8px_30px_rgba(41,60,53,0.04)] lg:p-xl">
                                <div>
                                    <Stars rating={story.rating} />
                                    <blockquote className="mt-md line-clamp-6 text-body-md text-primary-text">
                                        “{story.quote}”
                                    </blockquote>
                                </div>
                                <figcaption className="flex items-center gap-sm border-t border-border-subtle pt-md">
                                    <Avatar name={story.name} />
                                    <span className="min-w-0 flex-1">
                                        <strong className="block font-title text-title-md">
                                            {story.name}
                                        </strong>
                                        {story.listingTitle && (
                                            <span className="block truncate text-label-md font-normal text-body-muted">
                                                Bought {story.listingTitle}
                                            </span>
                                        )}
                                    </span>
                                    <span className="shrink-0 rounded-full bg-soft-mint px-3 py-1 text-label-sm">
                                        Buyer
                                    </span>
                                </figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
