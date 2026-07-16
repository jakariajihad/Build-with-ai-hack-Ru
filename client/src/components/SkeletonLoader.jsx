import React, { useState, useEffect } from "react";
import { Shield, Sparkles } from "lucide-react";

const messages = [
  "Initializing AegisMind deep analysis protocols...",
  "Scanning patent databases & startup concept indexes...",
  "Running uniqueness and market novelty algorithms...",
  "Evaluating potential competitor landscape overlaps...",
  "Synthesizing direct and indirect competitor profiles...",
  "Structuring legally compliant patent claims...",
  "Validating claims against international standards...",
  "Selecting recommended frontend, backend, & AI tech stack...",
  "Designing five-step secure system architecture flow...",
  "Compiling final innovation assessment report..."
];

export default function SkeletonLoader() {
  const [currentMessage, setCurrentMessage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 flex flex-col items-center">
      {/* Floating loading orb shield */}
      <div className="relative flex items-center justify-center w-28 h-28 mb-8">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600 to-blue-500 opacity-25 blur-xl animate-pulse" />
        <div className="absolute inset-0 rounded-2xl border-2 border-t-purple-500 border-r-blue-500 border-b-transparent border-l-transparent animate-spin" />
        <div className="w-16 h-16 rounded-xl bg-slate-900 border border-white/15 flex items-center justify-center text-purple-400">
          <Shield className="w-8 h-8 animate-pulse-slow" />
        </div>
      </div>

      {/* Dynamic status ticker */}
      <div className="text-center h-12 flex items-center justify-center mb-12">
        <p className="text-sm md:text-md text-slate-300 font-medium tracking-wide flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400 animate-spin" />
          {messages[currentMessage]}
        </p>
      </div>

      {/* Glassmorphic shimmering blocks */}
      <div className="w-full space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 glass-panel rounded-2xl p-6 border border-white/5 h-48 flex items-center justify-center">
            <div className="w-32 h-32 rounded-full border-4 border-slate-800 border-t-purple-500/30 animate-spin" />
          </div>
          <div className="md:col-span-2 glass-panel rounded-2xl p-6 border border-white/5 h-48 space-y-4">
            <div className="h-6 w-1/3 bg-slate-800 rounded animate-pulse" />
            <div className="h-4 w-full bg-slate-800/60 rounded animate-pulse" />
            <div className="h-4 w-5/6 bg-slate-800/60 rounded animate-pulse" />
            <div className="h-4 w-4/5 bg-slate-800/60 rounded animate-pulse" />
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4">
          <div className="h-6 w-1/4 bg-slate-800 rounded animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-900/40 border border-white/5 rounded-xl p-4 h-36 space-y-3">
                <div className="h-4 w-1/2 bg-slate-800 rounded animate-pulse" />
                <div className="h-3 w-full bg-slate-800/60 rounded animate-pulse" />
                <div className="h-3 w-5/6 bg-slate-800/60 rounded animate-pulse" />
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4 h-56">
          <div className="h-6 w-1/5 bg-slate-800 rounded animate-pulse" />
          <div className="h-4 w-full bg-slate-800/60 rounded animate-pulse" />
          <div className="h-4 w-11/12 bg-slate-800/60 rounded animate-pulse" />
          <div className="h-4 w-4/5 bg-slate-800/60 rounded animate-pulse" />
          <div className="h-4 w-full bg-slate-800/60 rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
}
