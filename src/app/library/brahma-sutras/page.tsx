import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { brahmaSutrasNote } from "@/content/library-catalog";

export const metadata: Metadata = { title: "Brahma Sutras" };

export default function BrahmaSutrasPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Library"
        title="Brahma Sutras"
        sanskrit="ब्रह्मसूत्राणि"
        lead="The nyaya-prasthana of Vedanta — a terse set of aphorisms attributed to Badarayana that systematizes the Upanishads' teaching. Read about its role in Vedanta on the Foundations page."
      />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="border-border bg-surface rounded-xl border p-8 text-center">
          <p className="font-devanagari text-accent-strong text-2xl">शीघ्रमेव</p>
          <p className="font-serif-reading text-foreground mt-2 text-lg">Coming soon</p>
          <p className="text-foreground-muted mt-3 text-sm leading-relaxed">{brahmaSutrasNote}</p>
          <p className="mt-6 text-sm">
            <Link href="/learn/foundations">Read about the Brahma Sutras&apos; role</Link> in the
            meantime, in Foundations.
          </p>
        </div>
      </div>
    </div>
  );
}
