import React from "react";
import { motion } from "motion/react";
import { TweetCard } from "../types";
import { 
  Twitter, 
  Check, 
  Heart, 
  MessageCircle, 
  Repeat2, 
  Bookmark, 
  Share2 
} from "lucide-react";

interface GundemTweetsProps {
  tweets: TweetCard[];
}

export function GundemTweets({ tweets }: GundemTweetsProps) {
  const getInitials = (name: string) => {
    return name ? name.slice(0, 2).toUpperCase() : "FS";
  };

  return (
    <div className="w-full bg-[#080d19] rounded-2xl p-6 border border-white/5 shadow-xl relative overflow-hidden select-text">
      {/* Absolute decorative gradient highlights */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-[#f8c325]/2 rounded-full blur-2xl pointer-events-none"></div>

      {/* Header section with X icon */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-black text-white border border-white/10 rounded-xl">
            <Twitter size={18} className="stroke-none fill-current" />
          </div>
          <div>
            <h2 className="text-base font-black tracking-tight text-white uppercase">
              X (Twitter) GÜNDEMİ
            </h2>
            <p className="text-[10px] text-gray-400 font-medium font-mono uppercase">Sandık Başı Gelişmeleri ve Kulise Sızan Son Dakikalar</p>
          </div>
        </div>
        <span className="px-2.5 py-0.5 bg-white/5 text-gray-300 font-extrabold text-[10px] uppercase rounded-md font-mono border border-white/5 shrink-0">
          {tweets.length} ANALİZ
        </span>
      </div>

      {tweets.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-white/5 rounded-xl bg-black/40">
          <Twitter size={28} className="mx-auto text-gray-600 mb-2 stroke-none fill-current" />
          <p className="text-gray-400 text-xs font-semibold">Yayında tweet kartı bulunmuyor.</p>
          <p className="text-[9px] text-gray-600 mt-1 uppercase tracking-wider font-mono">TAKİPTE KALINIZ</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {tweets.map((tw) => (
            <motion.div 
              key={tw.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="group p-5 bg-black/50 hover:bg-[#0a0f1d] border border-white/5 rounded-xl transition duration-200 flex flex-col gap-3"
            >
              <div>
                {/* Embedded Tweet Header Block */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {/* User Profile Avatar with failover */}
                    <div className="w-10 h-10 rounded-full bg-[#121829] border border-white/10 overflow-hidden flex items-center justify-center font-black text-xs text-[#f8c325] shrink-0">
                      {tw.avatarUrl ? (
                        <img 
                          src={tw.avatarUrl} 
                          alt={tw.displayName} 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            // Fallback to text initials on failure
                            (e.target as HTMLElement).style.display = "none";
                          }}
                        />
                      ) : (
                        <span>{getInitials(tw.displayName || "Fenersel")}</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-bold text-white truncate max-w-[120px] sm:max-w-none">
                          {tw.displayName || "Fenersel"}
                        </span>
                        {/* Gold / Blue verified badge */}
                        <div className="w-3.5 h-3.5 bg-[#f8c325] text-black rounded-full flex items-center justify-center shrink-0">
                          <Check size={8} className="stroke-[3px]" />
                        </div>
                      </div>
                      <span className="text-xs text-gray-500 font-mono">@{tw.username || "FenerselX"}</span>
                    </div>
                  </div>

                  {/* Date indicator */}
                  <span className="text-[10px] text-gray-500 font-mono shrink-0">
                    {tw.date || "7 Haz 2026"}
                  </span>
                </div>

                {/* Tweet Body content */}
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-normal mt-3 whitespace-pre-line select-text">
                  {tw.title}
                </p>

                {/* Simulated X Interaction Metrics */}
                <div className="flex items-center justify-between pt-3 mt-4 border-t border-white/5 text-gray-500 text-[11px] font-mono select-none">
                  <button className="flex items-center gap-1.5 hover:text-blue-400 transition" title="Replies">
                    <MessageCircle size={13} />
                    <span>24</span>
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-emerald-400 transition" title="Retweets">
                    <Repeat2 size={13} />
                    <span>89</span>
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-rose-500 transition" title="Likes">
                    <Heart size={13} />
                    <span>491</span>
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-[#f8c325] transition" title="Bookmark">
                    <Bookmark size={13} />
                    <span>18</span>
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-gray-300 transition" title="Share">
                    <Share2 size={13} />
                  </button>
                </div>

              </div>

              {/* Action trigger button */}
              <a 
                href={tw.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 mt-1 bg-white/2 hover:bg-[#f8c325] text-gray-400 hover:text-black font-extrabold text-[10px] uppercase rounded-lg flex items-center justify-center gap-1.5 transition border border-white/5 hover:border-transparent cursor-pointer"
              >
                <span>X Üzerinde Orijinali Görüntüle</span>
              </a>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
