export type CatalogEntry = {
  slug: string;
  title: string;
  sanskrit: string;
  note?: string;
  available: boolean;
};

export const upanishadCatalog: CatalogEntry[] = [
  { slug: "isha-upanishad", title: "Isha Upanishad", sanskrit: "ईशोपनिषद्", available: true },
  { slug: "kena-upanishad", title: "Kena Upanishad", sanskrit: "केनोपनिषद्", available: false },
  { slug: "katha-upanishad", title: "Katha Upanishad", sanskrit: "कठोपनिषद्", available: false },
  {
    slug: "prashna-upanishad",
    title: "Prashna Upanishad",
    sanskrit: "प्रश्नोपनिषद्",
    available: false,
  },
  {
    slug: "mundaka-upanishad",
    title: "Mundaka Upanishad",
    sanskrit: "मुण्डकोपनिषद्",
    available: false,
  },
  {
    slug: "mandukya-upanishad",
    title: "Mandukya Upanishad",
    sanskrit: "माण्डूक्योपनिषद्",
    available: false,
  },
  {
    slug: "taittiriya-upanishad",
    title: "Taittiriya Upanishad",
    sanskrit: "तैत्तिरीयोपनिषद्",
    available: false,
  },
  {
    slug: "aitareya-upanishad",
    title: "Aitareya Upanishad",
    sanskrit: "ऐतरेयोपनिषद्",
    available: false,
  },
  {
    slug: "chandogya-upanishad",
    title: "Chandogya Upanishad",
    sanskrit: "छान्दोग्योपनिषद्",
    available: false,
  },
  {
    slug: "brihadaranyaka-upanishad",
    title: "Brihadaranyaka Upanishad",
    sanskrit: "बृहदारण्यकोपनिषद्",
    available: false,
  },
  {
    slug: "svetasvatara-upanishad",
    title: "Svetasvatara Upanishad",
    sanskrit: "श्वेताश्वतरोपनिषद्",
    available: false,
  },
];

export const gitaCatalog: CatalogEntry[] = [
  {
    slug: "gita-chapter-1",
    title: "Chapter 1 — The Despondency of Arjuna",
    sanskrit: "अर्जुनविषादयोगः",
    available: true,
  },
  {
    slug: "gita-chapter-2",
    title: "Chapter 2 — Sankhya Yoga",
    sanskrit: "साङ्ख्ययोगः",
    available: true,
  },
  {
    slug: "gita-chapter-3",
    title: "Chapter 3 — Karma Yoga",
    sanskrit: "कर्मयोगः",
    available: true,
  },
  {
    slug: "gita-chapter-4",
    title: "Chapter 4 — The Yoga of Wisdom",
    sanskrit: "ज्ञानविभागयोगः",
    available: true,
  },
  {
    slug: "gita-chapter-5",
    title: "Chapter 5 — The Yoga of Renunciation of Action",
    sanskrit: "संन्यासयोगः",
    available: true,
  },
  {
    slug: "gita-chapter-6",
    title: "Chapter 6 — The Yoga of Self-Subdual",
    sanskrit: "अध्यात्मयोगः",
    available: true,
  },
  {
    slug: "gita-chapter-7",
    title: "Chapter 7 — The Yoga of Discriminative Knowledge",
    sanskrit: "ज्ञानविज्ञानयोगः",
    available: true,
  },
  {
    slug: "gita-chapter-8",
    title: "Chapter 8 — The Yoga of the Indestructible Supreme Eternal",
    sanskrit: "अक्षरब्रह्मयोगः",
    available: true,
  },
  {
    slug: "gita-chapter-9",
    title: "Chapter 9 — The Yoga of the Kingly Science and the Kingly Secret",
    sanskrit: "राजविद्याराजगुह्ययोगः",
    available: true,
  },
  {
    slug: "gita-chapter-10",
    title: "Chapter 10 — The Yoga of Sovereignty",
    sanskrit: "विभूतियोगः",
    available: true,
  },
  {
    slug: "gita-chapter-11",
    title: "Chapter 11 — The Yoga of the Vision of the Universal Form",
    sanskrit: "विश्वरूपदर्शनयोगः",
    available: true,
  },
  {
    slug: "gita-chapter-12",
    title: "Chapter 12 — The Yoga of Devotion",
    sanskrit: "भक्तियोगः",
    available: true,
  },
  {
    slug: "gita-chapter-13",
    title: "Chapter 13 — The Field and the Knower of the Field",
    sanskrit: "क्षेत्रक्षेत्रज्ञविभागयोगः",
    available: true,
  },
  {
    slug: "gita-chapter-14",
    title: "Chapter 14 — Separation from the Three Qualities",
    sanskrit: "गुणत्रयविभागयोगः",
    available: true,
  },
  {
    slug: "gita-chapter-15",
    title: "Chapter 15 — The Yoga of Attaining the Supreme Spirit",
    sanskrit: "पुरुषोत्तमयोगः",
    available: true,
  },
  {
    slug: "gita-chapter-16",
    title: "Chapter 16 — The Divine and the Demoniacal",
    sanskrit: "दैवासुरसम्पद्विभागयोगः",
    available: true,
  },
  {
    slug: "gita-chapter-17",
    title: "Chapter 17 — The Division of Threefold Faith",
    sanskrit: "श्रद्धात्रयविभागयोगः",
    available: true,
  },
  {
    slug: "gita-chapter-18",
    title: "Chapter 18 — The Yoga of Liberation by Renunciation",
    sanskrit: "मोक्षसंन्यासयोगः",
    available: true,
  },
];

export const worksCatalog: CatalogEntry[] = [
  {
    slug: "vivekachudamani",
    title: "Vivekachudamani",
    sanskrit: "विवेकचूडामणि",
    note: "attributed to Adi Shankaracharya",
    available: false,
  },
  {
    slug: "atma-bodha",
    title: "Atma Bodha",
    sanskrit: "आत्मबोधः",
    note: "attributed to Adi Shankaracharya",
    available: false,
  },
  {
    slug: "upadesha-sahasri",
    title: "Upadesha Sahasri",
    sanskrit: "उपदेशसाहस्री",
    note: "Adi Shankaracharya's only prose work of undisputed authenticity",
    available: false,
  },
];

export const brahmaSutrasNote =
  "The Brahma Sutras (ब्रह्मसूत्राणि), attributed to Badarayana, are next on the list to add to the Library in full, alongside Shankaracharya's commentary on them.";
