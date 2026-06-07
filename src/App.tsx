import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { ResultsCard } from "./components/ResultsCard";
import { Announcements } from "./components/Announcements";
import { GundemTweets } from "./components/GundemTweets";
import { AdminPanel } from "./components/AdminPanel";
import { ElectionData } from "./types";
import { INITIAL_ELECTION_DATA } from "./initialData";
import { Lock } from "lucide-react";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "./firebase";

export default function App() {
  const [data, setData] = useState<ElectionData>(INITIAL_ELECTION_DATA);
  const [showAdmin, setShowAdmin] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  // Initialize data from real-time database
  useEffect(() => {
    const isPathAdmin = 
      window.location.pathname.endsWith("/admin") || 
      window.location.hash === "#admin" || 
      window.location.search.includes("page=admin");
    
    if (isPathAdmin) {
      setShowAdmin(true);
    }

    // Set initial timestamp while loading
    const now = new Date();
    setLastUpdated(now.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }));

    // Listen to firestore changes
    const docRef = doc(db, "elections", "fenerbahce_2026");
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setData(docSnap.data() as ElectionData);
      } else {
        // First initialization
        setDoc(docRef, INITIAL_ELECTION_DATA)
          .catch((err) => console.error("Firebase initializing state error:", err));
      }
      const updatedTime = new Date();
      setLastUpdated(updatedTime.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }));
    }, (error) => {
      console.warn("Firestore error reading document:", error);
      // fallback to offline error tracking config
      handleFirestoreError(error, OperationType.GET, "elections/fenerbahce_2026");
    });

    // Listen to hash router changes
    const handleHashChange = () => {
      if (window.location.hash === "#admin") {
        setShowAdmin(true);
      } else if (window.location.hash === "") {
        setShowAdmin(false);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      unsubscribe();
    };
  }, []);

  // Save modified state to both Firestore (so it publishes globally) and client
  const handleSaveData = async (newData: ElectionData) => {
    setData(newData);
    try {
      const docRef = doc(db, "elections", "fenerbahce_2026");
      await setDoc(docRef, newData);
      const now = new Date();
      setLastUpdated(now.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, "elections/fenerbahce_2026");
    }
  };

  const handleAdminClose = () => {
    setShowAdmin(false);
    window.location.hash = "";
  };

  const handleOpenAdmin = () => {
    setShowAdmin(true);
    window.location.hash = "admin";
  };

  if (showAdmin) {
    return (
      <div className="min-h-screen bg-[#070b15] text-[#f3f4f6] selection:bg-[#f8c325] selection:text-black">
        <AdminPanel 
          data={data} 
          onSave={handleSaveData} 
          onClose={handleAdminClose} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0c1020] text-[#f3f4f6] selection:bg-[#f8c325] selection:text-black flex flex-col justify-between pb-12">
      <div>
        {/* UPPER BANNER SECTION (Sleek single-row horizontal ticker) */}
        <Header logoUrl={data.logoUrl} lastUpdated={lastUpdated} />

        {/* 1. SECTION: SONUÇLAR (Results) */}
        {/* 2. SECTION: SANDIK DURUMU (Progress & metrics are seamlessly layered inside the widescreen scoreboard) */}
        {/* 3. SECTION: ADAYLAR (Candidate comparisons & photos reside within ResultsCard as specified) */}
        <ResultsCard data={data} />

        {/* Outer Section with generous whitespace for Secondary resources (Announcements and X Posts) */}
        <div className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          
          {/* 4. SECTION: AÇIKLAMALAR (Canlı Demeçler Haber Akışı) */}
          <div className="lg:col-span-7">
            <Announcements announcements={data.announcements} />
          </div>

          {/* 5. SECTION: TWEETLER (X/Twitter Gündemi) */}
          <div className="lg:col-span-5">
            <GundemTweets tweets={data.tweets} />
          </div>

        </div>
      </div>

      {/* FOOTER & ACCREDITATION NOTE */}
      <footer className="w-full max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <p className="text-xs text-gray-400">
              Bu platform <span className="text-yellow-400 font-semibold font-mono">Fenersel</span> tarafından canlı seçim takip yayınları için özel olarak hazırlanmıştır. Veriler bilgilendirme amaçlıdır, resmî genel kurul divan heyeti kararlarını yansıtmaz.
            </p>
            <p className="text-[10px] text-gray-600 font-medium">
              Fenersel © {new Date().getFullYear()} - Tüm Hakları Saklıdır.
            </p>
          </div>

          {/* Safe lock administrator gate */}
          <button
            onClick={handleOpenAdmin}
            className="inline-flex items-center gap-2 px-4 py-2 hover:bg-white/5 text-gray-400 hover:text-white rounded-xl text-xs font-bold transition border border-white/5 cursor-pointer"
            title="Yönetim Kontrol Odası Girişi."
          >
            <Lock size={12} className="text-yellow-500" />
            <span>Yönetim Kontrol Paneli</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
