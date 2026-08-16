import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import GlossaryLink from "@/components/GlossaryLink";

export const metadata: Metadata = { title: "Intermediate" };

export default function IntermediatePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Learn · Level 2"
        title="Intermediate"
        sanskrit="मध्यम"
        lead="The great sentences that state Advaita's central claim directly, the method by which a teacher hands that claim over, and two structural models — the three states and the five sheaths — used throughout Vedantic analysis."
      />
      <article className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6">
        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            The Mahavakyas
          </h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              Advaita's claim that the individual self and Brahman are identical is not left to
              inference alone — it is stated outright, in four short sentences drawn one each from
              the four Vedas, traditionally called the{" "}
              <GlossaryLink slug="mahavakya">mahavakyas</GlossaryLink>, the "great sentences":
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  sa: "प्रज्ञानं ब्रह्म",
                  tr: "prajñānaṃ brahma",
                  en: "Consciousness is Brahman",
                  src: "Aitareya Upanishad (Rig Veda)",
                },
                {
                  sa: "अयम् आत्मा ब्रह्म",
                  tr: "ayam ātmā brahma",
                  en: "This Self is Brahman",
                  src: "Mandukya Upanishad (Atharva Veda)",
                },
                {
                  sa: "तत् त्वम् असि",
                  tr: "tat tvam asi",
                  en: "You are That",
                  src: "Chandogya Upanishad (Sama Veda)",
                },
                {
                  sa: "अहं ब्रह्मास्मि",
                  tr: "ahaṃ brahmāsmi",
                  en: "I am Brahman",
                  src: "Brihadaranyaka Upanishad (Yajur Veda)",
                },
              ].map((m) => (
                <div key={m.tr} className="border-border bg-surface rounded-lg border p-4">
                  <p className="font-devanagari text-accent-strong text-xl">{m.sa}</p>
                  <p className="font-serif-reading text-foreground-muted mt-1 text-sm italic">
                    {m.tr}
                  </p>
                  <p className="text-foreground mt-2">{m.en}</p>
                  <p className="text-foreground-muted mt-1 text-xs">{m.src}</p>
                </div>
              ))}
            </div>
            <p>
              These sentences are not treated as slogans to be believed, but as pointers that a
              student reflects on, under a teacher's guidance, until their meaning is directly
              recognized rather than merely accepted — which is the whole reason the traditional
              method below (shravana, manana, nididhyasana) exists.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            The teaching method: adhyaropa-apavada
          </h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              Brahman, by Vedanta's own account, has no qualities, no parts, and no second thing
              beside it to be described in relation to — which creates an obvious problem for
              teaching, since language works by attributing qualities and distinguishing one thing
              from another. Vedanta's solution is a deliberate two-step method called{" "}
              <GlossaryLink slug="adhyaropa-apavada">adhyaropa-apavada</GlossaryLink>: first
              superimpose (<em>adhyaropa</em>) a provisional, describable model — Brahman as a
              creator, as residing in the heart, as having this or that quality — and then retract (
              <em>apavada</em>) that model once it has done its job of orienting the student's
              attention correctly.
            </p>
            <p>
              A traditional image for this is using one thorn to remove another: the second thorn
              (the provisional teaching) is not kept afterward, but discarded along with the first.
              This is why Vedantic texts can seem to contradict themselves — describing Brahman as
              creator in one passage and as beyond all description in another — without actually
              being inconsistent: the earlier statement was never meant to be the final word.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            Guru and sampradaya
          </h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              Because the adhyaropa-apavada method depends on knowing which statements have been
              retracted and which have not, and because the mind's habitual identification with the
              body-mind is not usually dislodged by reading alone, Vedanta traditionally treats a
              qualified <GlossaryLink slug="guru">guru</GlossaryLink> — one who is both established
              in direct realization and grounded in the texts — as effectively indispensable, and
              situates that guru within a <GlossaryLink slug="sampradaya">sampradaya</GlossaryLink>,
              an unbroken teaching lineage. See <Link href="/teachers">Teachers &amp; Lineage</Link>{" "}
              for how this plays out historically, starting with Adi Shankaracharya.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            The three states of consciousness
          </h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              One of Vedanta's recurring analytical tools is the examination of ordinary experience
              across its three familiar states: waking (<em>jagrat</em>), dream (<em>svapna</em>),
              and deep, dreamless sleep (<em>sushupti</em>). Each state has a completely different
              body, world, and mental content — the dream world dissolves entirely on waking, and
              deep sleep has no world or body-experience at all — yet something persists across all
              three: the simple fact of being, recognized afterward ("I slept well," "I dreamed").
            </p>
            <p>
              Since the Self is present in every state while none of the states' contents survive
              from one to the next, Vedanta concludes the Self cannot be identical to the body, the
              mind, or the contents of any particular state. That constant witnessing presence is
              called <GlossaryLink slug="turiya">turiya</GlossaryLink>, "the fourth" — not a fourth
              experience alongside the other three, but the awareness in which all three occur and
              pass away. This analysis is developed most explicitly in the short Mandukya Upanishad,
              source of the third mahavakya above.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            The five sheaths (koshas)
          </h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              A second, complementary model, drawn from the Taittiriya Upanishad, describes the Self
              as apparently covered by five <GlossaryLink slug="kosha">koshas</GlossaryLink> or
              sheaths, nested like layers around a sword in its scabbard:
            </p>
            <ol className="list-decimal space-y-2 pl-6">
              <li>
                <strong>Annamaya kosha</strong> — the food sheath: the physical body, sustained by
                food.
              </li>
              <li>
                <strong>Pranamaya kosha</strong> — the vital-energy sheath: breath and the
                physiological processes that animate the body.
              </li>
              <li>
                <strong>Manomaya kosha</strong> — the mind sheath: sensory processing, emotion, and
                the doubting, deciding mind (manas).
              </li>
              <li>
                <strong>Vijnanamaya kosha</strong> — the intellect sheath: discrimination, judgment,
                and the sense of individual agency and identity (buddhi and ahamkara).
              </li>
              <li>
                <strong>Anandamaya kosha</strong> — the bliss sheath: the layer of restful fullness
                encountered in deep sleep and in states of deep contentment.
              </li>
            </ol>
            <p>
              As with the three states, the method here is subtractive: each sheath is examined and
              found to be an object of awareness rather than awareness itself — you can be aware of
              your body, your breath, your emotions, your thoughts, even your own sense of
              well-being — which means none of them can be the aware Self doing the observing. What
              remains after all five are set aside as "not this" is the same Atman pointed to by the
              three-states analysis and the mahavakyas above; three independent routes converging on
              one destination.
            </p>
          </div>
        </section>

        <section className="border-border bg-surface rounded-xl border p-6">
          <h2 className="font-serif-reading text-foreground text-lg font-semibold">
            Continue to Advanced
          </h2>
          <p className="text-foreground-muted mt-2 text-sm leading-relaxed">
            <Link href="/learn/advanced">Advanced</Link> looks specifically at Shankaracharya's
            Advaita — how it accounts for the relationship between Brahman and the world it appears
            as, and how it differs from Vishishtadvaita and Dvaita, the other two major schools
            built on the same prasthanatraya.
          </p>
        </section>
      </article>
    </div>
  );
}
