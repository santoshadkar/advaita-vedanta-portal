import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div>
      <PageHeader eyebrow="About" title="About this site" sanskrit="परिचयः" />
      <article className="text-foreground mx-auto max-w-3xl space-y-6 px-4 py-12 leading-relaxed sm:px-6">
        <p>
          This site is a structured, source-grounded introduction to Advaita Vedanta: a{" "}
          <Link href="/learn">learning path</Link> from first principles through advanced study, and
          a <Link href="/library">library</Link> of the primary Sanskrit texts that path is built
          on, presented in Devanagari, IAST transliteration, and English.
        </p>
        <p>
          It is a work in progress. The Learn section and Glossary are complete for the levels
          published so far; the Library currently has the Isha Upanishad and the first two chapters
          of the Bhagavad Gita fully populated as a working example of the site's pattern, with the
          remaining Upanishads, Gita chapters, the Brahma Sutras, and Shankaracharya's independent
          works to follow.
        </p>
        <p>
          The explanatory content in the Learn section and Glossary is original writing produced for
          this site, not copied or paraphrased from any existing textbook or website. Primary texts
          are presented using verified public-domain translations, cited on every text page, with
          full provenance on the <Link href="/sources">Sources &amp; Attribution</Link> page.
        </p>
        <p>
          The <Link href="/ask">Ask</Link> feature is a retrieval-augmented assistant that answers
          questions using this site's own content — it is instructed to say when something isn't
          covered here rather than invent philosophy or misattribute quotations, but it is a study
          aid, not a teacher or a substitute for the guru-shishya relationship discussed on{" "}
          <Link href="/teachers">Teachers &amp; Lineage</Link>.
        </p>
      </article>
    </div>
  );
}
