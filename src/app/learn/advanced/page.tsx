import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import GlossaryLink from "@/components/GlossaryLink";

export const metadata: Metadata = { title: "Advanced" };

export default function AdvancedPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Learn · Level 3"
        title="Advanced"
        sanskrit="उन्नत"
        lead="Shankaracharya's specific account of Advaita — how it explains the relationship between Brahman and the world, how it differs from the other Vedanta schools built on the same texts, and where to go next in primary-text study."
      />
      <article className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6">
        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            Three schools, one canon
          </h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              Foundations noted that Vedanta is a family of schools sharing the same prasthanatraya
              but disagreeing about the relationship between Brahman, the world, and the individual
              self. Three schools in particular are usually placed side by side, because each was
              founded by a philosopher writing a full commentary on all three prasthana texts, and
              each takes a distinct position on exactly how "non-dual" reality actually is:
            </p>
            <div className="space-y-4">
              <div className="border-border bg-surface rounded-lg border p-4">
                <h3 className="font-serif-reading text-foreground font-semibold">
                  <GlossaryLink slug="advaita">Advaita</GlossaryLink> — Adi Shankaracharya (8th
                  century CE)
                </h3>
                <p className="text-foreground-muted mt-2 text-sm">
                  Brahman alone is ultimately real. The individual self and the world are not
                  separate substances related to Brahman — they are Brahman, appearing otherwise due
                  to <GlossaryLink slug="maya">Maya</GlossaryLink>. Liberation is the direct
                  recognition of an identity that was always the case, not the joining of two
                  previously separate things.
                </p>
              </div>
              <div className="border-border bg-surface rounded-lg border p-4">
                <h3 className="font-serif-reading text-foreground font-semibold">
                  <GlossaryLink slug="vishishtadvaita">Vishishtadvaita</GlossaryLink> —
                  Ramanujacharya (11th–12th century CE)
                </h3>
                <p className="text-foreground-muted mt-2 text-sm">
                  "Qualified non-dualism." Brahman is one, but not undifferentiated: individual
                  souls and matter are real, eternal attributes or modes of Brahman, related to it
                  the way a body is related to the soul that animates it. Liberation is eternal,
                  loving communion with Brahman as a personal God (identified with Vishnu-Narayana),
                  not strict numerical identity.
                </p>
              </div>
              <div className="border-border bg-surface rounded-lg border p-4">
                <h3 className="font-serif-reading text-foreground font-semibold">
                  <GlossaryLink slug="dvaita">Dvaita</GlossaryLink> — Madhvacharya (13th century CE)
                </h3>
                <p className="text-foreground-muted mt-2 text-sm">
                  "Dualism." Brahman (identified with Vishnu), individual souls, and matter are
                  eternally and irreducibly distinct realities. Liberation means the soul's eternal,
                  blissful nearness to God, never identity with God — a position Madhvacharya
                  developed specifically in opposition to Shankaracharya's Advaita.
                </p>
              </div>
            </div>
            <p>
              The disagreement is not verbal. It turns on how each school reads the same Upanishadic
              passages — including the mahavakyas from Intermediate — and, underneath that, on how
              each accounts for the relationship between an infinite cause and a apparently finite
              effect. That question is where Shankaracharya's specific contribution becomes visible.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            Vivarta vs. parinama
          </h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              If Brahman is the cause of the world, in what sense does it "become" the world? Indian
              philosophy had already developed vocabulary for causation before Shankaracharya, and
              he used it precisely. <GlossaryLink slug="parinama">Parinama</GlossaryLink>, "real
              transformation," describes a cause that actually turns into its effect and is used up
              or altered in the process — milk becoming curd is the standard example; the milk no
              longer exists as milk once the curd exists. The Sankhya school, and later
              Vishishtadvaita, apply something like this model to how Brahman (or the combination of
              Purusha and Prakriti) becomes the world.
            </p>
            <p>
              Shankaracharya rejects that model for Brahman specifically, and proposes{" "}
              <GlossaryLink slug="vivarta">vivarta</GlossaryLink>, "apparent transformation,"
              instead. The standard illustration is a rope mistaken for a snake in poor light: the
              rope does not actually become a snake, undergo any change, or lose anything of its own
              nature — the snake is entirely an appearance, produced by the perceiver's limited
              information, and vanishes completely, without residue, once a lamp is brought in. The
              rope was never in any real danger of turning into a reptile.
            </p>
            <p>
              Applied to Brahman: the world does not deplete, divide, or modify Brahman the way curd
              depletes milk. Brahman remains exactly what it always was; the world is how Brahman
              appears under the condition of Maya, in the same way the snake is how the rope appears
              under the condition of dim light and a startled mind. This is a strong claim and worth
              sitting with, because it is the specific technical move that lets Shankaracharya say
              both "the world exists" and "Brahman alone is real" without contradiction.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">Adhyasa</h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              Shankaracharya opens his commentary on the Brahma Sutras not with a description of
              Brahman, but with an analysis of error — specifically,{" "}
              <GlossaryLink slug="adhyasa">adhyasa</GlossaryLink>, superimposition: the everyday
              cognitive event of attributing the qualities of one thing to another where the two
              meet or are confused, as when mother-of-pearl glinting on a beach is mistaken for a
              piece of silver. His argument is that all ordinary, unreflective experience rests on a
              constant, mutual adhyasa between the Self and the body-mind: the Self's bare awareness
              is superimposed onto the body ("I am tired," "I am tall"), and the body-mind's
              properties are superimposed onto the Self (treating the ever-witnessing awareness as
              though it were born, ages, and dies along with the body).
            </p>
            <p>
              This matters because it reframes what liberation is. If bondage were a real,
              substantial condition, removing it would require some real, substantial action or
              transformation. But if bondage is adhyasa — an error of attribution, nothing more —
              then what removes it is correct knowledge, in exactly the way that recognizing
              mother-of-pearl as mother-of-pearl (not a special ritual involving the
              mother-of-pearl) is what dissolves the mistaken perception of silver. This is the
              philosophical basis for Vedanta's insistence, discussed in Intermediate, that
              Self-knowledge, not action, is the direct means to moksha.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            The anirvachaniya nature of Maya
          </h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              If the world is only an appearance, is it simply unreal, like a hallucination or a
              flat fiction? Shankaracharya's answer is more careful than a flat yes or no.{" "}
              <GlossaryLink slug="maya">Maya</GlossaryLink>, and the world it produces, is
              classified as <GlossaryLink slug="anirvachaniya">anirvachaniya</GlossaryLink>,
              strictly indescribable as either real or unreal in an unqualified sense:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                It cannot be called simply <strong>real</strong> (sat), because what is truly real,
                by Vedanta's own definition, cannot cease to be — and the world of appearance is
                sublated, seen through and dissolved, the moment Brahman is directly known, the way
                the rope-snake vanishes once the lamp is lit.
              </li>
              <li>
                It cannot be called simply <strong>unreal</strong> (asat), because unlike a truly
                nonexistent thing — the traditional example is "the son of a barren woman," which
                has and can have no experiential reality at all — the world is consistently
                experienced, has practical, working effects, and cannot simply be ignored or wished
                away by an unliberated person.
              </li>
            </ul>
            <p>
              Maya therefore occupies a third category, neither of the two — which is precisely why
              vivarta (apparent, not real, transformation) is the right causal model for it: an
              anirvachaniya effect is exactly the kind of effect a merely apparent transformation
              would produce.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            Where to go next
          </h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              At this point, the most productive next step is primary-text study rather than more
              summary. The <Link href="/library">Library</Link> has the Isha Upanishad and the first
              two chapters of the Bhagavad Gita fully laid out, verse by verse, in Devanagari, IAST
              transliteration, and English — read them with adhyasa, vivarta, and the koshas in
              mind, and notice how directly the terse Upanishadic verses are doing the same work
              this page has just spent several paragraphs explaining. From there, Shankaracharya's
              own short independent treatises — Vivekachudamani, Atma Bodha, and Upadesha Sahasri,
              listed under <Link href="/library/works">Advaita Works</Link> — are the traditional
              next stop, written specifically to make his Brahma Sutra commentary's arguments
              accessible to a student working through them for the first time.
            </p>
          </div>
        </section>
      </article>
    </div>
  );
}
