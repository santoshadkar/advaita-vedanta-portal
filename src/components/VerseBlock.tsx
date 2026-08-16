import { devanagariToIAST } from "@/lib/transliterate";
import type { Verse } from "@/lib/library-types";

export default function VerseBlock({ verse }: { verse: Verse }) {
  return (
    <div
      id={`verse-${verse.number}`}
      className="border-border scroll-mt-24 border-b py-6 last:border-0"
    >
      <div className="text-foreground-muted mb-2 text-xs font-medium tracking-wide">
        Verse {verse.number}
      </div>
      <p className="font-devanagari text-foreground text-xl leading-relaxed sm:text-2xl">
        {verse.devanagari}
      </p>
      <p className="font-serif-reading text-accent-strong mt-2 text-base leading-relaxed italic">
        {devanagariToIAST(verse.devanagari)}
      </p>
      <p className="font-serif-reading text-foreground mt-3 leading-relaxed">{verse.english}</p>
    </div>
  );
}
