import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Shield, 
  Sparkles, 
  Download, 
  Copy, 
  RotateCcw, 
  Lock, 
  Database, 
  Cpu, 
  Layers, 
  Activity, 
  CheckCircle, 
  TrendingUp, 
  AlertCircle, 
  X, 
  FileText, 
  Check, 
  ExternalLink,
  ChevronRight
} from "lucide-react";
import Background from "./components/Background";
import CircularProgress from "./components/CircularProgress";
import Timeline from "./components/Timeline";
import CompetitorCard from "./components/CompetitorCard";
import PatentView from "./components/PatentView";
import SkeletonLoader from "./components/SkeletonLoader";
import confetti from "canvas-confetti";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function App() {
  const [page, setPage] = useState("landing"); // landing, loading, results
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState(null);
  const [toasts, setToasts] = useState([]);
  
  const formRef = useRef(null);
  const reportRef = useRef(null);

  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const handleScrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Please fill out both the title and description fields.");
      return;
    }
    setError(null);
    setPage("loading");

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to analyze the startup idea. Check backend console.");
      }

      setAnalysisResult(data);
      setPage("results");
      
      // Fire confetti for celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      addToast("Analysis complete! AegisMind Audit ready.");
    } catch (err) {
      console.error(err);
      setError(err.message);
      setPage("landing");
      setTimeout(() => handleScrollToForm(), 100);
    }
  };

  const handleReset = () => {
    setTitle("");
    setDescription("");
    setAnalysisResult(null);
    setError(null);
    setPage("landing");
  };

  const handleCopyReport = () => {
    if (!analysisResult) return;

    const formattedReport = `==================================================
AEGISMIND INNOVATION & IP AUDIT REPORT
==================================================
PROJECT TITLE: ${title}
DATE GENERATED: ${new Date().toLocaleDateString()}

1. EXECUTIVE SUMMARY & VERDICT
--------------------------------------------------
Summary: ${analysisResult.ideaSummary}
Verdict: ${analysisResult.innovationVerdict}

2. AI UNIQUENESS RATING
--------------------------------------------------
Estimated Uniqueness Score: ${analysisResult.uniquenessScore}%
Uniqueness Reasoning: ${analysisResult.uniquenessReasoning}
Novelty Analysis: ${analysisResult.noveltyAnalysis}
Differentiation: ${analysisResult.differentiationSummary}
Innovation Highlights:
${analysisResult.innovationHighlights?.map((h) => ` - ${h}`).join("\n") || "None"}

3. MARKET OPPORTUNITY & SWAT
--------------------------------------------------
Validation: ${analysisResult.marketValidation}
Strengths:
${analysisResult.strengths?.map((s) => ` - ${s}`).join("\n") || "None"}
Weaknesses:
${analysisResult.weaknesses?.map((w) => ` - ${w}`).join("\n") || "None"}

4. COMPETITOR COMPARISONS
--------------------------------------------------
${analysisResult.competitors?.map((c, i) => `
Competitor #${i+1}: ${c.name} (${c.type})
Description: ${c.description}
Differentiation: ${c.differentiation}
Advantages: ${c.advantages?.join(", ")}
`).join("\n") || "None"}

5. PATENT SPECIFICATION ASSISTANCE
--------------------------------------------------
Abstract: ${analysisResult.patentAbstract}

Claims:
${analysisResult.patentClaims?.map((claim, idx) => `Claim ${idx + 1}: ${claim}`).join("\n") || "None"}

Disclaimer: AI-generated preliminary patent draft for innovation and documentation purposes.

6. RECOMMENDED MVP TECH STACK
--------------------------------------------------
Frontend: ${analysisResult.techStack?.frontend?.join(", ")}
Backend: ${analysisResult.techStack?.backend?.join(", ")}
Database: ${analysisResult.techStack?.database?.join(", ")}
Cloud: ${analysisResult.techStack?.cloud?.join(", ")}
Authentication: ${analysisResult.techStack?.authentication?.join(", ")}
AI Integration: ${analysisResult.techStack?.aiIntegration?.join(", ")}
API Design: ${analysisResult.techStack?.apiDesign?.join(", ")}
Security: ${analysisResult.techStack?.security?.join(", ")}

7. MVP DATA SYSTEM ARCHITECTURE
--------------------------------------------------
${analysisResult.mvpArchitecture?.map((step) => `Step ${step.step}: ${step.title} - ${step.description}`).join("\n") || "None"}
`;

    navigator.clipboard.writeText(formattedReport);
    addToast("Entire report copied to clipboard!");
  };

  const handleDownloadPDF = async () => {
    if (!reportRef.current) return;
    addToast("Generating PDF report, please wait...", "info");

    try {
      const element = reportRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#020617",
      });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 190; // margins
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 10; // margin top

      pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`AegisMind_Report_${title.replace(/\s+/g, "_")}.pdf`);
      addToast("PDF saved successfully!");
    } catch (err) {
      console.error(err);
      addToast("Failed to compile PDF. Try copying text report instead.", "error");
    }
  };

  return (
    <div className="relative min-h-screen">
      <Background />

      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={handleReset}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="font-heading font-extrabold text-lg text-white tracking-wide">Aegis</span>
              <span className="font-heading font-light text-lg text-purple-400">Mind</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[10px] tracking-widest font-black uppercase bg-purple-500/10 border border-purple-500/20 text-purple-400 px-2.5 py-1 rounded-md">
              Beta v1.0
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Areas */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <AnimatePresence mode="wait">
          {page === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-20"
            >
              {/* Hero Banner */}
              <section className="text-center max-w-3xl mx-auto pt-10 space-y-6">
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3.5 py-1.5 text-xs text-purple-300 backdrop-blur-md"
                >
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span>AI-Powered Intellectual Property & Strategy Architect</span>
                </motion.div>

                <h1 className="text-4xl sm:text-6xl font-heading font-black tracking-tight text-white leading-tight">
                  Protect Your Startup Idea <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                    Before You Build It.
                  </span>
                </h1>

                <p className="text-md sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                  Analyze uniqueness, model market competitors, construct draft patent specifications, and architect system designs using cognitive AI capabilities in seconds.
                </p>

                <div>
                  <button
                    onClick={handleScrollToForm}
                    className="group inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-500 hover:to-blue-400 text-white font-semibold px-8 py-4 rounded-full shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 transform hover:-translate-y-0.5"
                  >
                    <span>Analyze Now</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </section>

              {/* Input Form Section */}
              <section ref={formRef} className="max-w-2xl mx-auto scroll-mt-24">
                <div className="glass-panel rounded-3xl border border-white/5 p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-48 h-48 -mr-16 -mt-16 bg-purple-500/5 rounded-full blur-2xl" />

                  <h3 className="text-xl font-bold font-heading text-white mb-6 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-purple-400" />
                    Secure Idea Submission
                  </h3>

                  {error && (
                    <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-300 text-sm p-4 rounded-xl flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">Execution Error:</span> {error}
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Idea Title
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Smart Garden IoT automated watering systems"
                        className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-500/50 transition-all duration-200"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Detailed Description
                      </label>
                      <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Explain how it works, the core problem it solves, the user flow, and the target market. Be as descriptive as possible to maximize patent claim depth."
                        rows={6}
                        className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-500/50 transition-all duration-200 resize-none leading-relaxed"
                        required
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full bg-white hover:bg-slate-200 text-slate-950 font-bold py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 group shadow-xl"
                      >
                        <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
                        <span>Run AegisMind Analysis</span>
                      </button>
                    </div>
                  </form>
                </div>
              </section>
            </motion.div>
          )}

          {page === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <SkeletonLoader />
            </motion.div>
          )}

          {page === "results" && analysisResult && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-8 max-w-5xl mx-auto"
            >
              {/* Sticky action bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 glass-panel rounded-2xl sticky top-20 z-30 border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-extrabold tracking-widest text-slate-400">Report Completed</h4>
                    <p className="text-sm font-bold text-white max-w-[200px] sm:max-w-xs truncate">{title}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyReport}
                    className="p-2.5 sm:px-4 sm:py-2.5 rounded-xl border border-white/5 bg-slate-900/40 hover:bg-slate-900/80 text-xs font-bold text-slate-200 flex items-center gap-2 transition-all"
                    title="Copy Report"
                  >
                    <Copy className="w-4 h-4 text-purple-400" />
                    <span className="hidden sm:inline">Copy Report</span>
                  </button>

                  <button
                    onClick={handleDownloadPDF}
                    className="p-2.5 sm:px-4 sm:py-2.5 rounded-xl border border-white/5 bg-slate-900/40 hover:bg-slate-900/80 text-xs font-bold text-slate-200 flex items-center gap-2 transition-all"
                    title="Download PDF"
                  >
                    <Download className="w-4 h-4 text-purple-400" />
                    <span className="hidden sm:inline">Download PDF</span>
                  </button>

                  <button
                    onClick={handleReset}
                    className="p-2.5 sm:px-4 sm:py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-xs font-bold text-white flex items-center gap-2 transition-all"
                    title="Analyze Another"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span className="hidden sm:inline">Reset</span>
                  </button>
                </div>
              </div>

              {/* Main Report Container captured by html2canvas */}
              <div ref={reportRef} className="space-y-8 p-1 sm:p-4 rounded-3xl">
                
                {/* Visual Header for PDF */}
                <div className="hidden pdf-only flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Shield className="w-6 h-6 text-purple-500" />
                    <span className="font-heading font-extrabold text-white text-lg">AegisMind</span>
                  </div>
                  <span className="text-xs text-slate-400">Security Audit Report</span>
                </div>

                {/* Grid Section: Score Dial & Validation summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Uniqueness Score Card */}
                  <div className="md:col-span-1 glass-panel rounded-3xl p-6 border border-white/5 flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl" />
                    <CircularProgress score={analysisResult.uniquenessScore} />
                    <div className="text-center mt-6 space-y-1">
                      <span className="text-xs font-bold uppercase tracking-widest text-purple-400">Verdict Indicator</span>
                      <h4 className="text-sm font-extrabold font-heading text-slate-200">
                        {analysisResult.uniquenessScore >= 80 ? "Highly Innovative" : analysisResult.uniquenessScore >= 50 ? "Moderately Unique" : "Saturated Market"}
                      </h4>
                    </div>
                  </div>

                  {/* Summary & Novelty Description Card */}
                  <div className="md:col-span-2 glass-panel rounded-3xl p-6 border border-white/5 space-y-4">
                    <div>
                      <span className="text-[10px] uppercase font-extrabold tracking-widest text-purple-400 block mb-1">⭐ Uniqueness Analysis</span>
                      <h3 className="text-lg font-bold font-heading text-white">{title}</h3>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {analysisResult.uniquenessReasoning}
                    </p>
                    
                    <div className="border-t border-white/5 pt-4">
                      <span className="text-[10px] uppercase font-extrabold tracking-widest text-slate-400 block mb-2">Innovation Highlights</span>
                      <div className="flex flex-wrap gap-2">
                        {analysisResult.innovationHighlights?.map((highlight, idx) => (
                          <span key={idx} className="text-xs bg-purple-500/10 border border-purple-500/20 text-purple-300 px-3 py-1 rounded-full">
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 2: Validation & SWOT */}
                <div className="glass-panel rounded-3xl p-6 md:p-8 border border-white/5">
                  <div className="border-b border-white/5 pb-4 mb-6">
                    <span className="text-[10px] uppercase font-extrabold tracking-widest text-purple-400 block mb-1">📊 Market Feasibility</span>
                    <h3 className="text-lg font-bold font-heading text-white">Validation Assessment</h3>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-bold text-slate-200 mb-2">Market Opportunity</h4>
                      <p className="text-sm text-slate-300 leading-relaxed">{analysisResult.marketValidation}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      <div className="bg-emerald-500/5 border border-emerald-500/15 p-5 rounded-2xl">
                        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-2">Strengths</span>
                        <ul className="space-y-2">
                          {analysisResult.strengths?.map((str, idx) => (
                            <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{str}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-red-500/5 border border-red-500/15 p-5 rounded-2xl">
                        <span className="text-xs font-bold text-red-400 uppercase tracking-wider block mb-2">Weaknesses / Threat Vulnerabilities</span>
                        <ul className="space-y-2">
                          {analysisResult.weaknesses?.map((weak, idx) => (
                            <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                              <span>{weak}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 3: Competitors */}
                <div>
                  <div className="mb-4">
                    <span className="text-[10px] uppercase font-extrabold tracking-widest text-purple-400 block mb-1">🏆 Competitive Landscape</span>
                    <h3 className="text-lg font-bold font-heading text-white">Competitor Identification</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {analysisResult.competitors?.map((competitor, idx) => (
                      <CompetitorCard key={idx} competitor={competitor} />
                    ))}
                  </div>
                </div>

                {/* Section 4: Patent Specification Document */}
                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-[10px] uppercase font-extrabold tracking-widest text-purple-400 block mb-1">📜 Legal Draft Drafting</span>
                      <h3 className="text-lg font-bold font-heading text-white">Automated Patent Specification</h3>
                    </div>
                  </div>
                  <PatentView 
                    abstract={analysisResult.patentAbstract} 
                    claims={analysisResult.patentClaims} 
                    title={title} 
                  />
                </div>

                {/* Section 5: MVP Tech Stack recommendation */}
                <div className="glass-panel rounded-3xl p-6 md:p-8 border border-white/5">
                  <div className="border-b border-white/5 pb-4 mb-6">
                    <span className="text-[10px] uppercase font-extrabold tracking-widest text-purple-400 block mb-1">💻 Architectural Selection</span>
                    <h3 className="text-lg font-bold font-heading text-white">Recommended Tech Stack</h3>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <Layers className="w-4 h-4 text-purple-400" />
                        <span>Frontend</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {analysisResult.techStack?.frontend?.map((t, i) => (
                          <span key={i} className="text-xs bg-slate-950 text-slate-300 border border-white/5 px-2.5 py-1 rounded-md">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <Cpu className="w-4 h-4 text-purple-400" />
                        <span>Backend</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {analysisResult.techStack?.backend?.map((t, i) => (
                          <span key={i} className="text-xs bg-slate-950 text-slate-300 border border-white/5 px-2.5 py-1 rounded-md">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <Database className="w-4 h-4 text-purple-400" />
                        <span>Database</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {analysisResult.techStack?.database?.map((t, i) => (
                          <span key={i} className="text-xs bg-slate-950 text-slate-300 border border-white/5 px-2.5 py-1 rounded-md">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <Activity className="w-4 h-4 text-purple-400" />
                        <span>Cloud / Hosting</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {analysisResult.techStack?.cloud?.map((t, i) => (
                          <span key={i} className="text-xs bg-slate-950 text-slate-300 border border-white/5 px-2.5 py-1 rounded-md">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <Lock className="w-4 h-4 text-purple-400" />
                        <span>Authentication</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {analysisResult.techStack?.authentication?.map((t, i) => (
                          <span key={i} className="text-xs bg-slate-950 text-slate-300 border border-white/5 px-2.5 py-1 rounded-md">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <Cpu className="w-4 h-4 text-purple-400" />
                        <span>AI Engine</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {analysisResult.techStack?.aiIntegration?.map((t, i) => (
                          <span key={i} className="text-xs bg-slate-950 text-slate-300 border border-white/5 px-2.5 py-1 rounded-md">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <Layers className="w-4 h-4 text-purple-400" />
                        <span>API Standard</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {analysisResult.techStack?.apiDesign?.map((t, i) => (
                          <span key={i} className="text-xs bg-slate-950 text-slate-300 border border-white/5 px-2.5 py-1 rounded-md">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <Shield className="w-4 h-4 text-purple-400" />
                        <span>Security Audit</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {analysisResult.techStack?.security?.map((t, i) => (
                          <span key={i} className="text-xs bg-slate-950 text-slate-300 border border-white/5 px-2.5 py-1 rounded-md">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 6: Architecture Data-Flow */}
                <div className="glass-panel rounded-3xl p-6 md:p-8 border border-white/5">
                  <div className="border-b border-white/5 pb-4 mb-6">
                    <span className="text-[10px] uppercase font-extrabold tracking-widest text-purple-400 block mb-1">🏗 System Orchestration</span>
                    <h3 className="text-lg font-bold font-heading text-white">5-Step MVP Architecture Flow</h3>
                  </div>

                  <Timeline steps={analysisResult.mvpArchitecture} />
                </div>

                {/* Section 7: Final Verdict */}
                <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border border-purple-500/20 rounded-3xl p-6 md:p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-36 h-36 bg-purple-500/10 rounded-full blur-2xl animate-pulse" />
                  <span className="text-[10px] uppercase font-extrabold tracking-widest text-purple-400 block mb-1">🚀 Audit Summary Verdict</span>
                  <h4 className="text-xl font-bold font-heading text-white mb-2">Innovation Verdict</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {analysisResult.innovationVerdict}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating dynamic notification toasts */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`p-4 rounded-xl border flex items-center justify-between gap-3 shadow-xl backdrop-blur-md ${
                toast.type === "error"
                  ? "bg-red-950/80 border-red-500/30 text-red-200"
                  : toast.type === "info"
                  ? "bg-blue-950/80 border-blue-500/30 text-blue-200"
                  : "bg-slate-900/90 border-purple-500/30 text-slate-100"
              }`}
            >
              <span className="text-xs font-semibold">{toast.message}</span>
              <button
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Footer info */}
      <footer className="py-12 border-t border-white/5 text-center text-xs text-slate-500">
        <p>© 2026 AegisMind AI Inc. All rights reserved. Intellectual Property auditing utilizes cognitive models.</p>
      </footer>
    </div>
  );
}
