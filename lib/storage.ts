import type {
  Donation,
  RamadanDonation,
  Bill,
  Event,
  PrayerTimings,
  MasjidConfig,
} from "./types";

// ─── Seed data ───────────────────────────────────────────────────────────────

const SEED_DONATIONS: Donation[] = [
  {
    id: "1",
    donorName: "Ahmed Al-Rashid",
    amount: 500,
    address: "12 Green Lane, London",
    date: "2026-03-01",
    purpose: "general",
    createdAt: "2026-03-01T10:00:00Z",
  },
  {
    id: "2",
    donorName: "Fatima Hassan",
    amount: 1000,
    address: "45 Mosque Road, Birmingham",
    date: "2026-03-03",
    purpose: "ramadan",
    createdAt: "2026-03-03T12:00:00Z",
  },
  {
    id: "3",
    donorName: "Muhammad Ali",
    amount: 250,
    address: "8 Crescent Street, Manchester",
    date: "2026-03-05",
    purpose: "friday",
    createdAt: "2026-03-05T14:00:00Z",
  },
  {
    id: "4",
    donorName: "Aisha Patel",
    amount: 750,
    address: "23 Islamic Court, Bradford",
    date: "2026-03-07",
    purpose: "special",
    createdAt: "2026-03-07T09:00:00Z",
  },
  {
    id: "5",
    donorName: "Omar Sheikh",
    amount: 300,
    address: "67 Fajr Avenue, Leeds",
    date: "2026-03-08",
    purpose: "general",
    createdAt: "2026-03-08T11:00:00Z",
  },
  {
    id: "6",
    donorName: "Zainab Mirza",
    amount: 1500,
    address: "3 Masjid Close, Tower Hamlets",
    date: "2026-03-10",
    purpose: "ramadan",
    createdAt: "2026-03-10T16:00:00Z",
  },
  {
    id: "7",
    donorName: "Yusuf Ibrahim",
    amount: 200,
    address: "15 Medina Lane, Luton",
    date: "2026-02-28",
    purpose: "friday",
    createdAt: "2026-02-28T13:00:00Z",
  },
  {
    id: "8",
    donorName: "Khadija Rahman",
    amount: 800,
    address: "9 Salaam Place, Leicester",
    date: "2026-02-25",
    purpose: "general",
    createdAt: "2026-02-25T15:00:00Z",
  },
];

const SEED_RAMADAN: RamadanDonation[] = [
  {
    id: "1",
    name: "Bilal Chaudhry",
    amount: 2000,
    address: "34 Ramadan Street, Birmingham",
    date: "2026-03-01",
    createdAt: "2026-03-01T08:00:00Z",
  },
  {
    id: "2",
    name: "Ruqayyah Siddiqui",
    amount: 1500,
    address: "78 Iftar Road, Manchester",
    date: "2026-03-02",
    createdAt: "2026-03-02T10:00:00Z",
  },
  {
    id: "3",
    name: "Hamza Qureshi",
    amount: 500,
    address: "12 Suhoor Lane, London",
    date: "2026-03-03",
    createdAt: "2026-03-03T09:00:00Z",
  },
  {
    id: "4",
    name: "Maryam Ali",
    amount: 3000,
    address: "5 Laylat Al-Qadr Ave, Bradford",
    date: "2026-03-04",
    createdAt: "2026-03-04T11:00:00Z",
  },
  {
    id: "5",
    name: "Tariq Mahmood",
    amount: 750,
    address: "29 Tarawih Close, Leicester",
    date: "2026-03-05",
    createdAt: "2026-03-05T14:00:00Z",
  },
];

const SEED_BILLS: Bill[] = [
  {
    id: "1",
    title: "Electricity Bill – March",
    amount: 450,
    description: "Monthly electricity charges for the Masjid",
    date: "2026-03-01",
    createdAt: "2026-03-01T09:00:00Z",
  },
  {
    id: "2",
    title: "Water & Sewerage",
    amount: 120,
    description: "Quarterly water charges",
    date: "2026-03-05",
    createdAt: "2026-03-05T10:00:00Z",
  },
  {
    id: "3",
    title: "Cleaning Supplies",
    amount: 85,
    description: "Monthly cleaning materials and supplies",
    date: "2026-03-07",
    createdAt: "2026-03-07T11:00:00Z",
  },
  {
    id: "4",
    title: "Sound System Repair",
    amount: 320,
    description: "Repair and maintenance of PA system",
    date: "2026-03-09",
    createdAt: "2026-03-09T14:00:00Z",
  },
];

const SEED_EVENTS: Event[] = [
  {
    id: "1",
    title: "Ramadan Night Program",
    date: "2026-03-15",
    time: "21:00",
    description:
      "A blessed evening of Quran recitation, duas, and community iftar. All families welcome.",
    createdAt: "2026-03-01T10:00:00Z",
  },
  {
    id: "2",
    title: "Jumma Al-Wida Special Lecture",
    date: "2026-03-28",
    time: "13:00",
    description:
      "Special Friday lecture on the last Friday of Ramadan with Sheikh Abdul Karim.",
    createdAt: "2026-03-05T10:00:00Z",
  },
  {
    id: "3",
    title: "Eid Celebration 2026",
    date: "2026-04-01",
    time: "08:00",
    description:
      "Community Eid prayer and grand celebration – all welcome. Breakfast will be served.",
    createdAt: "2026-03-10T10:00:00Z",
  },
  {
    id: "4",
    title: "Islamic Finance Workshop",
    date: "2026-04-10",
    time: "18:30",
    description:
      "Learn about halal investments, zakat calculations, and ethical money management.",
    createdAt: "2026-03-11T10:00:00Z",
  },
];

// ─── Storage helpers ──────────────────────────────────────────────────────────

function getItem<T>(key: string, seed: T[]): T[] {
  if (typeof window === "undefined") return seed;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as T[];
  } catch {
    return seed;
  }
}

function setItem<T>(key: string, data: T[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(data));
}

// ─── Donations ────────────────────────────────────────────────────────────────

export const getDonations = (): Donation[] =>
  getItem("masjid_donations", SEED_DONATIONS);

export const addDonation = (
  donation: Omit<Donation, "id" | "createdAt">,
): Donation => {
  const donations = getDonations();
  const newDonation: Donation = {
    ...donation,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  setItem("masjid_donations", [newDonation, ...donations]);
  return newDonation;
};

export const deleteDonation = (id: string): void => {
  const donations = getDonations().filter((d) => d.id !== id);
  setItem("masjid_donations", donations);
};

// ─── Ramadan ──────────────────────────────────────────────────────────────────

export const getRamadanDonations = (): RamadanDonation[] =>
  getItem("masjid_ramadan", SEED_RAMADAN);

export const addRamadanDonation = (
  d: Omit<RamadanDonation, "id" | "createdAt">,
): RamadanDonation => {
  const list = getRamadanDonations();
  const newItem: RamadanDonation = {
    ...d,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  setItem("masjid_ramadan", [newItem, ...list]);
  return newItem;
};

export const deleteRamadanDonation = (id: string): void => {
  const list = getRamadanDonations().filter((d) => d.id !== id);
  setItem("masjid_ramadan", list);
};

// ─── Bills ────────────────────────────────────────────────────────────────────

export const getBills = (): Bill[] => getItem("masjid_bills", SEED_BILLS);

export const addBill = (bill: Omit<Bill, "id" | "createdAt">): Bill => {
  const bills = getBills();
  const newBill: Bill = {
    ...bill,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  setItem("masjid_bills", [newBill, ...bills]);
  return newBill;
};

export const deleteBill = (id: string): void => {
  const bills = getBills().filter((b) => b.id !== id);
  setItem("masjid_bills", bills);
};

// ─── Events ───────────────────────────────────────────────────────────────────

export const getEvents = (): Event[] => getItem("masjid_events", SEED_EVENTS);

export const addEvent = (event: Omit<Event, "id" | "createdAt">): Event => {
  const events = getEvents();
  const newEvent: Event = {
    ...event,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  setItem("masjid_events", [newEvent, ...events]);
  return newEvent;
};

export const deleteEvent = (id: string): void => {
  const events = getEvents().filter((e) => e.id !== id);
  setItem("masjid_events", events);
};

// ─── Auth ─────────────────────────────────────────────────────────────────────

export const isAuthenticated = (): boolean => {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("masjid_auth") === "true";
};

export const login = (email: string, password: string): boolean => {
  // Demo credentials
  if (email === "admin@masjid.com" && password === "admin123") {
    localStorage.setItem("masjid_auth", "true");
    localStorage.setItem(
      "masjid_user",
      JSON.stringify({ name: "Admin", email }),
    );
    return true;
  }
  return false;
};

export const logout = (): void => {
  localStorage.removeItem("masjid_auth");
  localStorage.removeItem("masjid_user");
};

// ─── Utils ────────────────────────────────────────────────────────────────────

export const formatCurrency = (amount: number): string =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(
    amount,
  );

export const formatDate = (date: string): string =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));

export const getPurposeBadgeClass = (purpose: Donation["purpose"]): string => {
  const map: Record<Donation["purpose"], string> = {
    general: "badge-green",
    ramadan: "badge-gold",
    friday: "badge-blue",
    special: "badge-purple",
  };
  return map[purpose];
};

export const getPurposeLabel = (purpose: Donation["purpose"]): string => {
  const map: Record<Donation["purpose"], string> = {
    general: "General",
    ramadan: "Ramadan",
    friday: "Jumu'ah",
    special: "Special Event",
  };
  return map[purpose];
};

// ─── Prayer Timings ───────────────────────────────────────────────────────────

const DEFAULT_PRAYER_TIMINGS: PrayerTimings = {
  fajr: "05:15",
  dhuhr: "13:00",
  asr: "16:30",
  maghrib: "19:45",
  isha: "21:30",
  jummuah: "13:15",
  updatedAt: new Date().toISOString(),
};

export const getPrayerTimings = (): PrayerTimings => {
  if (typeof window === "undefined") return DEFAULT_PRAYER_TIMINGS;
  try {
    const raw = localStorage.getItem("masjid_prayer_timings");
    if (!raw) return DEFAULT_PRAYER_TIMINGS;
    return JSON.parse(raw) as PrayerTimings;
  } catch {
    return DEFAULT_PRAYER_TIMINGS;
  }
};

export const setPrayerTimings = (
  timings: Omit<PrayerTimings, "updatedAt">,
): PrayerTimings => {
  const updated: PrayerTimings = {
    ...timings,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    localStorage.setItem("masjid_prayer_timings", JSON.stringify(updated));
  }
  return updated;
};

// ─── Masjid Config ────────────────────────────────────────────────────────────

const DEFAULT_MASJID_CONFIG: MasjidConfig = {
  name: "Al-Noor Masjid",
  address: "123 Islamic Road, London, UK",
  phone: "+44 20 1234 5678",
  about:
    "Al-Noor Masjid is a welcoming community mosque serving families across the area. We offer daily prayers, Jumu'ah services, Islamic education, and community support.",
  lat: "51.5074",
  lng: "-0.1278",
  googleMapsEmbedUrl: "",
};

export const getMasjidConfig = (): MasjidConfig => {
  if (typeof window === "undefined") return DEFAULT_MASJID_CONFIG;
  try {
    const raw = localStorage.getItem("masjid_config");
    if (!raw) return DEFAULT_MASJID_CONFIG;
    return JSON.parse(raw) as MasjidConfig;
  } catch {
    return DEFAULT_MASJID_CONFIG;
  }
};

export const setMasjidConfig = (config: MasjidConfig): void => {
  if (typeof window !== "undefined") {
    localStorage.setItem("masjid_config", JSON.stringify(config));
  }
};
