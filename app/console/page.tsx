"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ADMIN_PATH } from "@/lib/auth";
import { Logo } from "@/components/logo";

export default function ConsoleLoginPage() {
  const router = useRouter();
  const [user, setUser] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user, code }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Identifiants invalides.");
        setLoading(false);
        return;
      }
      router.replace(`/${ADMIN_PATH}/dashboard`);
      router.refresh();
    } catch {
      setError("Erreur réseau.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-band">
      <div className="w-full max-w-md">
        <div className="text-center mb-9">
          <div className="flex justify-center">
            <Logo />
          </div>
          <p className="eyebrow mt-5">Studio · Accès privé</p>
        </div>

        <form onSubmit={onSubmit} className="card p-9">
          <label className="block text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted">
            Compte
          </label>
          <input
            type="text"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            autoComplete="username"
            className="field mt-2"
            placeholder="Nom du compte"
          />

          <label className="block text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted mt-6">
            Code d&apos;accès
          </label>
          <input
            type="password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            autoComplete="current-password"
            className="field mt-2"
            placeholder="••••••••••••••••"
          />

          {error && (
            <p className="mt-4 text-sm text-accent font-medium">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn w-full mt-8 disabled:opacity-50"
          >
            {loading ? "Connexion…" : "Entrer dans le studio"}
          </button>

          <p className="mt-6 text-center text-xs text-faint">
            Console d&apos;opérations du label · accès réservé
          </p>
        </form>
      </div>
    </div>
  );
}
