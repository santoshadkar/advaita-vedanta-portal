export type Verse = {
  number: string;
  devanagari: string;
  english: string;
};

export type LibraryText = {
  slug: string;
  title: string;
  sanskritTitle: string;
  category: "upanishad" | "gita" | "brahma-sutra" | "work";
  summary: string;
  translator: string;
  translationSource: string;
  translationYear: number;
  sanskritSource: string;
  verses: Verse[];
};
