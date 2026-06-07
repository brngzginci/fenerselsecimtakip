export interface Candidate {
  name: string;
  votes: number;
  photoUrl: string;
  color: string; // Tailwind color class or hex
}

export interface Announcement {
  id: string;
  person: string;
  title: string;
  content: string;
  time: string;
}

export interface TweetCard {
  id: string;
  avatarUrl?: string; // profil fotoğrafı
  displayName?: string; // görünen isim
  username?: string; // kullanıcı adı
  title: string; // tweet metni
  link: string; // tweet linki
  date?: string; // tarih
}

export interface ElectionData {
  logoUrl: string;
  azizYildirimPhoto: string;
  hakanSafiPhoto: string;
  azizYildirimVotes: number;
  hakanSafiVotes: number;
  openedBallots: number;
  totalBallots: number;
  voterCount: number; // Toplam seçmen/katılım veya geçerli oy
  countingStatus: string; // Örn: "Sandıklar açılıyor", "Sayım başladı" vb.
  sourceNote: string; // "Veriler salondan gelen bilgilere göre..."
  announcements: Announcement[];
  tweets: TweetCard[];
}
