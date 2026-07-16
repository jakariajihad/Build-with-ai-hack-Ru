import React from "react";
import { Check, Info } from "lucide-react";

export default function CompetitorCard({ competitor }) {
  if (!competitor) return null;

  const isDirect = competitor.type?.toLowerCase() === "direct";

  return (
    <div className="glass-panel rounded-2xl p-5 border border-white/5 relative overflow-hidden transition-all duration-300 hover:border-purple-500/30 hover:bg-slate-900/40">
      {/* Visual background indicator corner */}
      <div 
        className={`absolute top-0 right-0 w-24 h-24 -mr-12 -mt-12 rotate-45 opacity-10 bg-gradient-to-r ${
          isDirect ? "from-red-500 to-orange-500" : "from-blue-500 to-indigo-500"
        }`} 
      />

      <div className="flex justify-between items-start mb-3 gap-2">
        <h4 className="text-lg font-bold font-heading text-slate-100 flex items-center gap-2">
          {competitor.name}
        </h4>
        <span
          className={`text-[9px] uppercase tracking-widest font-extrabold px-2 py-0.5 rounded-md ${
            isDirect
              ? "bg-red-500/10 text-red-400 border border-red-500/20"
              : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
          }`}
        >
          {competitor.type}
        </span>
      </div>

      <p className="text-sm text-slate-400 mb-4 leading-relaxed line-clamp-3">
        {competitor.description}
      </p>

      {/* Differentiation details */}
      <div className="bg-slate-950/40 rounded-xl p-3 border border-white/5 mb-4">
        <div className="flex gap-2 items-start">
          <Info className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 block mb-0.5">
              AegisMind Edge
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              {competitor.differentiation}
            </p>
          </div>
        </div>
      </div>

      {/* Unique advantages checklist */}
      {competitor.advantages && competitor.advantages.length > 0 && (
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
            Strategic Advantages
          </span>
          <ul className="space-y-1.5">
            {competitor.advantages.map((adv, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-400">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{adv}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
