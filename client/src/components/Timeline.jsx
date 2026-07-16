import React, { useState } from "react";
import { motion } from "framer-motion";
import { Server, Database, Shield, Zap, Smartphone } from "lucide-react";

const icons = [Smartphone, Zap, Server, Shield, Database];

export default function Timeline({ steps }) {
  const [activeStep, setActiveStep] = useState(0);

  if (!steps || !Array.isArray(steps)) return null;

  return (
    <div className="relative">
      {/* Decorative vertical connection line */}
      <div className="absolute left-[27px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-purple-500 via-indigo-500 to-blue-500 opacity-20 hidden md:block" />

      <div className="space-y-6">
        {steps.map((stepData, index) => {
          const StepIcon = icons[index % icons.length] || Server;
          const isActive = activeStep === index;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              onClick={() => setActiveStep(index)}
              className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 p-5 rounded-2xl border cursor-pointer transition-all duration-300 ${
                isActive
                  ? "bg-purple-950/20 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                  : "bg-slate-900/30 border-white/5 hover:border-white/10 hover:bg-slate-900/40"
              }`}
            >
              {/* Step indicator badge icon */}
              <div className="flex items-center justify-center z-10">
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/20"
                      : "bg-slate-800/80 text-slate-400 border border-white/10"
                  }`}
                >
                  <StepIcon className="w-6 h-6" />
                </div>
              </div>

              {/* Step details */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full">
                    Step {stepData.step || index + 1}
                  </span>
                  <h4 className="text-md font-bold font-heading text-slate-200">
                    {stepData.title}
                  </h4>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {stepData.description}
                </p>
              </div>

              {/* Shadow background step number */}
              <span
                className={`absolute right-6 top-6 text-5xl font-black select-none pointer-events-none opacity-5 transition-all duration-300 font-heading ${
                  isActive ? "opacity-15 text-purple-400" : "text-slate-500"
                }`}
              >
                0{stepData.step || index + 1}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
