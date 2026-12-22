import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";
import {
  ADMIN_PATH,
  SESSION_COOKIE,
  verifySessionToken,
} from "@/lib/auth";
import { getConnections } from "@/lib/connections";
import { PIPELINE, FINANCE_COSTS, FINANCE_SCENARIOS, PLAYBOOK } from "@/lib/data";
import { LogoutButton } from "@/components/logout-button";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "Studio — console privée",
  robots: { index: false, follow: false },
};

const stateDot: Record<string, string> = {
  ok: "status-live",
  missing: "status-off",
  manual: "status-wait",
  error: "status-off",
};

function DashboardFallback() {
  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16">
      <p className="eyebrow">Chargement de la console…</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-7">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="card p-6 h-32 animate-pulse bg-band" />
        ))}
      </div>
    </div>
  );
}

async function DashboardContent() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const user = await verifySessionToken(token);
  if (!user) {
    redirect(`/${ADMIN_PATH}`);
  }
  const connections = await getConnections();

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-10 space-y-14">
      {/* ---------------- KPIs ---------------- */}
      <section>
        <h1 className="text-3xl font-black tracking-tight">Vue d&apos;ensemble</h1>
        <p className="text-sm text-muted mt-2">
          Données consolidées du label. Les compteurs passent en direct dès
          que les clés API sont branchées (voir « Données &amp; API »
          ci-dessous).
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-7">
          {[
            { label: "Streams totaux", value: "0", note: "Première sortie : Q1 2027" },
            { label: "Revenus cumulés", value: "0 $", note: "Distribution pas encore activée" },
            { label: "Artistes actifs", value: "6", note: "3 lignes stratégiques" },
            { label: "Sorties planifiées", value: "6", note: "Singles de lancement" },
          ].map((kpi) => (
            <div key={kpi.label} className="card p-6">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-muted">
                {kpi.label}
              </p>
              <p className="kpi-value text-4xl text-black mt-3">{kpi.value}</p>
              <p className="text-xs text-muted mt-2">{kpi.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Pipeline ---------------- */}
      <section>
        <div className="flex items-baseline gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight">Artistes &amp; pipeline de sorties</h2>
          <div className="rule flex-1" />
        </div>
        <p className="text-sm text-muted mt-2 mb-5">
          Cadence cible : 1 single / artiste / 4–6 semaines, le vendredi,
          avec pitch Spotify ≥ 7 jours avant la sortie.
        </p>
        <div className="card overflow-x-auto">
          <table className="ops">
            <thead>
              <tr>
                <th>Artiste</th>
                <th>Ligne</th>
                <th>Genre</th>
                <th>Single de lancement</th>
                <th>Cible</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {PIPELINE.map((r) => (
                <tr key={r.artist}>
                  <td className="text-black font-bold">{r.artist}</td>
                  <td className="text-muted">{r.lane}</td>
                  <td className="text-muted">{r.genre}</td>
                  <td className="font-semibold">“{r.single}”</td>
                  <td className="text-muted">{r.cible}</td>
                  <td>
                    <span className="inline-flex items-center gap-2 text-xs text-muted">
                      <span className="status-dot status-wait" />
                      {r.statut}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------------- Connections ---------------- */}
      <section>
        <div className="flex items-baseline gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight">Données &amp; API</h2>
          <div className="rule flex-1" />
        </div>
        <p className="text-sm text-muted mt-2 mb-5">
          Chaque source de données se branche par variable d&apos;environnement
          (voir <code className="font-mono text-[0.85em] border border-line px-1.5 py-0.5 bg-band">.env.example</code>). L&apos;état
          passe automatiquement à « connectée » dès que la clé est détectée.
        </p>
        <div className="grid md:grid-cols-2 gap-5">
          {connections.map((c) => (
            <div key={c.id} className="card p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="font-bold text-black">{c.name}</p>
                <span className="inline-flex items-center gap-2 text-xs text-muted">
                  <span className={`status-dot ${stateDot[c.state]}`} />
                  {c.stateLabel}
                </span>
              </div>
              <p className="text-sm text-muted mt-2">{c.purpose}</p>
              {c.envVars.length > 0 && (
                <p className="text-xs text-faint mt-3 font-mono">
                  {c.envVars.join(" · ")}
                </p>
              )}
              <p className="text-xs text-muted mt-3 leading-relaxed">
                {c.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Finance ---------------- */}
      <section>
        <div className="flex items-baseline gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight">Modèle financier</h2>
          <div className="rule flex-1" />
        </div>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-5 mt-5">
          <div className="card p-6">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-muted">
              Coûts fixes an 1
            </p>
            <table className="ops mt-3">
              <tbody>
                {FINANCE_COSTS.map((c) => (
                  <tr key={c.poste}>
                    <td className="text-sm text-muted">{c.poste}</td>
                    <td className="text-sm font-semibold whitespace-nowrap text-right">
                      {c.cout}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="text-sm text-black font-bold">Total estimé</td>
                  <td className="text-sm font-black text-right whitespace-nowrap">
                    ≈ 730 – 1 300 $ / an
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="card p-6">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-muted">
              Scénarios de revenus à 12 mois
            </p>
            <div className="mt-4 space-y-6">
              {FINANCE_SCENARIOS.map((s) => (
                <div key={s.nom}>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-sm text-black font-bold">
                      {s.nom}
                      <span className="text-xs text-muted font-normal ml-2">
                        {s.hypothese}
                      </span>
                    </p>
                    <p className="text-sm font-semibold whitespace-nowrap">
                      {s.an}
                    </p>
                  </div>
                  <div className="bar-track h-1.5 mt-2">
                    <div
                      className="bar-fill"
                      style={{ width: `${s.pourcentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted mt-2">
                    {s.streams} · {s.revenus}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted mt-6 leading-relaxed">
              Base de calcul : 3 – 5 $ / 1 000 streams Spotify ; YouTube en
              supplément (≈ 61 % des revenus du top IA selon l&apos;analyse de
              marché — voir le plan stratégique détaillé).
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- Playbook ---------------- */}
      <section>
        <div className="flex items-baseline gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight">Playbook de production</h2>
          <div className="rule flex-1" />
        </div>
        <p className="text-sm text-muted mt-2 mb-5">
          La chaîne de production TIVELA — écrite pour rester « AI-assisted »
          et monétisable partout.
        </p>
        <div className="grid md:grid-cols-2 gap-5">
          {PLAYBOOK.map((p) => (
            <div key={p.step} className="card p-6">
              <div className="flex items-baseline gap-3">
                <p className="text-lg font-black">{p.step}</p>
                <p className="text-sm font-bold text-black">{p.title}</p>
              </div>
              <p className="text-xs text-muted leading-relaxed mt-3">
                {p.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-faint pb-4">
        TIVELA STUDIO · console privée · cette URL n&apos;est référencée nulle
        part — ne la partagez pas.
      </footer>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top bar */}
      <div className="border-b border-line bg-white sticky top-0 z-40">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo compact />
            <div className="hidden sm:block border-l border-line pl-3 ml-1">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-muted">
                Centre d&apos;opérations du label
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-xs text-muted">
              Connecté :{" "}
              <span className="font-bold text-black">vitalcheffe</span>
            </span>
            <LogoutButton />
          </div>
        </div>
      </div>

      <Suspense fallback={<DashboardFallback />}>
        <DashboardContent />
      </Suspense>
    </div>
  );
}
