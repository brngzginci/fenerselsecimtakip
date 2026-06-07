import React from "react";
import { motion } from "motion/react";
import { Clock, RefreshCw, BarChart2, ShieldAlert } from "lucide-react";

interface LiveStatusProps {
  status: string;
  lastUpdated: string;
}

export function LiveStatus({ status, lastUpdated }: LiveStatusProps) {
  // Style color based on status text
  const getStatusStyle = () => {
    switch (status) {
      case "Sandıklar açılıyor":
        return {
          bg: "bg-amber-500/10 border-amber-500/20 text-amber-400 shadow-md shadow-amber-950/20",
          dots: "bg-amber-400 ring-amber-400/30",
          icon: <BarChart2 size={16} className="text-amber-400" />
        };
      case "Sayım başladı":
        return {
          bg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 shadow-md shadow-emerald-950/20",
          dots: "bg-emerald-400 ring-emerald-400/30",
          icon: <RefreshCw size={16} className="text-emerald-400 animate-spin" />
        };
      case "Kesin olmayan sonuç":
        return {
          bg: "bg-blue-500/10 border-blue-500/20 text-blue-400 shadow-md shadow-blue-950/20",
          dots: "bg-blue-400 ring-blue-400/30",
          icon: <Clock size={16} className="text-blue-400" />
        };
      case "İtiraz süreci":
        return {
          bg: "bg-rose-500/10 border-rose-500/20 text-rose-400 shadow-md shadow-rose-950/20",
          dots: "bg-rose-400 ring-rose-400/30",
          icon: <ShieldAlert size={16} className="text-rose-400" />
        };
      default:
        return {
          bg: "bg-[#f8c325]/10 border-[#f8c325]/20 text-[#f8c325] shadow-md shadow-yellow-950/20",
          dots: "bg-[#f8c325] ring-[#f8c325]/30",
          icon: <RefreshCw size={16} className="text-[#f8c325] animate-spin" />
        };
    }
  };

  const currentStyle = getStatusStyle();

  return (
    <div className="w-full max-w-7xl mx-auto px-4 mt-6">
      <motion.div 
        initial={{ y: 5, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border border-white/5 relative overflow-hidden shadow-2xl"
      >
        {/* Subtle decorative background laser line */}
        <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-[#f8c325] to-blue-600"></div>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-center sm:text-left">
          {/* Glowing Ticker */}
          <div className="flex items-center gap-2 bg-red-650/10 px-3 py-1.5 rounded-xl border border-red-500/30">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
            </span>
            <span className="text-[10px] font-black tracking-widest text-[#f8c325] uppercase font-sans">
              CANLI YAYIN
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono">
              SEÇİM DURUMU:
            </span>
            <div className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-black border ${currentStyle.bg}`}>
              {currentStyle.icon}
              <span className="uppercase tracking-tight">{status}</span>
            </div>
          </div>
        </div>

        {/* Timestamps */}
        <div className="flex items-center gap-2 text-xs font-mono text-gray-300 bg-[#0a0e1a] px-4 py-2 rounded-xl border border-white/5 shadow-inner">
          <Clock size={14} className="text-[#f8c325]" />
          <span className="text-gray-400 uppercase text-[10px] font-bold">Son Güncelleme:</span>
          <span className="text-white font-extrabold text-sm tracking-tight">{lastUpdated || "Yükleniyor..."}</span>
        </div>
      </motion.div>
    </div>
  );
}

