"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

const api = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function MemberDashboardPage() {
  const { role } = useParams<{ role: string }>(); const router = useRouter(); const [name, setName] = useState(""); const [checked, setChecked] = useState(false);
  useEffect(() => { fetch(`${api}/api/auth/get-session`, { credentials: "include" }).then(async (response) => { const data = await response.json(); if (!data?.user) router.replace("/login"); else if (data.user.role === "admin") router.replace("/dashboard/admin"); else { setName(data.user.name || "Member"); setChecked(true); } }).catch(() => router.replace("/login")); }, [router]);
  async function logout() { await fetch(`${api}/api/auth/sign-out`, { method: "POST", credentials: "include" }); router.replace("/login"); }
  return checked ? <main className="min-h-screen bg-main-background px-5 py-12"><section className="mx-auto max-w-[48rem] rounded-2xl border border-border-subtle bg-white-surface p-7 sm:p-10"><p className="font-label text-label-sm uppercase tracking-wide text-primary">{role} dashboard</p><h1 className="mt-2 font-headline text-headline-md">Welcome, {name}</h1><p className="mt-3 font-body text-body-md text-body-muted">Your Bechedaw account is ready. Marketplace tools for {role === "seller" ? "sellers" : "buyers"} are coming into this dashboard next.</p>{role === "seller" && <p className="mt-5 rounded-xl bg-soft-mint p-4 font-body text-label-md text-primary-hover">Seller accounts require NID verification and admin approval before listings can be published.</p>}<button onClick={logout} className="mt-7 rounded-btn bg-primary px-5 py-2.5 font-label text-label-md font-semibold text-white hover:bg-primary-hover">Log out</button></section></main> : <div className="grid min-h-screen place-items-center"><div className="size-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary"/></div>;
}
