import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import {
  ADMIN_PATH,
  SESSION_COOKIE,
  verifySessionToken,
} from "@/lib/auth";
import { getConnections } from "@/lib/connections";
import { PIPELINE, PLAYBOOK } from "@/lib/data";
import {
  PLATFORM_RATES,
  FIXED_COSTS,
  SCENARIOS_12M,
  TIMELINE_TRUTHS,
  RELEASE_WAVES,
  SYNC_PLAN,
  CONTENT_OPS,
  RISKS,
  LEDGER_INITIAL,
} from "@/lib/business";
import { LogoutButton } from "@/components/logout-button";
import { Logo } from "@/components/logo";
import { EconCalculator } from "@/components/console/econ-calculator";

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
          Données consolidées du label. Économie unitaire vérifiée déc. 2026 —
          les compteurs passent en direct dès que les clés API sont branchées.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-7">
          {[
            { label: "Streams totaux", value: "0", note: "Vague 1 : Q1 2027" },
            { label: "Revenus cumulés", value: "0 $", note: "Réaliste : premier dollar en 4–6 mois" },
            { label: "Artistes actifs", value: "6", note: "3 lignes, 3 vagues de sorties" },
            { label: "Coûts fixes an 1", value: "186 $", note: "Lean vérifié (DistroKid + Suno Pro)" },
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

      {/* ---------------- Vagues de sorties ---------------- */}
      <section>
        <div className="flex items-baseline gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight">Vagues de sorties — décision commerciale</h2>
          <div className="rule flex-1" />
        </div>
        <p className="text-sm text-muted mt-2 mb-5">
          Instrumentaux d&apos;abord (sync-safe, zéro détection vocale), personas
          ensuite (canaux propres), afropop vocal en dernier. Un single par
          artiste toutes les 4–6 semaines après le lancement de sa vague.
        </p>
        <div className="card overflow-x-auto">
          <table className="ops">
            <thead>
              <tr>
                <th>Vague</th>
                <th>Artistes</th>
                <th>Singles</th>
                <th>Fenêtre</th>
                <th>Logique commerciale</th>
              </tr>
            </thead>
            <tbody>
              {RELEASE_WAVES.map((w) => (
                <tr key={w.vague}>
                  <td className="text-black font-bold whitespace-nowrap">{w.vague}</td>
                  <td className="text-black font-semibold">{w.artists.join(" · ")}</td>
                  <td className="text-muted">“{w.singles.join("” · “")}”</td>
                  <td className="text-muted whitespace-nowrap">{w.fenetre}</td>
                  <td className="text-xs text-muted leading-relaxed max-w-md">{w.logique}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card overflow-x-auto mt-5">
          <table className="ops">
            <thead>
              <tr>
                <th>Artiste</th>
                <th>Ligne</th>
                <th>Genre</th>
                <th>Single de lancement</th>
                <th>Vague</th>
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

      {/* ---------------- Économie unitaire vérifiée ---------------- */}
      <section>
        <div className="flex items-baseline gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight">Économie unitaire — vérifiée</h2>
          <div className="rule flex-1" />
        </div>
        <p className="text-sm text-muted mt-2 mb-5">
          Par 1 000 streams (enregistrement + publishing). Sources : Manatt /
          Billboard (nov. 2026) pour les taux US, Spotify Loud&amp;Clear pour
          le pool, étude AIR 300 chaînes pour YouTube.
        </p>
        <div className="card overflow-x-auto">
          <table className="ops">
            <thead>
              <tr>
                <th>Plateforme</th>
                <th>$/1 000 streams</th>
                <th>Note / source</th>
              </tr>
            </thead>
            <tbody>
              {PLATFORM_RATES.map((p) => (
                <tr key={p.platform}>
                  <td className="text-black font-bold">{p.platform}</td>
                  <td className="font-semibold whitespace-nowrap">{p.per1000}</td>
                  <td className="text-xs text-muted leading-relaxed">{p.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid lg:grid-cols-[1fr_1.2fr] gap-5">
          <div className="card p-6">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-muted">
              Coûts fixes an 1 (vérifiés)
            </p>
            <table className="ops mt-3">
              <tbody>
                {FIXED_COSTS.map((c) => (
                  <tr key={c.poste}>
                    <td className="text-sm text-muted">{c.poste}</td>
                    <td className="text-sm font-semibold whitespace-nowrap text-right">
                      {c.cout}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="text-sm text-black font-bold">Structure lean / full</td>
                  <td className="text-sm font-black text-right whitespace-nowrap">
                    186 $ / 988 $
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-faint mt-4 leading-relaxed">
              Seuils de rentabilité : 43 300 streams/an (lean) · 230 000
              streams/an (full-stack).
            </p>
          </div>

          <div className="card p-6">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-muted">
              Scénarios 12 mois — honnêtes
            </p>
            <div className="mt-4 space-y-6">
              {SCENARIOS_12M.map((s) => (
                <div key={s.nom}>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-sm text-black font-bold">
                      {s.nom}
                      <span className="text-xs text-muted font-normal ml-2">
                        {s.probabilite}
                      </span>
                    </p>
                    <p className="text-sm font-semibold whitespace-nowrap text-right">
                      {s.totalMois12.split(" — ")[0]}
                    </p>
                  </div>
                  <div className="bar-track h-1.5 mt-2">
                    <div className="bar-fill" style={{ width: `${s.largeur}%` }} />
                  </div>
                  <p className="text-xs text-muted mt-2">
                    {s.hypotheses}
                  </p>
                  <p className="text-xs text-faint mt-1">
                    YouTube {s.youtube} · DSP {s.streaming}
                  </p>
                </div>
              ))}
            </div>
            <ul className="mt-6 space-y-2 border-t border-line pt-4">
              {TIMELINE_TRUTHS.map((t) => (
                <li key={t} className="text-xs text-muted leading-relaxed flex gap-2">
                  <span className="text-black font-bold">—</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6">
          <EconCalculator />
        </div>
      </section>

      {/* ---------------- Caisse / registre ---------------- */}
      <section>
        <div className="flex items-baseline gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight">Caisse &amp; registre</h2>
          <div className="rule flex-1" />
        </div>
        <p className="text-sm text-muted mt-2 mb-5">
          Dépenses et revenus réels uniquement — entrées à la main à chaque
          paiement reçu. Aucun chiffre inventé : tout est à 0 $ tant que rien
          n&apos;est encaissé.
        </p>
        <div className="card overflow-x-auto">
          <table className="ops">
            <thead>
              <tr>
                <th>Date</th>
                <th>Libellé</th>
                <th>Débit</th>
                <th>Crédit</th>
                <th>Solde</th>
              </tr>
            </thead>
            <tbody>
              {LEDGER_INITIAL.map((l) => (
                <tr key={l.libelle}>
                  <td className="text-muted whitespace-nowrap">{l.date}</td>
                  <td className="text-black font-semibold">{l.libelle}</td>
                  <td className="text-muted">{l.sortie}</td>
                  <td className="text-muted">{l.entree}</td>
                  <td className="font-bold whitespace-nowrap">{l.solde}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------------- Licensing & sync ---------------- */}
      <section>
        <div className="flex items-baseline gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight">Licensing &amp; sync — 3 canaux</h2>
          <div className="rule flex-1" />
        </div>
        <p className="text-sm text-muted mt-2 mb-5">
          Le verdict de la recherche : l&apos;instrumental sync-first est notre
          opportunité la plus bankable, avant même les streams.
        </p>
        <div className="grid md:grid-cols-3 gap-5">
          {SYNC_PLAN.map((s) => (
            <div key={s.canal} className="card p-6">
              <p className="text-sm font-bold text-black leading-snug">{s.canal}</p>
              <p className="text-xs text-muted mt-3">
                <span className="font-bold text-black">Cibles :</span> {s.cibles}
              </p>
              <p className="text-xs text-muted mt-2">
                <span className="font-bold text-black">Attentes :</span> {s.attentes}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- Ops contenu ---------------- */}
      <section>
        <div className="flex items-baseline gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight">Ops contenu — verdict recherche YouTube</h2>
          <div className="rule flex-1" />
        </div>
        <div className="card overflow-x-auto mt-5">
          <table className="ops">
            <thead>
              <tr>
                <th>Action</th>
                <th>Pourquoi</th>
              </tr>
            </thead>
            <tbody>
              {CONTENT_OPS.map((c) => (
                <tr key={c.action}>
                  <td className="text-black font-semibold max-w-md">{c.action}</td>
                  <td className="text-xs text-muted leading-relaxed">{c.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------------- Risques ---------------- */}
      <section>
        <div className="flex items-baseline gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight">Risques &amp; mitigations</h2>
          <div className="rule flex-1" />
        </div>
        <div className="grid md:grid-cols-2 gap-5 mt-5">
          {RISKS.map((r) => (
            <div key={r.risque} className="card p-6">
              <p className="text-sm font-bold text-black leading-snug">{r.risque}</p>
              <p className="text-xs text-muted mt-3 leading-relaxed">
                <span className="font-bold text-black">Mitigation :</span> {r.mitigation}
              </p>
            </div>
          ))}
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
            <Link
              href="/studio-29b8d2d548ab802b/pipeline"
              className="text-xs font-bold text-black border-b-2 border-black pb-0.5 hover:opacity-60"
            >
              Pipeline commercial →
            </Link>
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
