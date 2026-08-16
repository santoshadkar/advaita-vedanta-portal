"use client";

import { useMemo, useState } from "react";
import { glossary } from "@/content/glossary";
import { devanagariToIAST } from "@/lib/transliterate";

const levelLabels: Record<string, string> = {
  foundations: "Foundations",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export default function GlossaryClient() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term));
    if (!q) return sorted;
    return sorted.filter(
      (e) =>
        e.term.toLowerCase().includes(q) ||
        e.definition.toLowerCase().includes(q) ||
        e.devanagari.includes(q) ||
        devanagariToIAST(e.devanagari).toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div>
      <div className="border-border bg-background/95 sticky top-[57px] z-30 border-b py-4 backdrop-blur">
        <label htmlFor="glossary-search" className="sr-only">
          Search the glossary
        </label>
        <input
          id="glossary-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search terms — e.g. “maya”, “self”, “liberation”…"
          className="border-border bg-surface text-foreground placeholder:text-foreground-muted w-full rounded-lg border px-4 py-2.5 text-base focus:outline-none"
        />
        <p className="text-foreground-muted mt-2 text-xs">
          {filtered.length} of {glossary.length} terms
        </p>
      </div>

      <dl className="mt-6 space-y-8">
        {filtered.map((entry) => (
          <div
            key={entry.slug}
            id={entry.slug}
            className="border-border scroll-mt-32 border-b pb-8"
          >
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <dt className="font-serif-reading text-foreground text-xl font-semibold">
                {entry.term}
              </dt>
              <span className="font-devanagari text-accent-strong text-lg">{entry.devanagari}</span>
              <span className="font-serif-reading text-foreground-muted text-sm italic">
                {devanagariToIAST(entry.devanagari)}
              </span>
              <span className="border-border text-foreground-muted ml-auto rounded-full border px-2 py-0.5 text-xs">
                {levelLabels[entry.level]}
              </span>
            </div>
            <dd className="text-foreground mt-2 leading-relaxed">{entry.definition}</dd>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-foreground-muted">No terms match &ldquo;{query}&rdquo;.</p>
        )}
      </dl>
    </div>
  );
}
