import React from "react";
import { motion } from "framer-motion";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#020617] radial-grid">
      {/* Radial overlay to dim the backgrounds */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#020617_90%)]" />

      {/* Floating ambient orbs (Framer Motion) */}
      <motion.div
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 left-1/4 h-[35rem] w-[35rem] rounded-full bg-purple-600/10 glow-orb"
      />

      <motion.div
        animate={{
          x: [0, -60, 90, 0],
          y: [0, 80, -70, 0],
          scale: [1.2, 0.9, 1.1, 1.2],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-1/4 right-1/4 h-[40rem] w-[40rem] rounded-full bg-blue-600/10 glow-orb"
      />

      <motion.div
        animate={{
          x: [0, 50, -60, 0],
          y: [0, 70, 100, 0],
          scale: [0.9, 1.1, 0.85, 0.9],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-2/3 h-[25rem] w-[25rem] rounded-full bg-indigo-500/5 glow-orb"
      />

      {/* Background Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 0)`,
          backgroundSize: "24px 24px"
        }}
      />
    </div>
  );
}
