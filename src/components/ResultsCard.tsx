import React, { useState } from "react";
import html2canvas from "html2canvas";
import { ElectionData } from "../types";
import { 
  Share2, 
  Zap, 
  Inbox, 
  Users, 
  TrendingUp,
  Percent,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

interface ResultsCardProps {
  data: ElectionData;
}

export function ResultsCard({ data }: ResultsCardProps) {
  const {
    logoUrl,
    azizYildirimPhoto,
    hakanSafiPhoto,
    azizYildirimVotes,
    hakanSafiVotes,
    openedBallots,
    totalBallots,
    voterCount,
    countingStatus,
    sourceNote
  } = data;

  const [isCapturing, setIsCapturing] = useState(false);
  const [logoErr, setLogoErr] = useState(false);
  const [azizErr, setAzizErr] = useState(false);
  const [hakanErr, setHakanErr] = useState(false);

  // Core Math Calculations
  const totalVotes = azizYildirimVotes + hakanSafiVotes;
  const azizPercent = totalVotes > 0 ? (azizYildirimVotes / totalVotes) * 100 : 0;
  const hakanPercent = totalVotes > 0 ? (hakanSafiVotes / totalVotes) * 100 : 0;
  
  const diff = Math.abs(azizYildirimVotes - hakanSafiVotes);
  const diffPercent = totalVotes > 0 ? (diff / totalVotes) * 100 : 0;

  const leading = azizYildirimVotes > hakanSafiVotes 
    ? "aziz" 
    : hakanSafiVotes > azizYildirimVotes 
      ? "hakan" 
      : "draw";

  const totalBallotsPercent = totalBallots > 0 ? (openedBallots / totalBallots) * 100 : 0;

  // Format Helpers
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("tr-TR").format(num);
  };

  // Safe vector graphics in case external assets return 404 or trigger strict browser CORS policies during html2canvas render
  const defaultLogoSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="%230c1020" stroke="%23f8c325" stroke-width="4"/><text x="50" y="58" font-size="24" font-family="monospace" font-weight="950" fill="%23f8c325" text-anchor="middle">FENER</text></svg>`;
  const defaultAzizSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%231a2333"/><text x="50" y="55" font-size="12" font-family="sans-serif" font-weight="900" fill="%23f8c325" text-anchor="middle">AZİZ YILDIRIM</text></svg>`;
  const defaultHakanSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%231a2333"/><text x="50" y="55" font-size="12" font-family="sans-serif" font-weight="900" fill="%23ffffff" text-anchor="middle">HAKAN SAFİ</text></svg>`;

  const handleCapture = async () => {
    const element = document.getElementById("results-card");
    if (!element) return;

    try {
      setIsCapturing(true);
      await new Promise((resolve) => setTimeout(resolve, 300));

      // Harvest all same-origin document stylesheet definitions dynamically
      let compiledCss = "";
      try {
        for (let i = 0; i < document.styleSheets.length; i++) {
          const sheet = document.styleSheets[i];
          if (!sheet.href || sheet.href.startsWith(window.location.origin)) {
            try {
              const rules = sheet.cssRules || sheet.rules;
              if (rules) {
                for (let j = 0; j < rules.length; j++) {
                  compiledCss += rules[j].cssText + "\n";
                }
              }
            } catch (sheetErr) {
              // Gracefully handle browser security blockages
            }
          }
        }
      } catch (e) {
        console.warn("Error reading stylesheets collections:", e);
      }

      // If harvested sheet rules are empty, fallback to reading standard style tags in HTML
      if (!compiledCss) {
        document.querySelectorAll("style").forEach((s) => {
          compiledCss += s.innerHTML + "\n";
        });
      }

      // Clean all oklch, oklab, color-mix, lab, lch formulas and replace with standard safe hex formats
      const cleanedCss = compiledCss
        .replace(/oklch\(([^)]+)\)/g, (match) => {
          if (match.includes("256") || match.includes("220") || match.includes("240") || match.includes("212")) {
            return "#0c1020"; // Slate blue background color
          }
          if (match.includes("142") || match.includes("70") || match.includes("80") || match.includes("145") || match.includes("83")) {
            return "#f8c325"; // Fenerbahçe Yellow
          }
          if (match.includes("0.99") || match.includes("1 ")) {
            return "#ffffff"; // Candidate White Accent
          }
          return "#1e293b"; // Fallback color
        })
        .replace(/oklab\([^)]+\)/g, "#ffffff")
        .replace(/color-mix\([^)]+\)/g, "#ffffff")
        .replace(/lab\([^)]+\)/g, "#ffffff")
        .replace(/lch\([^)]+\)/g, "#ffffff");

      const canvas = await html2canvas(element, {
        backgroundColor: "#070c18",
        scale: 2, // Retain high-res print sharpness
        useCORS: true,
        allowTaint: false,
        logging: false,
        onclone: (clonedDoc) => {
          // Destory all compiled stylesheet links and style tags to prevent raw oklch lookups
          const head = clonedDoc.head;
          if (head) {
            head.querySelectorAll("link[rel='stylesheet']").forEach((link) => link.remove());
            head.querySelectorAll("style").forEach((style) => style.remove());

            // Bind our processed safe stylesheet
            const safeStyle = clonedDoc.createElement("style");
            safeStyle.innerHTML = cleanedCss;
            head.appendChild(safeStyle);
          }

          // Traverse and sanitize element specific inline properties containing oklch
          clonedDoc.querySelectorAll("*").forEach((el) => {
            const htmlEl = el as HTMLElement;
            if (htmlEl.style) {
              const inlineStyle = htmlEl.getAttribute("style");
              if (inlineStyle && (inlineStyle.includes("oklch") || inlineStyle.includes("oklab") || inlineStyle.includes("color-mix"))) {
                const cleanedInline = inlineStyle
                  .replace(/oklch\([^)]+\)/g, "#ffffff")
                  .replace(/oklab\([^)]+\)/g, "#ffffff")
                  .replace(/color-mix\([^)]+\)/g, "#ffffff");
                htmlEl.setAttribute("style", cleanedInline);
              }
            }
          });
        }
      });

      canvas.toBlob(async (blob) => {
        if (!blob) return;
        let copied = false;

        try {
          if (navigator.clipboard && window.ClipboardItem) {
            const item = new ClipboardItem({ "image/png": blob });
            await navigator.clipboard.write([item]);
            copied = true;
            alert("Seçim Sonuç Kartı panoya kopyalandı! X (Twitter) üzerinde Ctrl+V / Cmd+V tuşları ile anında paylaşabilirsiniz.");
          }
        } catch (clipErr) {
          console.warn("Clipboard kopyalama hatası:", clipErr);
        }

        if (!copied) {
          const link = document.createElement("a");
          link.href = URL.createObjectURL(blob);
          link.download = `Fenersel_Secim_Sonuclari_${new Date().toLocaleTimeString().replace(/:/g, "-")}.png`;
          link.click();
          URL.revokeObjectURL(link.href);
          alert("Sonuç görseli yüksek çözünürlüklü PNG olarak indirilip cihazınıza kaydedildi!");
        }
      }, "image/png");

    } catch (err) {
      console.error("Screenshot error: ", err);
      alert("Ekran görüntüsü alınamadı, indirme deneniyor...");
      try {
        const canvasFallback = await html2canvas(element, {
          backgroundColor: "#070c18",
          scale: 1.5,
          useCORS: true,
          logging: false,
          onclone: (clonedDoc) => {
            const head = clonedDoc.head;
            if (head) {
              head.querySelectorAll("link[rel='stylesheet']").forEach(l => l.remove());
              head.querySelectorAll("style").forEach(s => s.remove());
            }
          }
        });
        const urlObj = canvasFallback.toDataURL("image/png");
        const aElement = document.createElement("a");
        aElement.href = urlObj;
        aElement.download = `Fenersel_Secim_Durumu_${Date.now()}.png`;
        aElement.click();
      } catch (innerErr) {
        alert("Sanal grafik motoru geçici bir hata verdi. Lütfen sayfayı yenileyip tekrar deneyiniz.");
      }
    } finally {
      setIsCapturing(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 mt-6">
      
      {/* Action Header Button and Note */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-6 bg-[#f8c325] rounded-full"></div>
          <span className="text-xs sm:text-sm font-bold text-gray-400 uppercase tracking-wider font-mono">
            FENERSEL SEÇİM MERKEZİ // CANLI YAYIN GRAFİK MODÜLÜ
          </span>
        </div>

        <button
          onClick={handleCapture}
          disabled={isCapturing}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#f8c325] hover:bg-[#e0ad1b] text-black font-black text-xs sm:text-sm rounded-xl transition duration-250 select-none cursor-pointer"
        >
          {isCapturing ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              <span>GÖRSEL ÜRETİLİYOR...</span>
            </>
          ) : (
            <>
              <Share2 size={15} />
              <span>GÖRSELİ PAYLAŞ / İNDİR (X UYUMLU)</span>
            </>
          )}
        </button>
      </div>

      {/* 
         THE MAIN ELECTION TELEVISION SCOREBOARD Frame (16:9 Aspect ratio preview)
         Strictly styled using standard inline Hex/RGBA color properties to bypass all oklch errors from Tailwind-v4!
      */}
      <div 
        id="results-card" 
        style={{ 
          backgroundColor: "#070c18", 
          color: "#ffffff", 
          borderColor: "rgba(255, 255, 255, 0.08)",
          borderWidth: "1px",
          borderStyle: "solid"
        }}
        className="w-full rounded-2xl p-5 sm:p-8 md:p-10 relative overflow-hidden transition-all duration-300"
      >
        
        {/* TV Studio Widescreen Graphic Headers */}
        <div 
          className="flex flex-col sm:flex-row items-center justify-between pb-6 mb-8 gap-4 border-b" 
          style={{ borderColor: "rgba(255, 255, 255, 0.08)" }}
        >
          <div className="flex items-center gap-4 flex-col sm:flex-row text-center sm:text-left">
            <div 
              style={{ borderColor: "#f8c325", borderWidth: "2px", borderStyle: "solid", backgroundColor: "#0b0f19" }}
              className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center"
            >
              <img 
                src={logoErr ? defaultLogoSvg : (logoUrl || defaultLogoSvg)} 
                alt="Logo" 
                className="w-full h-full object-cover" 
                onError={() => setLogoErr(true)}
                crossOrigin="anonymous"
              />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-1">
                Fener<span style={{ color: "#f8c325" }}>sel</span> Seçim Takip
              </h2>
              <p style={{ color: "#94a3b8" }} className="text-[9px] font-extrabold uppercase tracking-widest font-mono">
                FENERBAHÇE SPOR KULÜBÜ OLAĞAN KONGRESİ BAŞKANLIK SEÇİMİ
              </p>
            </div>
          </div>
          <div className="text-center sm:text-right flex flex-col items-center sm:items-end font-mono">
            <span 
              style={{ backgroundColor: "rgba(220, 38, 38, 0.15)", borderColor: "rgba(220, 38, 38, 0.3)", borderWidth: "1px", borderStyle: "solid", color: "#f87171" }}
              className="px-3 py-1 font-black text-[9px] uppercase tracking-widest rounded-lg inline-flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span> CANLI YAYIN
            </span>
            <p style={{ color: "#94a3b8" }} className="text-[9px] mt-2 tracking-tight uppercase">
              YAYIN NOTU: <span className="text-white font-black">{countingStatus}</span>
            </p>
          </div>
        </div>

        {/* Candiates comparison TV Box */}
        <div className="grid grid-cols-1 lg:grid-cols-11 gap-6 items-center">
          
          {/* CANDIDATE A: AZIZ YILDIRIM (YELLOW THEMED) */}
          <div 
            style={{ 
              backgroundColor: leading === "aziz" ? "rgba(248, 195, 37, 0.05)" : "rgba(255,255,255,0.01)",
              borderColor: leading === "aziz" ? "#f8c325" : "rgba(255, 255, 255, 0.05)",
              borderWidth: "2px",
              borderStyle: "solid"
            }}
            className="lg:col-span-4 rounded-xl p-6 relative overflow-hidden transition-all"
          >
            {leading === "aziz" && (
              <div 
                style={{ backgroundColor: "#f8c325", color: "#000000" }} 
                className="absolute top-0 right-0 px-3 py-0.5 font-black text-[8px] tracking-widest uppercase rounded-bl-lg flex items-center gap-1"
              >
                <Zap size={10} className="fill-current" /> ÖNDE!
              </div>
            )}

            <div className="flex items-center gap-4">
              <div 
                style={{ borderColor: "#f8c325", borderWidth: "2px", borderStyle: "solid" }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-[#0c1020] shrink-0"
              >
                <img 
                  src={azizErr ? defaultAzizSvg : (azizYildirimPhoto || defaultAzizSvg)} 
                  alt="Aziz Yıldırım" 
                  className="w-full h-full object-cover"
                  onError={() => setAzizErr(true)}
                  crossOrigin="anonymous"
                />
              </div>
              
              <div className="min-w-0">
                <span className="text-[9px] font-black tracking-widest uppercase font-mono text-[#f8c325]">
                  SARI ADAY
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white uppercase truncate">
                  Aziz Yıldırım
                </h3>
                <div className="flex items-baseline gap-1 mt-1 font-mono">
                  <span style={{ color: "#f8c325" }} className="text-3xl sm:text-4xl font-extrabold tracking-tighter">
                    %{azizPercent.toFixed(1)}
                  </span>
                </div>
                <p style={{ color: "#94a3b8" }} className="text-xs font-bold font-mono">
                  {formatNumber(azizYildirimVotes)} <span className="text-[10px]">Oy</span>
                </p>
              </div>
            </div>
          </div>

          {/* TELEVISION SCALE COMPOSER CENTER (VS GRAPHIC) */}
          <div className="lg:col-span-3 flex flex-col items-center justify-center py-4 text-center">
            <span style={{ color: "#94a3b8" }} className="text-[9px] font-bold tracking-widest font-mono uppercase mb-1">
              OY ORANI DAĞILIMI
            </span>

            {/* Clean Widescreen flat bars comparison instead of heavy radial glowing charts */}
            <div className="w-full max-w-xs bg-slate-900/50 h-3 rounded-full border border-white/5 overflow-hidden flex relative my-3">
              <div 
                style={{ width: `${azizPercent}%`, backgroundColor: "#f8c325" }} 
                className="h-full transition-all duration-500"
              ></div>
              <div 
                style={{ width: `${hakanPercent}%`, backgroundColor: "#ffffff" }} 
                className="h-full transition-all duration-500"
              ></div>
            </div>

            <div className="flex justify-between w-full max-w-xs px-1 text-[10px] font-bold font-mono">
              <span style={{ color: "#f8c325" }}>%{azizPercent.toFixed(0)} Sarı</span>
              <span style={{ color: "#ffffff" }}>%{hakanPercent.toFixed(0)} Beyaz</span>
            </div>

            {/* Differential Info */}
            <div className="mt-4 flex flex-col items-center justify-center">
              <span style={{ color: "#94a3b8" }} className="text-[8px] font-bold tracking-widest uppercase font-mono">OY FARKI</span>
              <span className="text-lg font-black font-mono text-white tracking-widest">
                {formatNumber(diff)}
              </span>
              <span style={{ color: "#f8c325" }} className="text-[9px] font-bold font-mono">
                (%{diffPercent.toFixed(1)})
              </span>
            </div>
          </div>

          {/* CANDIDATE B: HAKAN SAFİ (WHITE THEMED) */}
          <div 
            style={{ 
              backgroundColor: leading === "hakan" ? "rgba(255, 255, 255, 0.04)" : "rgba(255,255,255,0.01)",
              borderColor: leading === "hakan" ? "#ffffff" : "rgba(255, 255, 255, 0.05)",
              borderWidth: "2px",
              borderStyle: "solid"
            }}
            className="lg:col-span-4 rounded-xl p-6 relative overflow-hidden transition-all"
          >
            {leading === "hakan" && (
              <div 
                style={{ backgroundColor: "#ffffff", color: "#000000" }} 
                className="absolute top-0 right-0 px-3 py-0.5 font-black text-[8px] tracking-widest uppercase rounded-bl-lg flex items-center gap-1"
              >
                <Zap size={10} className="fill-current text-blue-900" /> ÖNDE!
              </div>
            )}

            <div className="flex items-center gap-4">
              <div 
                style={{ borderColor: "#ffffff", borderWidth: "2px", borderStyle: "solid" }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-[#0c1020] shrink-0"
              >
                <img 
                  src={hakanErr ? defaultHakanSvg : (hakanSafiPhoto || defaultHakanSvg)} 
                  alt="Hakan Safi" 
                  className="w-full h-full object-cover"
                  onError={() => setHakanErr(true)}
                  crossOrigin="anonymous"
                />
              </div>

              <div className="min-w-0">
                <span className="text-[9px] font-black tracking-widest uppercase font-mono text-gray-300">
                  BEYAZ ADAY
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white uppercase truncate">
                  Hakan Safi
                </h3>
                <div className="flex items-baseline gap-1 mt-1 font-mono">
                  <span style={{ color: "#ffffff" }} className="text-3xl sm:text-4xl font-extrabold tracking-tighter">
                    %{hakanPercent.toFixed(1)}
                  </span>
                </div>
                <p style={{ color: "#94a3b8" }} className="text-xs font-bold font-mono">
                  {formatNumber(hakanSafiVotes)} <span className="text-[10px]">Oy</span>
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM METRICS BAR (BALOT STATUS INFO) */}
        <div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t" 
          style={{ borderColor: "rgba(255, 255, 255, 0.08)" }}
        >
          <div className="p-3 bg-black/40 rounded-xl border" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
            <div className="flex items-center gap-1.5 text-gray-400 text-[9px] font-extrabold uppercase tracking-wide mb-1 font-mono">
              <Inbox size={10} style={{ color: "#f8c325" }} />
              <span>AÇILAN SANDIK</span>
            </div>
            <p className="text-sm font-black font-mono text-white">
              {openedBallots} <span style={{ color: "#64748b" }}>/ {totalBallots}</span>
            </p>
            {/* Sleek flat progress line */}
            <div className="w-full bg-slate-950 h-1 rounded-full mt-2 overflow-hidden">
              <div 
                style={{ width: `${totalBallotsPercent}%`, backgroundColor: "#f8c325" }} 
                className="h-full rounded-full transition-all duration-300"
              ></div>
            </div>
          </div>

          <div className="p-3 bg-black/40 rounded-xl border" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
            <div className="flex items-center gap-1.5 text-gray-400 text-[9px] font-extrabold uppercase tracking-wide mb-1 font-mono">
              <Percent size={10} style={{ color: "#f8c325" }} />
              <span>AÇILMA ORANI</span>
            </div>
            <p className="text-sm font-black font-mono text-white">
              %{totalBallotsPercent.toFixed(1)}
            </p>
            <div className="text-[8px] font-bold text-emerald-400 font-mono mt-1 uppercase">
              {totalBallots - openedBallots > 0 ? `${totalBallots - openedBallots} Sandık Kaldı` : "Sayım Tamamlandı"}
            </div>
          </div>

          <div className="p-3 bg-black/40 rounded-xl border" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
            <div className="flex items-center gap-1.5 text-gray-400 text-[9px] font-extrabold uppercase tracking-wide mb-1 font-mono">
              <Users size={10} style={{ color: "#f8c325" }} />
              <span>TOPLAM KATILIM</span>
            </div>
            <p className="text-sm font-black font-mono text-white">
              {formatNumber(voterCount)}
            </p>
            <div style={{ color: "#94a3b8" }} className="text-[8px] font-mono mt-1 font-bold uppercase">
              GEÇERLİ TOPLAM OY
            </div>
          </div>

          <div className="p-3 bg-black/40 rounded-xl border" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
            <div className="flex items-center gap-1.5 text-gray-400 text-[9px] font-extrabold uppercase tracking-wide mb-1 font-mono">
              <TrendingUp size={10} style={{ color: "#f8c325" }} />
              <span>LİDER DURUMU</span>
            </div>
            <p className="text-sm font-black font-mono uppercase text-white truncate">
              {leading === "aziz" ? "Aziz Yıldırım" : leading === "hakan" ? "Hakan Safi" : "Berabere"}
            </p>
            <div style={{ color: "#f8c325" }} className="text-[8px] font-mono mt-1 font-bold uppercase">
              ANLIK VERİLERE GÖRE
            </div>
          </div>
        </div>

        {/* Branding Footer line */}
        <div 
          className="mt-6 pt-4 border-t flex flex-col sm:flex-row justify-between items-center bg-transparent gap-2 text-center sm:text-left text-[8px] tracking-tight text-gray-500 font-mono" 
          style={{ borderColor: "rgba(255, 255, 255, 0.05)" }}
        >
          <span>● FENERSEL CANLI SEÇİM ODASI | TEK YETKİLİ MEDYA VERİ SAYFASI</span>
          <span style={{ color: "#f8c325" }}>Söz kulübün gücü delege! @FenerselX tarafından sağlanmıştır.</span>
        </div>

      </div>

      {sourceNote && (
        <div className="mt-4 text-[11px] text-gray-400 font-medium bg-[#0f1526]/50 p-3 rounded-xl border border-white/5 shadow-inner leading-relaxed">
          <span className="font-extrabold font-mono text-[9px] uppercase tracking-wider text-[#f8c325] mr-1">[YAYIN NOTU]:</span> {sourceNote}
        </div>
      )}

    </div>
  );
}
