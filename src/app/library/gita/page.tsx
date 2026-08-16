import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { gitaCatalog } from "@/content/library-catalog";

export const metadata: Metadata = { title: "Bhagavad Gita" };

export default function GitaPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Library"
        title="Bhagavad Gita"
        sanskrit="भगवद्गीता"
        lead="All eighteen chapters (discourses) are listed below. Chapters 1 and 2 are fully populated, verse by verse, as a working example; the rest will be added over time."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <ul className="divide-border border-border bg-surface divide-y rounded-xl border">
          {gitaCatalog.map((c) => (
            <li key={c.slug} className="flex items-center justify-between gap-4 p-4">
              <div>
                <span className="font-devanagari text-accent-strong mr-3 text-lg">
                  {c.sanskrit}
                </span>
                <span className="font-serif-reading text-foreground">{c.title}</span>
              </div>
              {c.available ? (
                <Link
                  href={`/library/gita/${c.slug}`}
                  className="bg-accent hover:bg-accent-strong shrink-0 rounded-full px-4 py-1.5 text-xs font-medium text-white no-underline"
                >
                  Read
                </Link>
              ) : (
                <span className="border-border text-foreground-muted shrink-0 rounded-full border px-4 py-1.5 text-xs">
                  Coming soon
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
