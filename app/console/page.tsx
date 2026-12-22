"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ADMIN_PATH } from "@/lib/auth";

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
    <div className="min-h-screen flex items-center justify-center px-6 -mt-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/emblem.png"
            alt="TIVELA"
            className="w-14 h-14 mx-auto object-contain"
          />
          <p className="wordmark text-2xl font-semibold mt-4">TIVELA</p>
          <p className="text-xs tracking-[0.35em] uppercase text-[#8f8f98] mt-2">
            Studio · Accès privé
          </p>
        </div>

        <form onSubmit={onSubmit} className="card p-8">
          <label className="block text-xs tracking-[0.18em] uppercase text-[#8f8f98]">
            Compte
          </label>
          <input
            type="text"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            autoComplete="username"
            className="mt-2 w-full bg-[#0b0b0d] border border-[rgba(201,162,39,0.25)] rounded-lg px-4 py-3 text-sm text-[#f2eee3] outline-none focus:border-[#c9a227] transition"
            placeholder="Nom du compte"
          />

          <label className="block text-xs tracking-[0.18em] uppercase text-[#8f8f98] mt-6">
            Code d&apos;accès
          </label>
          <input
            type="password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            autoComplete="current-password"
            className="mt-2 w-full bg-[#0b0b0d] border border-[rgba(201,162,39,0.25)] rounded-lg px-4 py-3 text-sm text-[#f2eee3] outline-none focus:border-[#c9a227] transition"
            placeholder="••••••••••••••••"
          />

          {error && (
            <p className="mt-4 text-sm text-[#ef4444]">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-8 w-full py-3.5 rounded-full bg-gradient-to-r from-[#8f6f14] via-[#c9a227] to-[#8f6f14] text-[#141419] font-semibold text-sm tracking-wide hover:brightness-110 transition disabled:opacity-50"
          >
            {loading ? "Connexion…" : "Entrer dans le studio"}
          </button>

          <p className="mt-6 text-center text-xs text-[#8f8f98]">
            Console d&apos;opérations du label · accès réservé
          </p>
        </form>
      </div>
    </div>
  );
}
