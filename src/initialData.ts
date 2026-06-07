import { ElectionData } from "./types";

export const INITIAL_ELECTION_DATA: ElectionData = {
  logoUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=150&h=150", 
  azizYildirimPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300", 
  hakanSafiPhoto: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300&h=300", 
  azizYildirimVotes: 12450,
  hakanSafiVotes: 11180,
  openedBallots: 28,
  totalBallots: 40,
  voterCount: 23630, 
  countingStatus: "Sayım devam ediyor",
  sourceNote: "Veriler salondaki temsilcilerimiz ve güvenilir kaynaklardan gelen anlık bilgilere göre güncellenmektedir.",
  announcements: [
    {
      id: "1",
      person: "Yüksek Divan Kurulu",
      title: "Resmi Açıklama",
      content: "30 numaralı sandığa kadar olan tüm itirazlar değerlendirilmiş olup oy sayım işlemi kesintisiz devam etmektedir.",
      time: "17:45"
    },
    {
      id: "2",
      person: "Ali Koç",
      title: "Fenerbahçe Başkanı",
      content: "Kulübümüz için son derece demokratik, olgun ve şanına yakışır önemli bir gün yaşıyoruz. Sonuç ne olursa olsun kazanan Fenerbahçe olacaktır.",
      time: "17:30"
    },
    {
      id: "3",
      person: "Fenersel Gözlemci Ekibi",
      title: "Gelişme",
      content: "Aziz Yıldırım cephesinden yapılan ilk değerlendirmelere göre, Anadolu delegelerinden yüksek oranda blok oy alındığı iddia ediliyor.",
      time: "17:15"
    },
    {
      id: "4",
      person: "Hakan Safi Kampanyası",
      title: "Açıklama",
      content: "Hakan Safi temsilcileri: 'İstanbul delegelerimizin sandık başındaki yoğun katılımı sonuçlara pozitif yansımaktadır. Son ana kadar sandıkları koruyacağız.'",
      time: "16:40"
    }
  ],
  tweets: [
    {
      id: "t1",
      avatarUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=150&h=150",
      displayName: "Fenersel",
      username: "FenerselX",
      title: "🚨 SEÇİM ANALİZİ: Anadolu delegelerinin %72 oranında Aziz Yıldırım tercih ettiği görülüyor. İstanbul delegelerinde ise Hakan Safi rüzgarı var. Kalan 12 sandık her şeyi belirleyecek!",
      link: "https://x.com/FenerselX",
      date: "7 Haz 2026"
    },
    {
      id: "t2",
      avatarUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=150&h=150",
      displayName: "Fenersel",
      username: "FenerselX",
      title: "⚡ ANLIK OY SIZINTISI: 22 No'lu sandıkta tasnif tamamlandı. \n\nAziz Yıldırım: 412 \nHakan Safi: 388 \nGeçersiz: 5 \n\nYarış baş başa devam ediyor!",
      link: "https://x.com/FenerselX",
      date: "7 Haz 2026"
    }
  ]
};
