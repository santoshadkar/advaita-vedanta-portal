import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import VerseBlock from "@/components/VerseBlock";
import { getTextBySlug } from "@/content/texts";
import { upanishadCatalog } from "@/content/library-catalog";

export function generateStaticParams() {
  return upanishadCatalog.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const catalogEntry = upanishadCatalog.find((u) => u.slug === slug);
  return { title: catalogEntry?.title ?? "Upanishad" };
}

export default async function UpanishadPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const catalogEntry = upanishadCatalog.find((u) => u.slug === slug);
  if (!catalogEntry) notFound();

  const text = getTextBySlug(slug);

  if (!text) {
    return (
      <div>
        <PageHeader
          eyebrow="Library · Upanishads"
          title={catalogEntry.title}
          sanskrit={catalogEntry.sanskrit}
        />
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <p className="text-foreground-muted">
            This text has not been added to the Library yet. See{" "}
            <Link href="/library/upanishads">Upanishads</Link> for what is currently available.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader eyebrow="Library · Upanishads" title={text.title} sanskrit={text.sanskritTitle} />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <p className="text-foreground-muted leading-relaxed">{text.summary}</p>
        <p className="border-border bg-surface text-foreground-muted mt-4 rounded-lg border p-3 text-xs">
          English translation: {text.translator}, <em>{text.translationSource}</em>,{" "}
          {text.translationYear} (public domain). {text.sanskritSource}. Full provenance on{" "}
          <Link href="/sources">Sources &amp; Attribution</Link>.
        </p>
        <div className="mt-10">
          {text.verses.map((v) => (
            <VerseBlock key={v.number} verse={v} />
          ))}
        </div>
      </div>
    </div>
  );
}
