import { Icon } from "@/components/icons/icon";

const stories = [
  ["Bought a Canon M50 from a verified seller in Uttara. The checkout felt completely safe, and the camera arrived in spotless condition.", "NR", "Nadia Rahman", "Dhaka", "Buyer"],
  ["Cleared out my study desk and bookshelf before moving apartments. Both sold within four days without any spam messages.", "FC", "Farhan Chowdhury", "Chattogram", "Seller"],
  ["The AI assistant saved me hours of scrolling—it found a gently used washing machine in my exact budget right in Mohammadpur.", "TA", "Tasnim Akter", "Dhaka", "Buyer"],
] as const;

export function CommunityStories() {
  return <section className="bg-white-surface py-2xl lg:py-section"><div className="mx-auto max-w-container-max px-lg lg:px-xl"><div className="mb-2xl text-center"><h2 className="font-headline text-headline-md-mobile text-primary-text lg:text-headline-md">Real People. Real Finds.</h2><p className="mt-xs font-body text-body-lg text-body-muted">Stories from buyers and sellers across our community.</p></div><div className="grid grid-cols-1 gap-lg md:grid-cols-3">{stories.map(([quote,initials,name,city,role])=><figure key={name} className="flex flex-col justify-between gap-xl rounded-card border border-border-subtle bg-main-background p-lg shadow-[0_8px_30px_rgba(41,60,53,0.04)]"><div><div className="mb-md flex gap-1 text-warm-coral">{Array.from({length:5},(_,i)=><Icon key={i} name="star" className="size-4 fill-warm-coral"/>)}</div><blockquote className="font-body text-body-md leading-relaxed text-primary-text">“{quote}”</blockquote></div><figcaption className="flex items-center gap-sm border-t border-border-subtle pt-md"><span className="flex size-11 items-center justify-center rounded-full bg-soft-mint font-title text-title-md text-primary">{initials}</span><span className="flex flex-1 flex-col"><strong className="font-title text-title-md text-primary-text">{name}</strong><span className="font-label text-label-sm text-secondary-text">{city} · {role}</span></span><Icon name="badge" className="size-5 text-primary"/></figcaption></figure>)}</div></div></section>;
}
