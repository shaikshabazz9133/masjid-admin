export interface Donation {
  id: string;
  donorName: string;
  amount: number;
  address: string;
  date: string;
  purpose: "general" | "ramadan" | "friday" | "special";
  createdAt: string;
}

export interface RamadanDonation {
  id: string;
  name: string;
  amount: number;
  address: string;
  date: string;
  createdAt: string;
}

export interface Bill {
  id: string;
  title: string;
  amount: number;
  description: string;
  date: string;
  createdAt: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  imageUrl?: string;
  videoUrl?: string;
  createdAt: string;
}

export interface PrayerTimings {
  fajr: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  jummuah: string;
  updatedAt: string;
}

export interface MasjidConfig {
  name: string;
  address: string;
  phone: string;
  about: string;
  lat: string;
  lng: string;
  googleMapsEmbedUrl: string;
}

export interface DashboardStats {
  totalDonations: number;
  yearlyCollections: number;
  fridayCollections: number;
  ramadanCollections: number;
  totalBills: number;
  upcomingEvents: number;
}
