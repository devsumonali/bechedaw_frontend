"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/shared/site-header";
import { SiteFooter } from "@/components/shared/site-footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const bare = pathname.startsWith("/dashboard/");
  return <><div className={bare ? "hidden" : "contents"}><SiteHeader /></div><main className="flex-1">{children}</main><div className={bare ? "hidden" : "contents"}><SiteFooter /></div></>;
}
