import React from "react";
import { AlertTriangle, Scale, FileText } from "lucide-react";

export default function PatentView({ abstract, claims, title }) {
  const docNumber = React.useMemo(() => `US-${Math.floor(10000000 + Math.random() * 90000000)}-B2`, []);
  const dateStr = React.useMemo(() => {
    const today = new Date();
    return today.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  }, []);

  return (
    <div className="bg-[#0f172a]/60 border border-white/10 rounded-2xl p-6 md:p-8 font-sans shadow-2xl relative overflow-hidden">
      {/* Decorative vertical line numbers strip */}
      <div className="absolute left-0 top-0 bottom-0 w-8 md:w-10 bg-slate-900/50 border-r border-white/5 flex flex-col justify-around text-[10px] text-slate-600 select-none font-mono py-24 text-center hidden md:flex">
        <span>05</span>
        <span>10</span>
        <span>15</span>
        <span>20</span>
        <span>25</span>
        <span>30</span>
        <span>35</span>
        <span>40</span>
        <span>45</span>
      </div>

      <div className="md:pl-6">
        {/* USPTO style header */}
        <div className="border-b-4 border-slate-700 pb-4 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-purple-400 block">
              Automated Patent Draft Assistance
            </span>
            <h3 className="text-xl font-bold font-heading text-slate-100 uppercase tracking-tight">
              United States Patent
            </h3>
          </div>
          <div className="text-left md:text-right font-mono text-xs text-slate-300">
            <div className="font-bold">{docNumber}</div>
            <div className="text-slate-500">{dateStr}</div>
          </div>
        </div>

        {/* Title metadata */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-xs border-b border-white/5 pb-4 font-mono text-slate-400">
          <div>
            <span className="font-bold text-slate-300">INVENTOR:</span> AI System Agent (AegisMind)
          </div>
          <div>
            <span className="font-bold text-slate-300">TITLE:</span> {title?.toUpperCase() || "UNSPECIFIED METHOD"}
          </div>
          <div>
            <span className="font-bold text-slate-300">CLASS:</span> G06F 17/00; G06N 3/02
          </div>
        </div>

        {/* Abstract */}
        <div className="mb-8">
          <h4 className="text-sm font-extrabold tracking-widest text-slate-200 uppercase mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-purple-400" />
            Abstract of the Invention
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed font-serif pl-1">
            {abstract}
          </p>
        </div>

        {/* Claims */}
        <div className="mb-6">
          <h4 className="text-sm font-extrabold tracking-widest text-slate-200 uppercase mb-4 flex items-center gap-2">
            <Scale className="w-4 h-4 text-purple-400" />
            Core Patent Claims
          </h4>
          <div className="space-y-4 font-serif text-sm text-slate-300 leading-relaxed">
            {claims && claims.map((claim, idx) => {
              const claimClean = claim.replace(/^Claim\s\d+:\s*/gi, "");

              return (
                <div key={idx} className="pl-4 border-l-2 border-purple-500/30">
                  <span className="font-bold text-purple-400 font-sans block mb-1 text-xs uppercase tracking-wider">
                    Claim {idx + 1} (Independent)
                  </span>
                  <p className="italic">
                    {claimClean}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Disclaimer footer */}
        <div className="mt-8 pt-4 border-t border-white/5">
          <p className="text-xs text-slate-500 font-mono italic">
            Disclaimer: AI-generated preliminary patent draft for innovation and documentation purposes.
          </p>
        </div>
      </div>
    </div>
  );
}
