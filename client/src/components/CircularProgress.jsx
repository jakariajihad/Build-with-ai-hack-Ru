import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CircularProgress({ score, size = 180, strokeWidth = 14 }) {
  const [currentScore, setCurrentScore] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (currentScore / 100) * circumference;

  useEffect(() => {
    let start = 0;
    const duration = 1500; // ms
    const increment = score / (duration / 16); // ~60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= score) {
        setCurrentScore(score);
        clearInterval(timer);
      } else {
        setCurrentScore(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [score]);

  const getGlowColor = () => {
    if (score >= 80) return "rgba(168, 85, 247, 0.4)"; 
    if (score >= 50) return "rgba(59, 130, 246, 0.4)";  
    return "rgba(239, 68, 68, 0.4)";                  
  };

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth={strokeWidth}
        />
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" /> 
            <stop offset="50%" stopColor="#8b5cf6" /> 
            <stop offset="100%" stopColor="#ec4899" /> 
          </linearGradient>
        </defs>
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="url(#scoreGradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            filter: `drop-shadow(0 0 8px ${getGlowColor()})`,
          }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="text-4xl font-extrabold font-heading text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
          {currentScore}%
        </span>
        <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold mt-1">
          Uniqueness
        </span>
      </div>
    </div>
  );
}
