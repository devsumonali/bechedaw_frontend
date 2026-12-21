"use client";

export function NewsletterForm() {
  return <form action="#footer" className="flex rounded-btn border border-border-subtle bg-main-background p-xs"><input type="email" aria-label="Email for weekly updates" placeholder="Your email address" className="min-w-0 flex-1 border-0 bg-transparent px-sm text-label-md outline-none focus:ring-0"/><button type="button" className="rounded-btn bg-primary px-md py-sm font-label text-label-md text-white hover:bg-primary-hover">Subscribe</button></form>;
}
