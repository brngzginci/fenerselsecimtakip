import React, { useState } from "react";
import { ElectionData, Announcement, TweetCard } from "../types";
import { 
  Save, 
  Trash2, 
  Plus, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowLeft,
  FileText,
  Twitter,
  Settings,
  HelpCircle,
  Sparkles,
  Loader2
} from "lucide-react";

interface AdminPanelProps {
  data: ElectionData;
  onSave: (newData: ElectionData) => void;
  onClose: () => void;
}

export function AdminPanel({ data, onSave, onClose }: AdminPanelProps) {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // Form State
  const [logoUrl, setLogoUrl] = useState(data.logoUrl);
  const [azizPhoto, setAzizPhoto] = useState(data.azizYildirimPhoto);
  const [hakanPhoto, setHakanPhoto] = useState(data.hakanSafiPhoto);
  const [azizVotes, setAzizVotes] = useState<number>(data.azizYildirimVotes);
  const [hakanVotes, setHakanVotes] = useState<number>(data.hakanSafiVotes);
  const [openedBallots, setOpenedBallots] = useState<number>(data.openedBallots);
  const [totalBallots, setTotalBallots] = useState<number>(data.totalBallots);
  const [voterCount, setVoterCount] = useState<number>(data.voterCount);
  const [countingStatus, setCountingStatus] = useState(data.countingStatus);
  const [sourceNote, setSourceNote] = useState(data.sourceNote);

  // New item states
  const [announcements, setAnnouncements] = useState<Announcement[]>(data.announcements || []);
  const [newAnnPerson, setNewAnnPerson] = useState("");
  const [newAnnTitle, setNewAnnTitle] = useState("");
  const [newAnnContent, setNewAnnContent] = useState("");

  const [tweets, setTweets] = useState<TweetCard[]>(data.tweets || []);
  const [newTweetAvatarUrl, setNewTweetAvatarUrl] = useState("");
  const [newTweetDisplayName, setNewTweetDisplayName] = useState("");
  const [newTweetUsername, setNewTweetUsername] = useState("");
  const [newTweetTitle, setNewTweetTitle] = useState("");
  const [newTweetLink, setNewTweetLink] = useState("");
  const [newTweetDate, setNewTweetDate] = useState("");

  const [fastUrl, setFastUrl] = useState("");
  const [tweetLoading, setTweetLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");

  const fetchTweetDetails = async (urlStr: string) => {
    if (!urlStr.trim()) {
      setFetchError("Lütfen bir X (Twitter) gönderi URL'i girin!");
      alert("Lütfen bir X (Twitter) gönderi URL'i girin!");
      return;
    }
    
    let resolvedUrl = urlStr.trim();
    if (!resolvedUrl.startsWith("http://") && !resolvedUrl.startsWith("https://")) {
      resolvedUrl = "https://" + resolvedUrl;
    }

    let oembedUrl = resolvedUrl;
    if (oembedUrl.includes("x.com")) {
      oembedUrl = oembedUrl.replace("x.com", "twitter.com");
    }

    setTweetLoading(true);
    setFetchError("");

    try {
      const res = await fetch(`https://publish.twitter.com/oembed?url=${encodeURIComponent(oembedUrl)}`);
      
      if (!res.ok) {
        throw new Error("API hatası");
      }
      
      const json = await res.json();
      
      const authorName = json.author_name || "Seçim Analisti";
      let authorUsername = "FenerselX";
      if (json.author_url) {
        const parts = json.author_url.split("/");
        authorUsername = parts[parts.length - 1] || "FenerselX";
      }

      let text = "";
      if (json.html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(json.html, "text/html");
        const pTag = doc.querySelector("p");
        if (pTag) {
          text = pTag.textContent || pTag.innerText || "";
        } else {
          const match = json.html.match(/<p[^>]*>([\s\S]*?)<\/p>/);
          if (match && match[1]) {
            text = match[1].replace(/<[^>]*>/g, "");
          }
        }
      }

      let rawDateStr = "";
      if (json.html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(json.html, "text/html");
        const aTags = Array.from(doc.querySelectorAll("a"));
        if (aTags.length > 0) {
          const lastLink = aTags[aTags.length - 1];
          if (lastLink && lastLink.textContent) {
            const dateText = lastLink.textContent.trim();
            let trDate = dateText;
            const months: { [key: string]: string } = {
              "January": "Ocak", "February": "Şubat", "March": "Mart", "April": "Nisan",
              "May": "Mayıs", "June": "Haziran", "July": "Temmuz", "August": "Ağustos",
              "September": "Eylül", "October": "Ekim", "November": "Kasım", "December": "Aralık"
            };
            for (const key in months) {
              if (trDate.includes(key)) {
                trDate = trDate.replace(key, months[key]);
              }
            }
            rawDateStr = trDate;
          }
        }
      }

      if (!rawDateStr) {
        rawDateStr = new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" });
      }

      setNewTweetDisplayName(authorName);
      setNewTweetUsername(authorUsername);
      setNewTweetTitle(text);
      setNewTweetLink(resolvedUrl);
      setNewTweetDate(rawDateStr);
      
      const svgAvatarUrl = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(authorUsername)}&backgroundColor=0c1020&fontFamily=monospace&fontWeight=bold`;
      setNewTweetAvatarUrl(svgAvatarUrl);
      
      setFastUrl("");
      alert("Haber verileri X (Twitter) servisinden başarıyla çözümlendi!\nAşağıdaki form otomatik olarak dolduruldu. Onaylayıp canlı yayına eklemek için aşağıdaki 'X Gündem Kartını Ekle' butonuna basmanız yeterlidir.");
    } catch (err) {
      console.error(err);
      setFetchError("URL çözümlenemedi. Lütfen tweet'in herkese açık olduğunu veya linkin doğruluğunu kontrol edin.");
      alert("Hata: URL çözümlenemedi. Lütfen tweet adresinin herkese açık olduğundan emin olun veya form bilgilerini elle kendiniz doldurun.");
    } finally {
      setTweetLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "fenersel2026") {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Hatalı yönetim şifresi!");
    }
  };

  const handleSaveAll = () => {
    const updatedData: ElectionData = {
      logoUrl,
      azizYildirimPhoto: azizPhoto,
      hakanSafiPhoto: hakanPhoto,
      azizYildirimVotes: Number(azizVotes),
      hakanSafiVotes: Number(hakanVotes),
      openedBallots: Number(openedBallots),
      totalBallots: Number(totalBallots),
      voterCount: Number(voterCount),
      countingStatus,
      sourceNote,
      announcements,
      tweets
    };
    onSave(updatedData);
    alert("Tüm değişiklikler başarıyla kaydedildi ve canlı yayına yansıtıldı!");
  };

  const addAnnouncement = () => {
    if (!newAnnContent.trim()) {
      alert("Açıklama metni boş olamaz!");
      return;
    }
    const now = new Date();
    const timeString = now.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });

    const newAnn: Announcement = {
      id: "ann-" + Date.now(),
      person: newAnnPerson.trim() || "Fenersel Gözlemci",
      title: newAnnTitle.trim() || "Bilgi",
      content: newAnnContent.trim(),
      time: timeString
    };

    setAnnouncements([newAnn, ...announcements]);
    setNewAnnPerson("");
    setNewAnnTitle("");
    setNewAnnContent("");
  };

  const removeAnnouncement = (id: string) => {
    setAnnouncements(announcements.filter(item => item.id !== id));
  };

  const addTweet = () => {
    if (!newTweetTitle.trim() || !newTweetLink.trim()) {
      alert("Tweet metni ve linki boş olamaz!");
      return;
    }

    const newTweet: TweetCard = {
      id: "twt-" + Date.now(),
      title: newTweetTitle.trim(),
      link: newTweetLink.trim(),
      avatarUrl: newTweetAvatarUrl.trim() || data.logoUrl,
      displayName: newTweetDisplayName.trim() || "Fenersel",
      username: newTweetUsername.trim() || "FenerselX",
      date: newTweetDate.trim() || new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric" })
    };

    setTweets([newTweet, ...tweets]);
    setNewTweetAvatarUrl("");
    setNewTweetDisplayName("");
    setNewTweetUsername("");
    setNewTweetTitle("");
    setNewTweetLink("");
    setNewTweetDate("");
  };

  const removeTweet = (id: string) => {
    setTweets(tweets.filter(item => item.id !== id));
  };

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[80vh] px-4">
        <div className="w-full max-w-md glass-card rounded-2xl p-8 shadow-2xl border border-white/5 relative overflow-hidden">
          {/* Decorative background gradients */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#f8c325]/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl"></div>

          <div className="text-center mb-8">
            <div className="inline-flex p-3 bg-yellow-400/10 text-[#f8c325] rounded-xl mb-4">
              <Lock size={28} />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Fenersel Seçim Takip</h2>
            <p className="text-gray-400 text-sm mt-1">Yönetim Paneli Girişi</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-gray-300 text-xs font-semibold uppercase tracking-wider mb-2">
                Yönetici Şifresi
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Şifreyi giriniz..."
                  className="w-full px-4 py-3 bg-[#0a0e1a]/80 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#f8c325] transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {error && <p className="text-red-500 text-xs mt-2 font-medium">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-gradient-to-r from-[#f8c325] to-[#f4b000] text-black font-semibold rounded-xl hover:opacity-90 active:scale-[0.98] transition shadow-lg shadow-yellow-500/10"
            >
              Giriş Yap
            </button>
          </form>

          <button
            onClick={onClose}
            className="w-full mt-4 py-2 hover:bg-white/5 text-gray-400 hover:text-white rounded-xl text-xs flex items-center justify-center gap-2 transition"
          >
            <ArrowLeft size={14} /> Seçim Ekranına Dön
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Top action toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white rounded-lg text-sm transition mb-2"
          >
            <ArrowLeft size={15} /> Canlı Sonuçlara Dön
          </button>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Settings className="text-[#f8c325] animate-spin-slow" /> Fenersel Yönetim Kontrolü
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Seçim verilerini, aday resimlerini ve anlık bildirimleri buradan kontrol edebilirsiniz.
          </p>
        </div>

        <button
          onClick={handleSaveAll}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl transition shadow-lg shadow-green-500/20"
        >
          <Save size={18} /> Tüm Değişiklikleri Canlıya Aktar
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* LEFT COLUMN: Numeric Metrics and Image URLs */}
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/5">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2 border-b border-white/5 pb-2">
              <span className="w-1.5 h-4 bg-[#f8c325] rounded-full inline-block"></span>
              Aday Oy Sayıları
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                  Aziz Yıldırım Oyu (Sarı)
                </label>
                <input
                  type="number"
                  value={azizVotes}
                  onChange={(e) => setAzizVotes(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-[#0a0e1a]/80 border border-white/10 rounded-xl text-[#f8c325] font-bold focus:outline-none focus:border-[#f8c325] transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                  Hakan Safi Oyu (Beyaz)
                </label>
                <input
                  type="number"
                  value={hakanVotes}
                  onChange={(e) => setHakanVotes(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-[#0a0e1a]/80 border border-white/10 rounded-xl text-white font-bold focus:outline-none focus:border-white transition"
                />
              </div>
            </div>
            <div className="mt-4 p-3 bg-yellow-400/5 rounded-xl border border-yellow-400/10 text-xs text-yellow-500 flex items-start gap-2">
              <HelpCircle size={16} className="shrink-0 mt-0.5" />
              <span>Girdiğiniz oy miktarlarına göre yüzdeler ve değişimler sistem tarafından anlık ve otomatik hesaplanır.</span>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/5">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2 border-b border-white/5 pb-2">
              <span className="w-1.5 h-4 bg-yellow-400 rounded-full inline-block"></span>
              Sandık & Katılım Metrikleri
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                  Açılan Sandık
                </label>
                <input
                  type="number"
                  value={openedBallots}
                  onChange={(e) => setOpenedBallots(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-[#0a0e1a]/80 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#f8c325] transition"
                  max={totalBallots}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                  Toplam Sandık
                </label>
                <input
                  type="number"
                  value={totalBallots}
                  onChange={(e) => setTotalBallots(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-[#0a0e1a]/80 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#f8c325] transition"
                  min={1}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                  Toplam Geçerli Oy / Katılım
                </label>
                <input
                  type="number"
                  value={voterCount}
                  onChange={(e) => setVoterCount(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-[#0a0e1a]/80 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#f8c325] transition animate-none"
                  placeholder="Seçmen sayısı"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
                  Seçim Sayım Durumu
                </label>
                <select
                  value={countingStatus}
                  onChange={(e) => setCountingStatus(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#0a0e1a]/80 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#f8c325] transition"
                >
                  <option value="Sandıklar açılıyor">Sandıklar açılıyor</option>
                  <option value="Sayım başladı">Sayım başladı</option>
                  <option value="Kesin olmayan sonuç">Kesin olmayan sonuç</option>
                  <option value="İtiraz süreci">İtiraz süreci</option>
                  <option value="Resmi Sonuçlar">Resmi Sonuçlar Açıklandı</option>
                </select>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/5">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2 border-b border-white/5 pb-2">
              <span className="w-1.5 h-4 bg-[#f8c325] rounded-full inline-block"></span>
              Görseller ve Not Metni
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  Site Logosı URL
                </label>
                <input
                  type="text"
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                  className="w-full px-4 py-2 bg-[#0a0e1a]/80 border border-white/10 rounded-xl text-gray-300 text-xs focus:outline-none focus:border-[#f8c325] transition"
                  placeholder="URL girin..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  Aziz Yıldırım Fotoğraf URL
                </label>
                <input
                  type="text"
                  value={azizPhoto}
                  onChange={(e) => setAzizPhoto(e.target.value)}
                  className="w-full px-4 py-2 bg-[#0a0e1a]/80 border border-white/10 rounded-xl text-gray-300 text-xs focus:outline-none focus:border-[#f8c325] transition"
                  placeholder="URL girin..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  Hakan Safi Fotoğraf URL
                </label>
                <input
                  type="text"
                  value={hakanPhoto}
                  onChange={(e) => setHakanPhoto(e.target.value)}
                  className="w-full px-4 py-2 bg-[#0a0e1a]/80 border border-white/10 rounded-xl text-gray-300 text-xs focus:outline-none focus:border-[#f8c325] transition"
                  placeholder="URL girin..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  Güvenilirlik Notu / Kaynak Metni
                </label>
                <textarea
                  value={sourceNote}
                  onChange={(e) => setSourceNote(e.target.value)}
                  rows={2}
                  className="w-full px-4 py-2 bg-[#0a0e1a]/80 border border-white/10 rounded-xl text-gray-300 text-xs focus:outline-none focus:border-[#f8c325] transition resize-none"
                  placeholder="Kaynak bilgisini giriniz..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Announcements and Tweets */}
        <div className="space-y-6">
          {/* ANNOUNCEMENT MANAGEMENT */}
          <div className="glass-card rounded-2xl p-6 border border-white/5">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2 border-b border-white/5 pb-2">
              <span className="w-1.5 h-4 bg-yellow-400 rounded-full inline-block"></span>
              Anlık Açıklamalar Ekle ({announcements.length})
            </h2>

            <div className="space-y-3 mb-6 bg-white/5 p-4 rounded-xl border border-white/5">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-0.5">Kişi / Kaynak</label>
                  <input
                    type="text"
                    value={newAnnPerson}
                    onChange={(e) => setNewAnnPerson(e.target.value)}
                    placeholder="Örn: Aziz Yıldırım"
                    className="w-full px-3 py-1.5 bg-[#0a0e1a]/80 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-[#f8c325]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-0.5">Ünvan / Rol</label>
                  <input
                    type="text"
                    value={newAnnTitle}
                    onChange={(e) => setNewAnnTitle(e.target.value)}
                    placeholder="Örn: Başkan Adayı"
                    className="w-full px-3 py-1.5 bg-[#0a0e1a]/80 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-[#f8c325]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-0.5">Açıklama Metni</label>
                <textarea
                  value={newAnnContent}
                  onChange={(e) => setNewAnnContent(e.target.value)}
                  placeholder="Yapılan anlık açıklama detaylarını yazın..."
                  rows={2}
                  className="w-full px-3 py-1.5 bg-[#0a0e1a]/80 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-[#f8c325] resize-none"
                />
              </div>

              <button
                type="button"
                onClick={addAnnouncement}
                className="w-full py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 active:scale-[0.99] text-white font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 transition"
              >
                <Plus size={14} /> Listeye Ekle (En Üste Eklenir)
              </button>
            </div>

            {/* List of current announcements with delete button */}
            <div className="max-h-52 overflow-y-auto space-y-2 pr-1">
              {announcements.length === 0 ? (
                <p className="text-gray-500 text-xs text-center py-4">Kayıtlı anlık açıklama bulunmuyor.</p>
              ) : (
                announcements.map((ann) => (
                  <div key={ann.id} className="p-2 bg-white/5 rounded-lg flex items-start justify-between gap-2 border border-white/5">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-white text-xs font-bold truncate">{ann.person}</span>
                        <span className="text-[10px] text-gray-400 bg-white/5 px-1 py-0.2 rounded font-mono pr-1">{ann.time}</span>
                      </div>
                      <p className="text-[11px] text-gray-300 mt-1 line-clamp-2 leading-relaxed">{ann.content}</p>
                    </div>
                    <button
                      onClick={() => removeAnnouncement(ann.id)}
                      className="text-red-400 hover:text-red-300 p-1 rounded hover:bg-white/5 transition shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* TWEETS AND X LINKS */}
          <div className="glass-card rounded-2xl p-6 border border-white/5">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2 border-b border-white/5 pb-2">
              <span className="w-1.5 h-4 bg-[#f8c325] rounded-full inline-block"></span>
              Tweet / Gündem Kartları ({tweets.length})
            </h2>

            {/* FAST URL AUTO EXTRACTOR BLOCK */}
            <div className="mb-4 bg-blue-500/5 p-4 rounded-xl border border-blue-500/10 space-y-2">
              <label className="block text-[10px] uppercase font-bold text-yellow-400 tracking-wider flex items-center gap-1">
                <Sparkles size={12} className="text-yellow-400 animate-pulse" /> X (Twitter) Linkinden Otomatik Doldur
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={fastUrl}
                  onChange={(e) => setFastUrl(e.target.value)}
                  placeholder="Örn: https://x.com/FenerselX/status/12345..."
                  className="flex-1 px-3 py-2 bg-[#0a0e1a]/80 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-[#f8c325]"
                />
                <button
                  type="button"
                  disabled={tweetLoading}
                  onClick={() => fetchTweetDetails(fastUrl)}
                  className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-amber-500 hover:opacity-90 active:scale-[0.98] text-black font-black text-xs rounded-lg transition shrink-0 flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                >
                  {tweetLoading ? (
                    <>
                      <Loader2 size={13} className="animate-spin" />
                      <span>ÇÖZÜMLENİYOR...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={13} />
                      <span>BİLGİLERİ GETİR</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-[10px] text-gray-400 leading-normal">
                Gönderi linkini yapıştırıp butona bastığınızda; <b>Görünen İsim</b>, <b>Kullanıcı Adı</b>, <b>Tweet Metni</b>, <b>Tarih</b> ve <b>Bağlantı</b> otomatik olarak aşağıdaki forma yüklenir.
              </p>
              {fetchError && (
                <p className="text-[10px] font-semibold text-rose-450 font-mono">
                  ⚠ {fetchError}
                </p>
              )}
            </div>

            <div className="space-y-3 mb-6 bg-white/5 p-4 rounded-xl border border-white/5">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-0.5">Görünen İsim</label>
                  <input
                    type="text"
                    value={newTweetDisplayName}
                    onChange={(e) => setNewTweetDisplayName(e.target.value)}
                    placeholder="Örn: Fenersel"
                    className="w-full px-3 py-1.5 bg-[#0a0e1a]/80 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-[#f8c325]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-0.5">Kullanıcı Adı (@)</label>
                  <input
                    type="text"
                    value={newTweetUsername}
                    onChange={(e) => setNewTweetUsername(e.target.value)}
                    placeholder="Örn: FenerselX"
                    className="w-full px-3 py-1.5 bg-[#0a0e1a]/80 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-[#f8c325]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-0.5">Avatar Görsel URL</label>
                  <input
                    type="text"
                    value={newTweetAvatarUrl}
                    onChange={(e) => setNewTweetAvatarUrl(e.target.value)}
                    placeholder="Boş kalırsa logo kullanılır"
                    className="w-full px-3 py-1.5 bg-[#0a0e1a]/80 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-[#f8c325]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-0.5">Paylaşım Tarihi</label>
                  <input
                    type="text"
                    value={newTweetDate}
                    onChange={(e) => setNewTweetDate(e.target.value)}
                    placeholder="Örn: 7 Haz 2026"
                    className="w-full px-3 py-1.5 bg-[#0a0e1a]/80 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-[#f8c325]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-0.5">Tweet Paylaşım Metni</label>
                <textarea
                  value={newTweetTitle}
                  onChange={(e) => setNewTweetTitle(e.target.value)}
                  placeholder="X üzerinde görünecek sıcak haber metni..."
                  rows={2.5}
                  className="w-full px-3 py-1.5 bg-[#0a0e1a]/80 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-[#f8c325] resize-none"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-gray-400 mb-0.5">X Tweet Orijinal Gönderi Linki</label>
                <input
                  type="text"
                  value={newTweetLink}
                  onChange={(e) => setNewTweetLink(e.target.value)}
                  placeholder="https://x.com/FenerselX/status/..."
                  className="w-full px-3 py-1.5 bg-[#0a0e1a]/80 border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-[#f8c325]"
                />
              </div>

              <button
                type="button"
                onClick={addTweet}
                className="w-full py-2 bg-gradient-to-r from-blue-400 to-sky-500 hover:opacity-90 active:scale-[0.99] text-black font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 transition animate-none"
              >
                <Plus size={14} /> X Gündem Kartını Ekle
              </button>
            </div>

            {/* List of current tweets */}
            <div className="max-h-52 overflow-y-auto space-y-2 pr-1">
              {tweets.length === 0 ? (
                <p className="text-gray-500 text-xs text-center py-4">Kayıtlı tweet kartı bulunmuyor.</p>
              ) : (
                tweets.map((tw) => (
                  <div key={tw.id} className="p-2 bg-white/5 rounded-lg flex items-start justify-between gap-2 border border-white/5">
                    <div className="min-w-0">
                      <span className="text-blue-400 text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1">
                        <Twitter size={10} /> Gündem Kartı
                      </span>
                      <p className="text-white text-xs font-bold mt-0.5 truncate">{tw.title}</p>
                      <p className="text-[10px] text-gray-400 truncate">{tw.link}</p>
                    </div>
                    <button
                      onClick={() => removeTweet(tw.id)}
                      className="text-red-400 hover:text-red-300 p-1 rounded hover:bg-white/5 transition shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
        <p className="text-xs text-gray-400">
          Unutmayın, tüm değişikliklerin kalıcı olması için sağ üstteki yeşil butonla kaydetmeniz gerekir.
        </p>
        <button
          onClick={handleSaveAll}
          className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-lg transition"
        >
          Kaydet ve Çık
        </button>
      </div>
    </div>
  );
}
