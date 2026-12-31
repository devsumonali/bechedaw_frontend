import type { Metadata } from 'next';
import { ContactForm } from '@/components/shared/contact-form';
import { Icon, type IconName } from '@/components/shared/icon';
import { Panel } from '@/components/ui/panel';
import { site } from '@/lib/site';

export const metadata: Metadata = {
    title: 'Contact Us',
    description: 'Contact the Bechedaw support team.',
};

const details: Array<{ icon: IconName; title: string; text: string; note?: string }> = [
    { icon: 'mail', title: 'Email Support', text: site.email, note: 'Include your order number' },
    { icon: 'phone', title: 'Helpline', text: site.phone, note: site.hours },
    { icon: 'pin', title: 'Dhaka Office', text: site.address },
];
const questions = [
    ['How does NID seller verification work?', 'A seller sends an NID or business document. An admin checks it before the store can open.'],
    ['How are SSLCommerz payments protected?', 'Bechedaw holds your payment. The seller is paid after you confirm that the item arrived.'],
    ['What is the return & refund policy?', 'Open the order in My Orders and choose Request Refund. An admin reviews each request.'],
    ['How long does listing approval take?', 'An admin checks every new listing. You get a notification with the decision.'],
    ['Can a buyer also sell?', 'Yes. Apply from the Become a Seller page with an NID or business document.'],
];

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-main-background">
            <div className="mx-auto max-w-container-max px-lg py-xl lg:px-xl lg:py-2xl">
                <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg">
                    We’re Here to Help
                </h1>
                <p className="mt-2 max-w-2xl text-body-lg text-body-muted">
                    Questions about an order, seller verification, or safe payments? Reach our Dhaka
                    support team.
                </p>
                <ul className="mt-xl grid gap-lg lg:mt-2xl lg:grid-cols-3">
                    {details.map((item) => (
                        <li
                            key={item.title}
                            className="flex gap-md rounded-card border border-border-subtle bg-white-surface p-lg"
                        >
                            <span
                                className={`grid size-12 shrink-0 place-items-center rounded-media ${item.icon === 'pin' ? 'bg-soft-peach text-[#b8543a]' : 'bg-soft-mint text-primary'}`}
                            >
                                <Icon name={item.icon} className="size-5" />
                            </span>
                            <span className="min-w-0 break-words">
                                <strong className="block font-title text-title-md">{item.title}</strong>
                                <span className="block text-body-md text-body-muted">{item.text}</span>
                                {item.note && (
                                    <span className="mt-0.5 block text-label-md text-body-muted">
                                        {item.note}
                                    </span>
                                )}
                            </span>
                        </li>
                    ))}
                </ul>
                <div className="mt-xl grid items-start gap-xl lg:mt-2xl lg:grid-cols-[1.42fr_1fr]">
                    <Panel
                        title="Send Us a Message"
                        className="shadow-[0_8px_30px_rgba(41,60,53,0.05)] lg:p-xl"
                    >
                        <ContactForm />
                    </Panel>
                    <section
                        id="faq"
                        className="scroll-mt-24 rounded-card border border-border-subtle bg-soft-mint p-lg lg:p-xl"
                    >
                        <h2 className="font-title text-title-lg">Quick Answers &amp; FAQs</h2>
                        <div className="mt-md grid gap-2">
                            {questions.map(([question, answer]) => (
                                <details
                                    key={question}
                                    className="group rounded-media border border-border-subtle bg-white-surface p-md"
                                >
                                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-label text-label-lg [&::-webkit-details-marker]:hidden">
                                        {question}
                                        <Icon
                                            name="arrow"
                                            className="size-4 shrink-0 text-primary transition-transform group-open:rotate-90"
                                        />
                                    </summary>
                                    <p className="mt-2 text-body-md text-body-muted">{answer}</p>
                                </details>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
