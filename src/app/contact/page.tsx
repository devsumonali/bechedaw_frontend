import type { Metadata } from 'next';
import { ContactForm } from '@/components/shared/contact-form';
import { Icon, type IconName } from '@/components/shared/icon';
import { PageIntro } from '@/components/ui/page-intro';
import { Panel } from '@/components/ui/panel';
import { site } from '@/lib/site';

export const metadata: Metadata = {
    title: 'Contact Us',
    description: 'Contact the Bechedaw support team.',
};

const details: Array<[IconName, string, string]> = [
    ['mail', 'Email', site.email],
    ['phone', 'Phone', site.phone],
    ['pin', 'Office', site.address],
    ['clock', 'Support hours', site.hours],
];
const questions = [
    ['When does the seller get my money?', 'After you confirm that the item arrived. Until then, Bechedaw holds the payment.'],
    ['How do I ask for a refund?', 'Open the order in My Orders and choose Request Refund. An admin reviews each request.'],
    ['How long does listing approval take?', 'Every new listing is checked by an admin. You get a notification with the decision.'],
    ['Can a buyer also sell?', 'Yes. Apply from the Become a Seller page with an NID or business document.'],
];

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-main-background pb-3xl">
            <PageIntro
                title="Contact Bechedaw"
                description="Ask about an order, a listing, or your account. For order help, include the order number."
            />
            <div className="mx-auto grid max-w-container-max items-start gap-xl px-lg py-xl lg:grid-cols-[1fr_1.3fr] lg:px-xl">
                <Panel title="Reach Us">
                    <ul className="grid gap-md">
                        {details.map(([icon, label, value]) => (
                            <li key={label} className="flex gap-3">
                                <span className="grid size-11 shrink-0 place-items-center rounded-media bg-soft-mint text-primary">
                                    <Icon name={icon} className="size-5" />
                                </span>
                                <span className="min-w-0 break-words">
                                    <span className="block text-label-lg font-normal text-body-muted">
                                        {label}
                                    </span>
                                    <span className="text-body-lg">{value}</span>
                                </span>
                            </li>
                        ))}
                    </ul>
                </Panel>
                <Panel title="Send a Message">
                    <ContactForm />
                </Panel>
            </div>
            <section id="faq" className="mx-auto max-w-container-max scroll-mt-24 px-lg lg:px-xl">
                <h2 className="font-headline text-headline-md-mobile lg:text-headline-md">
                    Common Questions
                </h2>
                <div className="mt-lg grid items-start gap-md md:grid-cols-2">
                    {questions.map(([question, answer]) => (
                        <details
                            key={question}
                            className="group rounded-card border border-border-subtle bg-white-surface p-lg"
                        >
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-title text-title-md">
                                {question}
                                <Icon
                                    name="down"
                                    className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                                />
                            </summary>
                            <p className="mt-3 text-body-md text-body-muted">{answer}</p>
                        </details>
                    ))}
                </div>
            </section>
        </main>
    );
}
