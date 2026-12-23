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
import {
  MARKET_INTEL,
  RATE_CARD,
  LICENSING_CATALOG,
  AUDIOSPARX_DOSSIER,
  PIPELINE_B2B,
  REVENUE_TRUTH,
  OUTREACH_RULES,
  CLAIM_CHECK,
  OUTREACH_TEMPLATES,
} from "@/lib/commercial";
import { LogoutButton } from "@/components/logout-button";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "Studio — pipeline commercial",
  robots: { index: false, follow: false },
};

const policyLabel: Record<string, { label: string; cls: string }> = {
  ouvert: { label: "OUVERT", cls: "bg-black text-white" },
  conditionnel: { label: "CONDITIONNEL", cls: "bg-band border border-line text-muted" },
  invite: { label: "INVITATION", cls: "bg-band border border-line text-muted" },
  ferme: { label: "FERMÉ", cls: "bg-[#fff] text-faint border border-line" },
};

export default function PipelinePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top bar */}
      <div className="border-b border-line bg-white sticky top-0 z-40">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo compact />
            <div className="hidden sm:block border-l border-line pl-3 ml-1">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-muted">
                Pipeline commercial
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/studio-29b8d2d548ab802b/dashboard"
              className="text-xs font-semibold text-muted hover:text-black"
            >
              ← Console
            </Link>
            <LogoutButton />
          </div>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16">
            <p className="eyebrow">Chargement du pipeline…</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-7">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="card p-6 h-32 animate-pulse bg-band" />
              ))}
            </div>
          </div>
        }
      >
        <PipelineContent />
      </Suspense>
    </div>
  );
}

async function PipelineContent() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  const user = await verifySessionToken(token);
  if (!user) {
    redirect(`/${ADMIN_PATH}`);
  }

  const prospects = PIPELINE_B2B.length;
  const estimatedLow = 4600; // somme basse des fourchettes par prospect (cohérente avec REVENUE_TRUTH)
  const estimatedHigh = 13800;

  return (
    <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-10 space-y-14">
        {/* ---------------- Head ---------------- */}
        <section>
          <h1 className="text-3xl font-black tracking-tight">Pipeline commercial</h1>
          <p className="text-sm text-muted mt-2 max-w-2xl leading-relaxed">
            Le système qui transforme TIVELA en opération commerciale. Marché
            vérifié le 23 déc. 2026 (politiques AI des plateformes, fourchettes
            de prix, sources publiques). Aucun contact démarché, aucun dollar
            encaissé — tout est prêt pour l&apos;outreach, rien n&apos;est simulé.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-7">
            {[
              { label: "Prospects qualifiés", value: String(prospects), note: "Tous issus de sources publiques citées" },
              { label: "Pipeline projeté", value: "est. 4,6–13,8 k $", note: "Si chaque prospect convertissait — hypothèse, non contractuel" },
              { label: "Facturé", value: "0 $", note: "Aucun devis accepté à ce jour" },
              { label: "Encaissé", value: "0 $", note: "Le compteur de vérité ne bouge que sur preuve" },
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

        {/* ---------------- Market intel ---------------- */}
        <section>
          <div className="flex items-baseline gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Marché réel — politiques AI vérifiées
            </h2>
            <div className="rule flex-1" />
          </div>
          <p className="text-sm text-muted mt-2 mb-5">
            Qui accepte la musique AI-assistée en déc. 2026 — et qui nous
            bannirait. Décisif : les bibliothèques traditionnelles sont fermées,
            le licensing direct et AudioSparx sont nos vraies portes.
          </p>
          <div className="grid md:grid-cols-2 gap-5">
            {MARKET_INTEL.map((m) => (
              <div key={m.nom} className="card p-6">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-bold text-black leading-snug">{m.nom}</p>
                  <span
                    className={`text-[0.6rem] font-black uppercase tracking-[0.14em] px-2 py-1 whitespace-nowrap ${policyLabel[m.politique].cls}`}
                  >
                    {policyLabel[m.politique].label}
                  </span>
                </div>
                <p className="text-xs text-muted mt-2">{m.canal}</p>
                <p className="text-xs text-muted mt-3 leading-relaxed">{m.detail}</p>
                <p className="text-xs text-black font-semibold mt-3">{m.action}</p>
                <p className="text-[0.68rem] text-faint mt-3">
                  Source : {m.source} · vérifié {m.verifie}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- B2B pipeline ---------------- */}
        <section>
          <div className="flex items-baseline gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Prospects B2B — {PIPELINE_B2B.length} réels, 0 démarchés
            </h2>
            <div className="rule flex-1" />
          </div>
          <p className="text-sm text-muted mt-2 mb-5">
            Compilés de répertoires publics (La Fabrique du Net nov. 2026,
            ScreenGlobalProduction, Kompass, LinkedIn/Morocco Times Gamescom
            2026). Statut unique et honnête : « non contacté ». Les valeurs
            sont des estimations de première licence — jamais des promesses.
          </p>
          <div className="card overflow-x-auto">
            <table className="ops">
              <thead>
                <tr>
                  <th>Prospect</th>
                  <th>Ville</th>
                  <th>Type</th>
                  <th>Pourquoi ils achètent</th>
                  <th>Canal (public)</th>
                  <th>1re licence (est.)</th>
                  <th>Statut</th>
                  <th>Prochaine action</th>
                </tr>
              </thead>
              <tbody>
                {PIPELINE_B2B.map((p) => (
                  <tr key={p.nom}>
                    <td className="text-black font-bold whitespace-nowrap">{p.nom}</td>
                    <td className="text-muted whitespace-nowrap">{p.ville}</td>
                    <td className="text-muted">{p.type}</td>
                    <td className="text-xs text-muted leading-relaxed max-w-[220px]">{p.pourquoi}</td>
                    <td className="text-xs text-muted">{p.canal}</td>
                    <td className="text-xs font-semibold whitespace-nowrap">{p.valeurPremiere}</td>
                    <td>
                      <span className="inline-flex items-center gap-2 text-xs text-muted whitespace-nowrap">
                        <span className="status-dot status-wait" />
                        {p.statut === "non-contacte" ? "non contacté" : "dossier"}
                      </span>
                    </td>
                    <td className="text-xs text-muted leading-relaxed max-w-[200px]">{p.prochaine}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-faint mt-4 leading-relaxed">
            Sources pipeline : {[
              "La Fabrique du Net (tops agences 2026)",
              "el25studio.ma / klemgroup.ma",
              "ScreenGlobalProduction (Rabat/Marrakech)",
              "ma.kompass.com",
              "Morocco Times Daily — délégation Gamescom 2026",
            ].join(" · ")}
          </p>
        </section>

        {/* ---------------- Catalog production queue + AudioSparx ---------------- */}
        <section>
          <div className="flex items-baseline gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Catalogue licensing — 12 briefs verrouillés
            </h2>
            <div className="rule flex-1" />
          </div>
          <p className="text-sm text-muted mt-2 mb-5">
            Chaque track briefé : BPM, tonalité, instrumentation, moods, usages
            cibles, cuts à livrer (15/30/60). Statut « brief » = prêt à
            produire, aucun audio encore enregistré — aucune fausse vitrine.
          </p>
          <div className="card overflow-x-auto">
            <table className="ops">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Titre</th>
                  <th>Artiste / Ligne</th>
                  <th>BPM / Tonalité</th>
                  <th>Moods</th>
                  <th>Usages licensing</th>
                  <th>Cuts</th>
                  <th>Vague</th>
                </tr>
              </thead>
              <tbody>
                {LICENSING_CATALOG.map((t) => (
                  <tr key={t.id}>
                    <td className="text-faint font-mono text-xs">{t.id}</td>
                    <td className="text-black font-bold whitespace-nowrap">“{t.titre}”</td>
                    <td className="text-xs text-muted whitespace-nowrap">
                      <span className="text-black font-semibold">{t.artiste}</span> · {t.ligne}
                    </td>
                    <td className="text-xs text-muted whitespace-nowrap">{t.bpm} · {t.tonalite}</td>
                    <td className="text-xs text-muted">{t.moods.join(" / ")}</td>
                    <td className="text-xs text-muted leading-relaxed max-w-[220px]">{t.usages.join(" · ")}</td>
                    <td className="text-xs text-muted whitespace-nowrap">{t.cuts}</td>
                    <td className="text-xs text-muted whitespace-nowrap">{t.vague}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card p-6 mt-5 border-l-4 border-black">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-muted">
              Dossier prioritaire n°1 — soumission place de marché
            </p>
            <p className="text-lg font-black mt-2">{AUDIOSPARX_DOSSIER.cible}</p>
            <p className="text-sm text-muted mt-2 leading-relaxed">{AUDIOSPARX_DOSSIER.pourquoi}</p>
            <div className="grid sm:grid-cols-2 gap-6 mt-4">
              <div>
                <p className="text-xs font-bold text-black">3 titres à soumettre</p>
                <ul className="mt-2 space-y-1">
                  {AUDIOSPARX_DOSSIER.titres.map((t) => (
                    <li key={t} className="text-sm text-muted">— “{t}” (Static Bloom)</li>
                  ))}
                </ul>
                <p className="text-xs text-faint mt-3">{AUDIOSPARX_DOSSIER.exigences}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-black">Statut</p>
                <p className="text-sm text-black font-bold mt-2">{AUDIOSPARX_DOSSIER.statut}</p>
                <p className="text-xs text-muted mt-3 leading-relaxed">{AUDIOSPARX_DOSSIER.note}</p>
                <p className="text-xs text-faint mt-3 font-mono">{AUDIOSPARX_DOSSIER.url}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Rate card vérifiée ---------------- */}
        <section>
          <div className="flex items-baseline gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Grille tarifaire — calée sur le marché vérifié
            </h2>
            <div className="rule flex-1" />
          </div>
          <div className="card overflow-x-auto mt-5">
            <table className="ops">
              <thead>
                <tr>
                  <th>Usage</th>
                  <th>Terme</th>
                  <th>Tarif TIVELA</th>
                  <th>Fourchette marché (sources)</th>
                </tr>
              </thead>
              <tbody>
                {RATE_CARD.map((r) => (
                  <tr key={r.usage}>
                    <td className="text-black font-semibold">{r.usage}</td>
                    <td className="text-muted">{r.terme}</td>
                    <td className="font-bold whitespace-nowrap">{r.tarif}</td>
                    <td className="text-xs text-muted">{r.fourchetteMarche}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---------------- Revenue truth + claims ---------------- */}
        <section>
          <div className="flex items-baseline gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Vérité revenue &amp; vérification des affirmations
            </h2>
            <div className="rule flex-1" />
          </div>
          <div className="grid lg:grid-cols-2 gap-5 mt-5">
            <div className="card p-6">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-muted">
                Trois états — jamais confondus
              </p>
              <div className="mt-4 space-y-5">
                {REVENUE_TRUTH.map((r) => (
                  <div key={r.etat} className="border-t border-line pt-4 first:border-0 first:pt-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-sm font-bold text-black">{r.etat}</p>
                      <p className="text-sm font-black whitespace-nowrap">{r.valeur}</p>
                    </div>
                    <p className="text-xs text-muted mt-1 leading-relaxed">{r.note}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-6">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-muted">
                Affirmations de recherche — verdicts
              </p>
              <div className="mt-4 space-y-4">
                {CLAIM_CHECK.map((c) => (
                  <div key={c.claim} className="border-t border-line pt-3 first:border-0 first:pt-0">
                    <p className="text-xs text-black font-semibold leading-snug">{c.claim}</p>
                    <p className="text-[0.68rem] font-black mt-1 inline-block uppercase tracking-[0.14em] px-2 py-0.5 bg-band border border-line text-muted">{c.verdict}</p>
                    <p className="text-[0.68rem] text-faint mt-2 leading-relaxed">{c.preuve}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Outreach templates ---------------- */}
        <section>
          <div className="flex items-baseline gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Modèles d&apos;outreach — prêts, jamais envoyés
            </h2>
            <div className="rule flex-1" />
          </div>
          <p className="text-sm text-muted mt-2 mb-5">
            À personnaliser par prospect ([Prénom], [email de contact]) puis à
            envoyer uniquement après autorisation. Chaque modèle est aussi
            disponible en .txt dans TIVELA_catalog/outreach/ (sandbox) pour
            copier-coller direct.
          </p>
          <div className="space-y-4">
            {OUTREACH_TEMPLATES.map((tpl) => (
              <details key={tpl.id} className="card p-6">
                <summary className="cursor-pointer list-none">
                  <span className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-muted">
                    Modèle {tpl.id}
                  </span>
                  <span className="block text-sm font-bold text-black mt-1">
                    {tpl.cible}
                  </span>
                  <span className="block text-xs text-muted mt-1">
                    Objet : {tpl.objet}
                  </span>
                </summary>
                <div className="mt-4 border-t border-line pt-4 bg-band p-4">
                  {tpl.corps.map((line, i) => (
                    <p key={i} className="text-sm text-black leading-relaxed whitespace-pre-wrap mb-2">
                      {line}
                    </p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ---------------- Outreach rules ---------------- */}
        <section>
          <div className="flex items-baseline gap-4">
            <h2 className="text-2xl font-extrabold tracking-tight">
              Règles d&apos;outreach — non négociables
            </h2>
            <div className="rule flex-1" />
          </div>
          <div className="card p-6 mt-5">
            <ul className="space-y-3">
              {OUTREACH_RULES.map((r) => (
                <li key={r} className="text-sm text-muted leading-relaxed flex gap-3">
                  <span className="text-black font-bold">—</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-faint mt-4 leading-relaxed max-w-3xl">
            Valeurs du pipeline sommées à la main : basse {estimatedLow.toLocaleString("fr-FR")} $ /
            haute {estimatedHigh.toLocaleString("fr-FR")} $ — cohérentes avec
            REVENUE_TRUTH. Rien n&apos;est contractuel tant qu&apos;un devis n&apos;est pas
            accepté.
          </p>
        </section>

        <footer className="text-center text-xs text-faint pb-4">
          TIVELA STUDIO · pipeline commercial · URL privée — ne pas partager.
        </footer>
    </div>
  );
}
