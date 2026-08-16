import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import VerseBlock from "@/components/VerseBlock";
import { getTextBySlug } from "@/content/texts";
import { gitaCatalog } from "@/content/library-catalog";

export function generateStaticParams() {
  return gitaCatalog.map((c) => ({ chapter: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chapter: string }>;
}): Promise<Metadata> {
  const { chapter } = await params;
  const catalogEntry = gitaCatalog.find((c) => c.slug === chapter);
  return { title: catalogEntry?.title ?? "Bhagavad Gita" };
}

export default async function GitaChapterPage({
  params,
}: {
  params: Promise<{ chapter: string }>;
}) {
  const { chapter } = await params;
  const catalogEntry = gitaCatalog.find((c) => c.slug === chapter);
  if (!catalogEntry) notFound();

  const text = getTextBySlug(chapter);

  if (!text) {
    return (
      <div>
        <PageHeader
          eyebrow="Library · Bhagavad Gita"
          title={catalogEntry.title}
          sanskrit={catalogEntry.sanskrit}
        />
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <p className="text-foreground-muted">
            This chapter has not been added to the Library yet. See{" "}
            <Link href="/library/gita">Bhagavad Gita</Link> for what is currently available.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Library · Bhagavad Gita"
        title={text.title}
        sanskrit={text.sanskritTitle}
      />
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
