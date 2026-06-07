import React from "react";
import { motion } from "motion/react";
import { Announcement } from "../types";
import { 
  BellRing, 
  MessageSquare, 
  Clock, 
  User 
} from "lucide-react";

interface AnnouncementsProps {
  announcements: Announcement[];
}

export function Announcements({ announcements }: AnnouncementsProps) {
  return (
    <div className="w-full bg-[#080d19] rounded-2xl p-6 md:p-8 border border-white/5 shadow-xl relative overflow-hidden select-text">
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/2 rounded-full blur-2xl pointer-events-none"></div>
      
      {/* Header section with icon badge */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-blue-500/10 text-blue-400 rounded-xl">
            <MessageSquare size={18} className="stroke-[2.5px]" />
          </div>
          <div>
            <h2 className="text-base font-black tracking-tight text-white uppercase">
              ANLIK DEMEÇLER VE HABER AKIŞI
            </h2>
            <p className="text-[10px] text-gray-400 font-medium font-mono uppercase">Seçim Salonundan Islak imzalı veriler, Canlı açıklamalar</p>
          </div>
        </div>
        <span className="px-2.5 py-0.5 bg-blue-500/15 text-blue-400 font-extrabold text-[10px] uppercase tracking-wider rounded-md border border-blue-500/10 shrink-0">
          ● {announcements.length} CANLI BİLGİ
        </span>
      </div>

      {announcements.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-white/5 rounded-xl bg-black/40">
          <BellRing size={28} className="mx-auto text-gray-650 mb-2 animate-bounce" />
          <p className="text-gray-400 text-xs font-semibold">Henüz anlık duyuru girişi yapılmadı.</p>
          <p className="text-[9px] text-gray-600 mt-1 font-mono uppercase tracking-widest text-center">SON DEMEÇLER İŞLENECEKTİR</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {announcements.map((ann, idx) => (
            <motion.div 
              key={ann.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`p-5 rounded-xl border transition duration-200 relative ${
                idx === 0 
                  ? "bg-[#111728]/85 border-[#f8c325]/30 shadow-lg shadow-yellow-500/5" 
                  : "bg-black/40 border-white/5 hover:border-white/10"
              }`}
            >
              {/* Son Gelişme Floating Tag for the fresh announcement */}
              {idx === 0 && (
                <div className="absolute top-0 right-5 -translate-y-1/2 px-2.5 py-0.5 bg-[#f8c325] text-black font-black text-[8px] uppercase tracking-widest rounded-md shadow-md">
                  SON HABER
                </div>
              )}

              {/* News layout rows */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg shrink-0 ${idx === 0 ? "bg-[#f8c325]/10 text-[#f8c325]" : "bg-white/5 text-gray-400"}`}>
                      <User size={13} className="stroke-[2px]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-white tracking-tight">
                        {ann.person}
                      </h4>
                      {ann.title && (
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono">
                          {ann.title}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Absolute Time badge */}
                  <div className="text-[10.5px] font-mono font-bold text-gray-500 bg-black px-2.5 py-1 rounded-md border border-white/5 shrink-0 flex items-center gap-1.5">
                    <Clock size={11} className="text-gray-550" />
                    <span>{ann.time}</span>
                  </div>
                </div>

                {/* Speech content quote displayed beautifully */}
                <p className="text-xs sm:text-sm text-gray-100 font-semibold leading-relaxed border-l-2 border-[#f8c325]/30 pl-3 py-0.5 italic mt-1 whitespace-pre-line select-text">
                  "{ann.content}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
