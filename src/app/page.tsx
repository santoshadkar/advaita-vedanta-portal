import Image from "next/image";
import Link from "next/link";
import heroImage from "../../public/images/guru-teaching-hero.jpg";

export default function Home() {
  return (
    <div>
      <section className="border-border relative overflow-hidden border-b">
        <Image
          src={heroImage}
          alt="A teacher seated beneath a banyan tree, instructing students gathered around him in a courtyard"
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1208]/80 via-[#1a1208]/70 to-[#1a1208]/85" />
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <p className="font-devanagari text-accent-strong text-4xl">ॐ तत् सत्</p>
          <h1 className="font-serif-reading mt-6 text-4xl font-semibold text-white sm:text-5xl">
            Advaita Vedanta
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
            Advaita Vedanta is a school of Indian philosophy, rooted in the Upanishads, that holds
            the innermost Self (Atman) and the ultimate reality (Brahman) to be one and the same —
            not similar, not connected, but non-different — and treats the apparent separateness of
            self and world as a case of mistaken identity to be corrected by knowledge, not belief.
            This site is a structured path into that teaching: a course of study from first
            principles through advanced ideas, alongside a library of the primary Sanskrit texts it
            is built on, presented in the original Devanagari, in transliteration, and in English.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/learn/foundations"
              className="bg-accent hover:bg-accent-strong rounded-lg px-6 py-3 text-sm font-medium text-white no-underline"
            >
              Start with the Foundations
            </Link>
            <Link
              href="/library"
              className="rounded-lg border border-white/40 bg-white/10 px-6 py-3 text-sm font-medium text-white no-underline backdrop-blur-sm hover:bg-white/20"
            >
              Browse the Library
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <PathCard
            href="/learn"
            title="Learn"
            sanskrit="अध्ययन"
            description="A three-level course — Foundations, Intermediate, Advanced — moving from basic vocabulary to Shankaracharya's specific arguments."
          />
          <PathCard
            href="/library"
            title="Library"
            sanskrit="ग्रन्थालय"
            description="Primary texts — Upanishads, the Bhagavad Gita, Brahma Sutras, and Advaita works — in Devanagari, transliteration, and English."
          />
          <PathCard
            href="/ask"
            title="Ask"
            sanskrit="प्रश्न"
            description="A study assistant grounded in this site's own content, for questions that come up as you read."
          />
        </div>
      </section>

      <section className="border-border bg-surface border-t">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            Where to begin
          </h2>
          <p className="text-foreground-muted mt-4 leading-relaxed">
            If you are new to Vedanta, start with <Link href="/learn/foundations">Foundations</Link>
            , which introduces the three prasthanas (Upanishads, Bhagavad Gita, Brahma Sutras) and
            the core vocabulary used throughout the site. If a term is unfamiliar at any point, the{" "}
            <Link href="/glossary">Glossary</Link> is searchable and linked from wherever that term
            appears. Once a concept is introduced, its source text is usually one click away in the{" "}
            <Link href="/library">Library</Link> — for example, the discussion of the Self in
            Foundations links directly to the Isha Upanishad and Chapter 2 of the Bhagavad Gita.
          </p>
        </div>
      </section>
    </div>
  );
}

function PathCard({
  href,
  title,
  sanskrit,
  description,
}: {
  href: string;
  title: string;
  sanskrit: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="border-border bg-surface hover:border-accent block rounded-xl border p-6 no-underline transition hover:shadow-md"
    >
      <div className="flex items-baseline justify-between">
        <h3 className="font-serif-reading text-foreground text-xl font-semibold">{title}</h3>
        <span className="font-devanagari text-accent text-lg">{sanskrit}</span>
      </div>
      <p className="text-foreground-muted mt-3 text-sm leading-relaxed">{description}</p>
    </Link>
  );
}
