"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentSession, signOut } from "@/services/authService";

export function useMemberSession(expectedRole: "buyer" | "seller") {
  const router = useRouter();
  const [name, setName] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    getCurrentSession().then(({ user }) => {
      if (!active) return;
      if (!user) router.replace("/login");
      else if (user.role === "admin") router.replace("/dashboard/admin");
      else if (user.role !== expectedRole) router.replace(user.role === "seller" ? "/dashboard/seller" : "/dashboard/buyer");
      else { setName(user.name || "Member"); setReady(true); }
    }).catch(() => { if (active) router.replace("/login"); });
    return () => { active = false; };
  }, [expectedRole, router]);
  async function logout() { try { await signOut(); } finally { router.replace("/login"); } }
  return { name, ready, logout };
}
