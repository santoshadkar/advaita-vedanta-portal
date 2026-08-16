import { ishaUpanishad } from "./isha-upanishad";
import { gitaChapter1 } from "./gita-chapter-1";
import { gitaChapter2 } from "./gita-chapter-2";
import { gitaChapter3 } from "./gita-chapter-3";
import { gitaChapter4 } from "./gita-chapter-4";
import { gitaChapter5 } from "./gita-chapter-5";
import { gitaChapter6 } from "./gita-chapter-6";
import { gitaChapter7 } from "./gita-chapter-7";
import { gitaChapter8 } from "./gita-chapter-8";
import { gitaChapter9 } from "./gita-chapter-9";
import { gitaChapter10 } from "./gita-chapter-10";
import { gitaChapter11 } from "./gita-chapter-11";
import { gitaChapter12 } from "./gita-chapter-12";
import { gitaChapter13 } from "./gita-chapter-13";
import { gitaChapter14 } from "./gita-chapter-14";
import { gitaChapter15 } from "./gita-chapter-15";
import { gitaChapter16 } from "./gita-chapter-16";
import { gitaChapter17 } from "./gita-chapter-17";
import { gitaChapter18 } from "./gita-chapter-18";
import type { LibraryText } from "@/lib/library-types";

export const allTexts: LibraryText[] = [
  ishaUpanishad,
  gitaChapter1,
  gitaChapter2,
  gitaChapter3,
  gitaChapter4,
  gitaChapter5,
  gitaChapter6,
  gitaChapter7,
  gitaChapter8,
  gitaChapter9,
  gitaChapter10,
  gitaChapter11,
  gitaChapter12,
  gitaChapter13,
  gitaChapter14,
  gitaChapter15,
  gitaChapter16,
  gitaChapter17,
  gitaChapter18,
];

export function getTextBySlug(slug: string): LibraryText | undefined {
  return allTexts.find((t) => t.slug === slug);
}

export {
  ishaUpanishad,
  gitaChapter1,
  gitaChapter2,
  gitaChapter3,
  gitaChapter4,
  gitaChapter5,
  gitaChapter6,
  gitaChapter7,
  gitaChapter8,
  gitaChapter9,
  gitaChapter10,
  gitaChapter11,
  gitaChapter12,
  gitaChapter13,
  gitaChapter14,
  gitaChapter15,
  gitaChapter16,
  gitaChapter17,
  gitaChapter18,
};
