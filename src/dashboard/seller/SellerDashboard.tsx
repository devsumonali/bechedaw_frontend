"use client";

import { useMemberSession } from "@/hooks/use-member-session";

export function SellerDashboard() {
  const { name, ready, logout } = useMemberSession("seller");
  if (!ready) return <div className="grid min-h-screen place-items-center"><div className="size-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary"/></div>;
  return <main className="min-h-screen bg-main-background px-5 py-12"><section className="mx-auto max-w-[48rem] rounded-2xl border border-border-subtle bg-white-surface p-7 sm:p-10"><p className="font-label text-label-sm uppercase tracking-wide text-primary">Seller dashboard</p><h1 className="mt-2 font-headline text-headline-md">Welcome, {name}</h1><p className="mt-3 font-body text-body-md text-body-muted">Your seller account is ready.</p><p className="mt-5 rounded-xl bg-soft-mint p-4 font-body text-label-md text-primary-hover">Seller accounts require NID verification and admin approval before listings can be published.</p><button onClick={logout} className="mt-7 rounded-btn bg-primary px-5 py-2.5 font-label text-label-md font-semibold text-white hover:bg-primary-hover">Log out</button></section></main>;
}
