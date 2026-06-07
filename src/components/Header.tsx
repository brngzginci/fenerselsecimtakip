import React from "react";
import { motion } from "motion/react";
import { Radio, Clock } from "lucide-react";

interface HeaderProps {
  logoUrl: string;
  lastUpdated: string;
}

export function Header({ logoUrl, lastUpdated }: HeaderProps) {
  return (
    <header className="w-full py-4 px-4 sm:px-6 bg-[#080d19] border-b border-white/5 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 relative">
        
        {/* Brand details */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-[#f8c325] bg-[#0c1020] flex-shrink-0 flex items-center justify-center">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt="Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1540747737956-378724044432?auto=format&fit=crop&q=80&w=150&h=150";
                }}
              />
            ) : (
              <span className="text-sm font-black text-[#f8c325]">F</span>
            )}
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-black text-white tracking-tight flex items-center gap-1.5 uppercase">
              <span>Fener<span className="text-[#f8c325]">sel</span></span>
              <span className="text-gray-400 font-semibold text-xs lowercase">Seçim Takip</span>
            </h1>
          </div>
        </div>

        {/* Right Status Block */}
        <div className="flex items-center gap-3 font-mono">
          
          {/* CANLI Badge */}
          <span className="px-2.5 py-1 bg-red-650/10 text-red-500 font-extrabold text-[10px] uppercase rounded-md border border-red-500/20 flex items-center gap-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-600"></span>
            </span>
            <span>CANLI</span>
          </span>

          {/* Timestamp clock */}
          <div className="flex items-center gap-1.5 py-1 px-2.5 bg-black/40 rounded-md border border-white/5 text-[10px] font-bold text-gray-400 transition hover:text-white">
            <Clock size={11} className="text-[#f8c325]" />
            <span className="text-gray-500 uppercase font-sans text-[9px] mr-0.5">Güncelleme:</span>
            <span className="text-white font-extrabold">{lastUpdated || "Yükleniyor..."}</span>
          </div>

        </div>

      </div>
    </header>
  );
}
