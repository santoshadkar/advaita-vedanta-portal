import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import GlossaryLink from "@/components/GlossaryLink";

export const metadata: Metadata = { title: "Teachers & Lineage" };

export default function TeachersPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Teachers & Lineage"
        title="Adi Shankaracharya and the guru-shishya parampara"
        sanskrit="गुरुशिष्यपरम्परा"
        lead="A brief, factual account of the teacher most associated with Advaita Vedanta, and the lineage structure through which the teaching has traditionally been transmitted."
      />
      <article className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6">
        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            Adi Shankaracharya
          </h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              Adi Shankaracharya (traditionally dated to the 8th century CE, with some scholars
              placing him earlier) is the philosopher most responsible for Advaita Vedanta's
              systematic form. Born in Kaladi, in present-day Kerala, he is said to have taken{" "}
              <GlossaryLink slug="sannyasa">sannyasa</GlossaryLink> at a young age and traveled
              across the Indian subcontinent, debating rival philosophers and teaching.
            </p>
            <p>
              His most significant scholarly work is his{" "}
              <GlossaryLink slug="bhashya">bhashya</GlossaryLink> (commentary) on all three texts of
              the <Link href="/learn/foundations">prasthanatraya</Link> — the principal Upanishads,
              the Bhagavad Gita, and the Brahma Sutras — which together lay out Advaita as a
              systematic philosophical position rather than a loose collection of Upanishadic
              statements. He is also credited with several independent treatises, including{" "}
              <em>Upadesha Sahasri</em>, generally regarded as his only prose work of undisputed
              authenticity, and with a large body of devotional poetry, though authorship of many
              works traditionally attributed to him is debated by scholars. See{" "}
              <Link href="/library/works">Advaita Works</Link> in the Library.
            </p>
            <p>
              Beyond his writing, Shankaracharya is traditionally credited with organizing the{" "}
              <em>Dashanami</em> order of Advaita monastics and establishing four (in some accounts
              five) monastic centers, or <em>mathas</em>, at Sringeri, Dwarka, Puri, and Jyotirmath
              (Badrinath) — each associated with one Veda and continuing to function as a seat of
              Advaita teaching and monastic authority today.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif-reading text-foreground text-2xl font-semibold">
            The guru-shishya parampara
          </h2>
          <div className="text-foreground mt-4 space-y-4 leading-relaxed">
            <p>
              <em>Guru-shishya parampara</em> — the teacher-student lineage — is the traditional
              structure through which Advaita has been transmitted since long before Shankaracharya,
              and through which it continues to be transmitted in the mathas and independent
              teaching lines that trace their authority back to him. As{" "}
              <Link href="/learn/intermediate">Intermediate</Link> discusses, the reason for this
              structure is practical rather than merely institutional: Vedantic texts are taught
              using a method (
              <GlossaryLink slug="adhyaropa-apavada">adhyaropa-apavada</GlossaryLink>) that depends
              on knowing which statements are provisional and which are final, and the mind's
              identification with the body is entrenched enough that a qualified{" "}
              <GlossaryLink slug="guru">guru</GlossaryLink> is traditionally considered close to
              indispensable for working through it.
            </p>
            <p>
              Shankaracharya's own commentaries name a lineage of teachers before him, including his
              own teacher Govinda Bhagavatpada and Govinda's teacher Gaudapada, author of the{" "}
              <em>Mandukya Karika</em>, a foundational text of philosophical Advaita that predates
              Shankaracharya and whose arguments he draws on directly, particularly its analysis of
              the three states of consciousness discussed in Intermediate.
            </p>
          </div>
        </section>
      </article>
    </div>
  );
}
