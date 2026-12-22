"use client";

import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.replace("/");
        router.refresh();
      }}
      className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-muted hover:text-accent transition-colors"
    >
      Déconnexion
    </button>
  );
}
