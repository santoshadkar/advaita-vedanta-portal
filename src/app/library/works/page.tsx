import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { worksCatalog } from "@/content/library-catalog";

export const metadata: Metadata = { title: "Advaita Works" };

export default function WorksPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Library"
        title="Advaita Works"
        sanskrit="अद्वैतग्रन्थाः"
        lead="Shankaracharya's independent treatises, written to make the Brahma Sutra commentary's arguments accessible to students. Not yet added to the Library in full — listed here so the intended scope is clear."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <ul className="divide-border border-border bg-surface divide-y rounded-xl border">
          {worksCatalog.map((w) => (
            <li key={w.slug} className="flex items-center justify-between gap-4 p-4">
              <div>
                <span className="font-devanagari text-accent-strong mr-3 text-lg">
                  {w.sanskrit}
                </span>
                <span className="font-serif-reading text-foreground">{w.title}</span>
                {w.note && <span className="text-foreground-muted ml-2 text-xs">— {w.note}</span>}
              </div>
              <span className="border-border text-foreground-muted shrink-0 rounded-full border px-4 py-1.5 text-xs">
                Coming soon
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
