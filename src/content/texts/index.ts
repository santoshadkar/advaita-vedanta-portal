import { ishaUpanishad } from "./isha-upanishad";
import { gitaChapter1 } from "./gita-chapter-1";
import { gitaChapter2 } from "./gita-chapter-2";
import type { LibraryText } from "@/lib/library-types";

export const allTexts: LibraryText[] = [ishaUpanishad, gitaChapter1, gitaChapter2];

export function getTextBySlug(slug: string): LibraryText | undefined {
  return allTexts.find((t) => t.slug === slug);
}

export { ishaUpanishad, gitaChapter1, gitaChapter2 };
