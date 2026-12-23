"use client";

import { useMemo, useState } from "react";

const BLEND = 4.3; // $ / 1000 streams — mix mondial vérifié

function fmtUSD(n: number) {
  return n.toLocaleString("fr-FR", { style: "currency", currency: "USD", maximumFractionDigits: n < 100 ? 2 : 0 });
}

/** Calculateur streams → revenus — base : économie vérifiée déc. 2026 */
export function EconCalculator() {
  const [streams, setStreams] = useState(25000);
  const [ytViews, setYtViews] = useState(40000);
  const [rpm, setRpm] = useState(0.8);
  const [syncCues, setSyncCues] = useState(2);
  const [cueFee, setCueFee] = useState(300);

  const result = useMemo(() => {
    const dsp = (streams / 1000) * BLEND;
    const yt = (ytViews / 1000) * rpm;
    const sync = syncCues * cueFee;
    const monthly = dsp + yt + sync / 12; // sync annualisé
    const annual = monthly * 12;
    const coverage = annual > 0 ? Math.min(1, annual / 186) : 0;
    return { dsp, yt, monthly, annual, coverage };
  }, [streams, ytViews, rpm, syncCues, cueFee]);

  const inputCls =
    "w-full bg-white border border-line px-3 py-2 text-sm font-bold text-black focus:border-black outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none";

  return (
    <div className="card p-6">
      <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-muted">
        Calculateur d&apos;économie — hypothèses vérifiées (Manatt/Billboard nov. 2026, étude AIR)
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mt-5">
        <label className="block">
          <span className="text-xs text-muted">Streams DSP / mois (mix mondial)</span>
          <input type="number" min={0} step={1000} value={streams} onChange={(e) => setStreams(+e.target.value || 0)} className={inputCls} />
        </label>
        <label className="block">
          <span className="text-xs text-muted">Vues YouTube / mois</span>
          <input type="number" min={0} step={1000} value={ytViews} onChange={(e) => setYtViews(+e.target.value || 0)} className={inputCls} />
        </label>
        <label className="block">
          <span className="text-xs text-muted">RPM YouTube ($ / 1000 vues)</span>
          <input type="number" min={0} step={0.1} value={rpm} onChange={(e) => setRpm(+e.target.value || 0)} className={inputCls} />
        </label>
        <label className="block">
          <span className="text-xs text-muted">Placements sync / an</span>
          <input type="number" min={0} step={1} value={syncCues} onChange={(e) => setSyncCues(+e.target.value || 0)} className={inputCls} />
        </label>
        <label className="block sm:col-span-2">
          <span className="text-xs text-muted">Fee moyen par placement sync ($)</span>
          <input type="number" min={0} step={50} value={cueFee} onChange={(e) => setCueFee(+e.target.value || 0)} className={inputCls} />
        </label>
      </div>

      <div className="mt-6 border-t border-line pt-5 grid sm:grid-cols-3 gap-4">
        <div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-muted">Streaming</p>
          <p className="text-2xl font-black mt-1">{fmtUSD(result.dsp)}<span className="text-xs text-muted font-bold">/mois</span></p>
        </div>
        <div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-muted">YouTube</p>
          <p className="text-2xl font-black mt-1">{fmtUSD(result.yt)}<span className="text-xs text-muted font-bold">/mois</span></p>
        </div>
        <div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-muted">Total estimé</p>
          <p className="text-2xl font-black mt-1">{fmtUSD(result.monthly)}<span className="text-xs text-muted font-bold">/mois</span></p>
        </div>
      </div>

      <div className="mt-5 border-t border-line pt-5 flex flex-wrap items-baseline gap-x-8 gap-y-3">
        <div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-muted">Sur 12 mois</p>
          <p className="text-3xl font-black mt-1">{fmtUSD(result.annual)}</p>
        </div>
        <div className="flex-1 min-w-[220px]">
          <div className="flex justify-between text-xs text-muted mb-2">
            <span>Couverture des coûts fixes lean (186 $/an)</span>
            <span className="font-bold text-black">{Math.round(result.coverage * 100)} %</span>
          </div>
          <div className="bar-track h-2">
            <div className="bar-fill" style={{ width: `${Math.max(2, result.coverage * 100)}%` }} />
          </div>
        </div>
      </div>

      <p className="text-xs text-faint mt-4 leading-relaxed">
        Seuils : rentabilité lean = 43 300 streams/an · full-stack (988 $/an) = 230 000 streams/an.
        Chaque scénario est une hypothèse, pas une promesse — aucun revenu n&apos;est garanti avant les premiers rapports réels.
      </p>
    </div>
  );
}
