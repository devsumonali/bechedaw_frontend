"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);
  return submitted ? <p role="status" className="rounded-card bg-soft-mint px-md py-sm font-label text-label-md text-primary">Thanks for subscribing.</p> : <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} className="flex rounded-btn border border-border-subtle bg-main-background p-xs"><input type="email" aria-label="Email for weekly updates" placeholder="Your email address" required className="min-w-0 flex-1 border-0 bg-transparent px-sm text-label-md outline-none focus:ring-0"/><button type="submit" className="rounded-btn bg-primary px-md py-sm font-label text-label-md text-white hover:bg-primary-hover">Subscribe</button></form>;
}
