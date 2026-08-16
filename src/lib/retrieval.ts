// Minimal in-memory BM25 keyword retrieval over the site's own content.
//
// Tradeoff, documented per the project brief: an embeddings + vector-store
// pipeline (pgvector, a hosted vector DB, etc.) would retrieve on semantic
// similarity rather than shared words, which handles paraphrase and synonymy
// better. For a v1 corpus this size (a few hundred short chunks drawn from
// this site's own glossary, verses, and prose), BM25 over the raw text is
// simple, needs no extra infrastructure or embedding API calls, costs
// nothing to keep in sync, and is fast enough to run per-request in a
// serverless function. It is the right tradeoff until the corpus grows large
// enough, or query phrasing varied enough, that keyword overlap alone starts
// missing relevant chunks.

import { ragIndex, type Chunk } from "@/content/rag-index";

const STOPWORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "being",
  "and",
  "or",
  "but",
  "of",
  "to",
  "in",
  "on",
  "for",
  "with",
  "as",
  "by",
  "at",
  "from",
  "that",
  "this",
  "these",
  "those",
  "it",
  "its",
  "what",
  "which",
  "who",
  "whom",
  "how",
  "why",
  "does",
  "do",
  "did",
  "can",
  "could",
  "would",
  "should",
  "will",
  "shall",
  "not",
  "no",
  "so",
  "if",
  "than",
  "then",
  "i",
  "you",
  "he",
  "she",
  "they",
  "we",
  "me",
  "him",
  "her",
  "them",
  "us",
  "my",
  "your",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

type IndexedChunk = {
  chunk: Chunk;
  tokens: string[];
  termFreq: Map<string, number>;
  length: number;
};

class BM25Index {
  private indexed: IndexedChunk[] = [];
  private docFreq = new Map<string, number>();
  private avgLength = 0;
  private readonly k1 = 1.5;
  private readonly b = 0.75;

  constructor(chunks: Chunk[]) {
    for (const chunk of chunks) {
      const tokens = tokenize(chunk.text + " " + chunk.title);
      const termFreq = new Map<string, number>();
      for (const t of tokens) termFreq.set(t, (termFreq.get(t) ?? 0) + 1);
      for (const t of termFreq.keys()) this.docFreq.set(t, (this.docFreq.get(t) ?? 0) + 1);
      this.indexed.push({ chunk, tokens, termFreq, length: tokens.length });
    }
    const totalLength = this.indexed.reduce((sum, d) => sum + d.length, 0);
    this.avgLength = totalLength / Math.max(1, this.indexed.length);
  }

  search(query: string, topK: number): { chunk: Chunk; score: number }[] {
    const queryTerms = tokenize(query);
    if (queryTerms.length === 0) return [];
    const N = this.indexed.length;

    const scored = this.indexed.map((doc) => {
      let score = 0;
      for (const term of queryTerms) {
        const df = this.docFreq.get(term);
        if (!df) continue;
        const tf = doc.termFreq.get(term) ?? 0;
        if (tf === 0) continue;
        const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        const denom = tf + this.k1 * (1 - this.b + (this.b * doc.length) / this.avgLength);
        score += idf * ((tf * (this.k1 + 1)) / denom);
      }
      return { chunk: doc.chunk, score };
    });

    return scored
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);
  }
}

let cachedIndex: BM25Index | null = null;

export function retrieve(query: string, topK = 6): { chunk: Chunk; score: number }[] {
  if (!cachedIndex) {
    cachedIndex = new BM25Index(ragIndex);
  }
  return cachedIndex.search(query, topK);
}
