import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Sources & Attribution" };

export default function SourcesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Sources & Attribution"
        title="Where this site's texts come from"
        sanskrit="प्रमाणसूची"
        lead="Full provenance for every primary text and translation currently on this site, so it can be checked independently."
      />
      <article className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6">
        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            Public-domain policy
          </h2>
          <div className="text-foreground-muted mt-4 space-y-3 leading-relaxed">
            <p>
              Sanskrit source texts — the Upanishads, the Bhagavad Gita, the Brahma Sutras,
              Shankaracharya's original Sanskrit works — are ancient and are in the public domain
              everywhere. English translations are a separate matter: only translations verified to
              be in the public domain are used, specifically translations published before 1930,
              which are public domain in the United States regardless of the translator's date of
              death.
            </p>
            <p>
              Explanatory content — everything in the Learn section, the Glossary definitions, and
              the summary paragraphs on Library text pages — is original writing produced for this
              site, not copied or paraphrased from any existing book or website.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            Isha Upanishad
          </h2>
          <dl className="text-foreground-muted mt-4 space-y-2 text-sm leading-relaxed">
            <div>
              <dt className="text-foreground inline font-medium">Devanagari source: </dt>
              <dd className="inline">
                sanskritdocuments.org, <em>Īśopaniṣad</em> (accessed 2026), cross-checked against
                the Sanskrit Wikisource edition of the same text.
              </dd>
            </div>
            <div>
              <dt className="text-foreground inline font-medium">IAST transliteration: </dt>
              <dd className="inline">
                Generated on this site from the Devanagari above by a mechanical,
                character-by-character transliteration function (source in{" "}
                <code>src/lib/transliterate.ts</code>), not independently sourced.
              </dd>
            </div>
            <div>
              <dt className="text-foreground inline font-medium">English translation: </dt>
              <dd className="inline">
                Max Müller, <em>The Upanishads, Part I</em>, Sacred Books of the East, vol. 1
                (Oxford: Clarendon Press, 1879) — public domain. Sourced from the Internet Sacred
                Text Archive (sacred-texts.com) transcription of this edition.
              </dd>
            </div>
          </dl>
        </section>

        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            Bhagavad Gita, Chapters 1–18
          </h2>
          <dl className="text-foreground-muted mt-4 space-y-2 text-sm leading-relaxed">
            <div>
              <dt className="text-foreground inline font-medium">Devanagari and English: </dt>
              <dd className="inline">
                Annie Besant,{" "}
                <em>
                  The Bhagavad-Gita, or The Lord&apos;s Song, with the text in Devanagari and an
                  English translation
                </em>
                , 4th ed. (Madras: G. A. Natesan &amp; Co., 1922) — public domain (published before
                1930). Both the Devanagari and the English translation are sourced from the
                Wikisource transcription of this edition, which prints them side by side per verse.
              </dd>
            </div>
            <div>
              <dt className="text-foreground inline font-medium">IAST transliteration: </dt>
              <dd className="inline">
                Generated on this site from the Devanagari above by the same mechanical
                transliteration function used for the Isha Upanishad.
              </dd>
            </div>
          </dl>
        </section>

        <section className="border-border bg-surface rounded-xl border p-6">
          <h2 className="font-serif-reading text-foreground text-lg font-semibold">
            A note on IAST
          </h2>
          <p className="text-foreground-muted mt-2 text-sm leading-relaxed">
            The IAST transliteration on this site is produced by a deterministic, character-mapping
            algorithm applied directly to the cited Devanagari, not copied from a separately
            published transliteration. It has been spot-checked against known-correct
            transliterations of the same verses. If you notice a transliteration error, please{" "}
            <a href="/contact">get in touch</a> — it is very likely a genuine bug rather than a
            textual variant, and easy to fix at the source.
          </p>
        </section>
      </article>
    </div>
  );
}
