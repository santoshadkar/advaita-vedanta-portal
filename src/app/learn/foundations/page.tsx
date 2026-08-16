import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import GlossaryLink from "@/components/GlossaryLink";

export const metadata: Metadata = { title: "Foundations" };

export default function FoundationsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Learn · Level 1"
        title="Foundations"
        sanskrit="प्रारम्भ"
        lead="What Vedanta is, where its authority comes from, and the vocabulary you'll need for everything that follows."
      />
      <article className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6">
        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            What is Vedanta?
          </h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              <GlossaryLink slug="vedanta">Vedanta</GlossaryLink> literally means "the end of the
              Veda" — both because its foundational texts, the Upanishads, come at the close of each
              Veda, and because Vedanta presents itself as the culmination of what the Vedas are
              ultimately pointing toward. Where the earlier portions of the Vedas are largely
              concerned with ritual, hymn, and the attainment of specific worldly and heavenly
              results, the Upanishads turn to a different question: what is actually real, and what
              am I, underneath the roles and circumstances of a particular life?
            </p>
            <p>
              Vedanta is not one school but a family of them. All of them accept the same
              foundational texts as authoritative, and all of them agree that liberation (
              <GlossaryLink slug="moksha">moksha</GlossaryLink>) is the highest human goal — but
              they disagree, sometimes sharply, about the exact relationship between the individual
              self, the world, and the ultimate reality those texts call{" "}
              <GlossaryLink slug="brahman">Brahman</GlossaryLink>. This site focuses on{" "}
              <GlossaryLink slug="advaita">Advaita</GlossaryLink> Vedanta, "non-dual" Vedanta, most
              associated with the 8th-century philosopher Adi Shankaracharya, which holds that the
              individual self and Brahman are not merely related but identical. The{" "}
              <Link href="/learn/advanced">Advanced</Link> level contrasts this position with two of
              its major rivals, Vishishtadvaita and Dvaita, so you can see what is actually being
              claimed by seeing what it is being claimed against.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            The three prasthanas
          </h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              Every school of Vedanta grounds its authority in the same three bodies of text,
              together called the <GlossaryLink slug="prasthanatraya">prasthanatraya</GlossaryLink>,
              the "triple basis" or "triple canon." A philosopher establishes a new school of
              Vedanta, in the traditional sense, by writing a formal commentary (
              <GlossaryLink slug="bhashya">bhashya</GlossaryLink>) on all three:
            </p>
            <ul className="list-disc space-y-3 pl-6">
              <li>
                <strong>The Upanishads</strong> (the <em>śruti-prasthāna</em>, the "revealed" basis)
                — around thirteen principal texts, composed as philosophical dialogue, forming the
                direct scriptural source. Read a complete example in the Library: the{" "}
                <Link href="/library/upanishads/isha-upanishad">Isha Upanishad</Link>.
              </li>
              <li>
                <strong>The Bhagavad Gita</strong> (the <em>smṛti-prasthāna</em>, the "remembered"
                basis) — a dialogue between the warrior Arjuna and Krishna, embedded in the epic
                Mahabharata, that restates Upanishadic teaching in a more accessible narrative and
                devotional form. Read the opening two chapters in the Library:{" "}
                <Link href="/library/gita/gita-chapter-1">Chapter 1</Link> and{" "}
                <Link href="/library/gita/gita-chapter-2">Chapter 2</Link>.
              </li>
              <li>
                <strong>The Brahma Sutras</strong> (the <em>nyāya-prasthāna</em>, the
                "systematic-reasoning" basis) — a terse set of aphorisms attributed to Badarayana
                that organizes and reconciles the sometimes scattered statements of the Upanishads
                into a coherent philosophical system. It is the driest of the three texts to read on
                its own, which is exactly why it is normally studied through a commentary.
              </li>
            </ul>
            <p>
              These three are not three independent sources that happen to agree; they are treated
              as a single body of teaching approached from three angles — direct statement,
              narrative and devotional restatement, and systematic argument. A claim made only in
              one prasthana and unsupported by the other two is, in traditional Vedantic method, on
              much weaker ground than one that runs through all three.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            Core vocabulary
          </h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              A handful of Sanskrit terms carry most of the philosophical weight in Vedanta, and
              English translations of them are approximate enough that it's worth learning the
              originals rather than relying on a single English word throughout. The full
              definitions live in the <Link href="/glossary">Glossary</Link> — this is a short
              orientation to the six most load-bearing ones.
            </p>
            <dl className="space-y-4">
              <div>
                <dt className="font-serif-reading text-foreground font-semibold">
                  <GlossaryLink slug="brahman">Brahman</GlossaryLink>
                </dt>
                <dd className="text-foreground-muted mt-1">
                  The single reality underlying everything — not a creator standing outside the
                  universe, but what the universe most fundamentally is.
                </dd>
              </div>
              <div>
                <dt className="font-serif-reading text-foreground font-semibold">
                  <GlossaryLink slug="atman">Atman</GlossaryLink>
                </dt>
                <dd className="text-foreground-muted mt-1">
                  The innermost Self, the awareness by which anything at all is known. Advaita's
                  central claim is that this and Brahman are one and the same.
                </dd>
              </div>
              <div>
                <dt className="font-serif-reading text-foreground font-semibold">
                  <GlossaryLink slug="maya">Maya</GlossaryLink>
                </dt>
                <dd className="text-foreground-muted mt-1">
                  The power by which the one reality appears as a world of many separate things —
                  examined in more depth in <Link href="/learn/advanced">Advanced</Link>.
                </dd>
              </div>
              <div>
                <dt className="font-serif-reading text-foreground font-semibold">
                  <GlossaryLink slug="avidya">Avidya</GlossaryLink>
                </dt>
                <dd className="text-foreground-muted mt-1">
                  Ignorance of one's true nature — the root problem Vedanta exists to correct,
                  treated as a cognitive error rather than a moral failing.
                </dd>
              </div>
              <div>
                <dt className="font-serif-reading text-foreground font-semibold">
                  <GlossaryLink slug="jiva">Jiva</GlossaryLink>
                </dt>
                <dd className="text-foreground-muted mt-1">
                  The individual embodied self — you, as a particular person with a body, a mind,
                  and a history.
                </dd>
              </div>
              <div>
                <dt className="font-serif-reading text-foreground font-semibold">
                  <GlossaryLink slug="moksha">Moksha</GlossaryLink>
                </dt>
                <dd className="text-foreground-muted mt-1">
                  Liberation — recognizing what was already true, that the Self was never actually
                  bound, rather than acquiring or achieving something new.
                </dd>
              </div>
            </dl>
            <p>
              For the complete, searchable list of terms used across this site, see the{" "}
              <Link href="/glossary">Glossary</Link>.
            </p>
          </div>
        </section>

        <section className="border-border bg-surface rounded-xl border p-6">
          <h2 className="font-serif-reading text-foreground text-lg font-semibold">
            Continue to Intermediate
          </h2>
          <p className="text-foreground-muted mt-2 text-sm leading-relaxed">
            Once these terms feel familiar, <Link href="/learn/intermediate">Intermediate</Link>{" "}
            covers the mahavakyas, the traditional teaching method, and two structural models used
            throughout Vedantic analysis: the three states of consciousness and the five sheaths.
          </p>
        </section>
      </article>
    </div>
  );
}
