import { glossary } from "./glossary";
import { allTexts } from "./texts";
import { narrativeChunks } from "./rag-narrative-chunks";

export type Chunk = {
  id: string;
  title: string;
  url: string;
  text: string;
};

function buildIndex(): Chunk[] {
  const chunks: Chunk[] = [...narrativeChunks];

  for (const entry of glossary) {
    chunks.push({
      id: `glossary-${entry.slug}`,
      title: `Glossary — ${entry.term}`,
      url: `/glossary#${entry.slug}`,
      text: `${entry.term} (${entry.devanagari}): ${entry.definition}`,
    });
  }

  for (const text of allTexts) {
    const baseUrl =
      text.category === "gita" ? `/library/gita/${text.slug}` : `/library/upanishads/${text.slug}`;
    chunks.push({
      id: `text-${text.slug}-summary`,
      title: text.title,
      url: baseUrl,
      text: `${text.title}: ${text.summary}`,
    });
    for (const verse of text.verses) {
      chunks.push({
        id: `text-${text.slug}-v${verse.number}`,
        title: `${text.title}, verse ${verse.number}`,
        url: `${baseUrl}#verse-${verse.number}`,
        text: `${text.title}, verse ${verse.number}: ${verse.english}`,
      });
    }
  }

  return chunks;
}

export const ragIndex: Chunk[] = buildIndex();
