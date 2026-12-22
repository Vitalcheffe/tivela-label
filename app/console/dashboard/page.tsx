import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import {
  ADMIN_PATH,
  SESSION_COOKIE,
  verifySessionToken,
} from "@/lib/auth";
import { getConnections } from "@/lib/connections";
import { PIPELINE, FINANCE_COSTS, FINANCE_SCENARIOS, PLAYBOOK } from "@/lib/data";
import { LogoutButton } from "@/components/logout-button";

export const metadata: Metadata = {
  title: "Studio — console privée",
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const user = await verifySessionToken(token);
  if (!user) {
    redirect(`/${ADMIN_PATH}`);
  }
  const connections = await getConnections();

  const stateDot: Record<string, string> = {
    ok: "status-live",
    missing: "status-off",
    manual: "status-wait",
    error: "status-off",
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Top bar */}
      <div className="border-b border-[rgba(201,162,39,0.12)] bg-[#101014]">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/emblem.png" alt="TIVELA" className="w-7 h-7 object-contain" />
            <div>
              <p className="wordmark text-base font-semibold leading-none">
                TIVELA STUDIO
              </p>
              <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[#8f8f98] mt-1">
                Centre d&apos;opérations du label
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-xs text-[#8f8f98]">
              Connecté :{" "}
              <span className="text-[#e3c566]">{user}</span>
            </span>
            <LogoutButton />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10 space-y-14">
        {/* ---------------- KPIs ---------------- */}
        <section>
          <h1 className="font-display text-3xl">Vue d&apos;ensemble</h1>
          <p className="text-sm text-[#8f8f98] mt-2">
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
                <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[#8f8f98]">
                  {kpi.label}
                </p>
                <p className="kpi-value text-4xl text-[#e3c566] mt-3">{kpi.value}</p>
                <p className="text-xs text-[#8f8f98] mt-2">{kpi.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- Pipeline ---------------- */}
        <section>
          <div className="flex items-baseline gap-4">
            <h2 className="font-display text-2xl">Artistes &amp; pipeline de sorties</h2>
            <div className="gold-rule flex-1" />
          </div>
          <p className="text-sm text-[#8f8f98] mt-2 mb-5">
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
                    <td className="text-[#f2eee3] font-medium">{r.artist}</td>
                    <td className="text-[#a9a9b1]">{r.lane}</td>
                    <td className="text-[#a9a9b1]">{r.genre}</td>
                    <td className="text-[#e3c566]">“{r.single}”</td>
                    <td className="text-[#a9a9b1]">{r.cible}</td>
                    <td>
                      <span className="inline-flex items-center gap-2 text-xs text-[#a9a9b1]">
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
            <h2 className="font-display text-2xl">Données &amp; API</h2>
            <div className="gold-rule flex-1" />
          </div>
          <p className="text-sm text-[#8f8f98] mt-2 mb-5">
            Chaque source de données se branche par variable d&apos;environnement
            (voir <code className="text-[#e3c566]">.env.example</code>). L&apos;état
            passe automatiquement à « connectée » dès que la clé est détectée.
          </p>
          <div className="grid md:grid-cols-2 gap-5">
            {connections.map((c) => (
              <div key={c.id} className="card p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-[#f2eee3]">{c.name}</p>
                  <span className="inline-flex items-center gap-2 text-xs text-[#a9a9b1]">
                    <span className={`status-dot ${stateDot[c.state]}`} />
                    {c.stateLabel}
                  </span>
                </div>
                <p className="text-sm text-[#a9a9b1] mt-2">{c.purpose}</p>
                {c.envVars.length > 0 && (
                  <p className="text-xs text-[#8f8f98] mt-3 font-mono">
                    {c.envVars.join(" · ")}
                  </p>
                )}
                <p className="text-xs text-[#8f8f98] mt-3 leading-relaxed">
                  {c.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- Finance ---------------- */}
        <section>
          <div className="flex items-baseline gap-4">
            <h2 className="font-display text-2xl">Modèle financier</h2>
            <div className="gold-rule flex-1" />
          </div>

          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-5 mt-5">
            <div className="card p-6">
              <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[#8f8f98]">
                Coûts fixes an 1
              </p>
              <table className="ops mt-3">
                <tbody>
                  {FINANCE_COSTS.map((c) => (
                    <tr key={c.poste}>
                      <td className="text-sm text-[#a9a9b1]">{c.poste}</td>
                      <td className="text-sm text-[#e3c566] whitespace-nowrap text-right">
                        {c.cout}
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td className="text-sm text-[#f2eee3] font-medium">Total estimé</td>
                    <td className="text-sm text-[#e3c566] font-semibold text-right whitespace-nowrap">
                      ≈ 730 – 1 300 $ / an
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="card p-6">
              <p className="text-[0.65rem] tracking-[0.25em] uppercase text-[#8f8f98]">
                Scénarios de revenus à 12 mois
              </p>
              <div className="mt-4 space-y-6">
                {FINANCE_SCENARIOS.map((s) => (
                  <div key={s.nom}>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-sm text-[#f2eee3] font-medium">
                        {s.nom}
                        <span className="text-xs text-[#8f8f98] font-normal ml-2">
                          {s.hypothese}
                        </span>
                      </p>
                      <p className="text-sm text-[#e3c566] whitespace-nowrap">
                        {s.an}
                      </p>
                    </div>
                    <div className="bar-track h-1.5 mt-2">
                      <div
                        className="bar-fill"
                        style={{ width: `${s.pourcentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-[#8f8f98] mt-2">
                      {s.streams} · {s.revenus}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#8f8f98] mt-6 leading-relaxed">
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
            <h2 className="font-display text-2xl">Playbook de production</h2>
            <div className="gold-rule flex-1" />
          </div>
          <p className="text-sm text-[#8f8f98] mt-2 mb-5">
            La chaîne de production TIVELA — écrite pour rester « AI-assisted »
            et monétisable partout.
          </p>
          <div className="grid md:grid-cols-2 gap-5">
            {PLAYBOOK.map((p) => (
              <div key={p.step} className="card p-6">
                <div className="flex items-baseline gap-3">
                  <p className="font-display text-[#c9a227]">{p.step}</p>
                  <p className="text-sm text-[#f2eee3] font-medium">{p.title}</p>
                </div>
                <p className="text-xs text-[#a9a9b1] leading-relaxed mt-3">
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <footer className="text-center text-xs text-[#8f8f98] pb-4">
          TIVELA STUDIO · console privée · cette URL n&apos;est référencée nulle
          part — ne la partagez pas.
        </footer>
      </div>
    </div>
  );
}
