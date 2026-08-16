import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Library" };

const sections = [
  {
    href: "/library/upanishads",
    title: "Upanishads",
    sanskrit: "उपनिषदः",
    description:
      "The eleven principal Upanishads. The Isha Upanishad is fully populated as a working example.",
  },
  {
    href: "/library/gita",
    title: "Bhagavad Gita",
    sanskrit: "भगवद्गीता",
    description:
      "All eighteen chapters listed; Chapters 1 and 2 are fully populated, verse by verse.",
  },
  {
    href: "/library/brahma-sutras",
    title: "Brahma Sutras",
    sanskrit: "ब्रह्मसूत्राणि",
    description: "Badarayana's systematic aphorisms reconciling the Upanishads. Coming soon.",
  },
  {
    href: "/library/works",
    title: "Advaita Works",
    sanskrit: "अद्वैतग्रन्थाः",
    description:
      "Shankaracharya's independent treatises — Vivekachudamani, Atma Bodha, Upadesha Sahasri. Coming soon.",
  },
];

export default function LibraryPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Library"
        title="Primary texts"
        sanskrit="ग्रन्थालय"
        lead="Sanskrit source texts are ancient and in the public domain. Each text here is presented in Devanagari, IAST transliteration, and an English translation drawn from a verified public-domain edition, cited on the page. See Sources & Attribution for full provenance."
      />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2">
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="border-border bg-surface hover:border-accent block rounded-xl border p-6 no-underline transition hover:shadow-md"
            >
              <div className="flex items-baseline justify-between">
                <h2 className="font-serif-reading text-foreground text-xl font-semibold">
                  {s.title}
                </h2>
                <span className="font-devanagari text-accent text-lg">{s.sanskrit}</span>
              </div>
              <p className="text-foreground-muted mt-3 text-sm leading-relaxed">{s.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
