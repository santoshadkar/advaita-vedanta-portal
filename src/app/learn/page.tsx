import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Learn" };

const levels = [
  {
    href: "/learn/foundations",
    title: "Foundations",
    sanskrit: "प्रारम्भ",
    description:
      "What Vedanta is, the three prasthanas, and the core vocabulary — Brahman, Atman, Maya, Avidya, Jiva, Moksha — that everything else in this site builds on.",
  },
  {
    href: "/learn/intermediate",
    title: "Intermediate",
    sanskrit: "मध्यम",
    description:
      "The mahavakyas, the adhyaropa-apavada teaching method, the role of a guru and sampradaya, the three states of consciousness, and the five sheaths (koshas).",
  },
  {
    href: "/learn/advanced",
    title: "Advanced",
    sanskrit: "उन्नत",
    description:
      "Shankaracharya's specific Advaita, contrasted with Vishishtadvaita and Dvaita; vivarta vs. parinama; adhyasa; the anirvachaniya nature of Maya; and where to go next in primary-text study.",
  },
];

export default function LearnPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Learn"
        title="A path from first principles to advanced study"
        lead="Vedanta is traditionally taught in stages, building from vocabulary and orientation toward the specific arguments that distinguish one school from another. These three levels follow that shape. Each one links out to the primary texts in the Library that its ideas are drawn from."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <ol className="space-y-6">
          {levels.map((level, i) => (
            <li key={level.href}>
              <Link
                href={level.href}
                className="border-border bg-surface hover:border-accent block rounded-xl border p-6 no-underline transition hover:shadow-md"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-serif-reading text-accent-soft text-3xl">{i + 1}</span>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <h2 className="font-serif-reading text-foreground text-xl font-semibold">
                        {level.title}
                      </h2>
                      <span className="font-devanagari text-accent text-base">
                        {level.sanskrit}
                      </span>
                    </div>
                    <p className="text-foreground-muted mt-2 text-sm leading-relaxed">
                      {level.description}
                    </p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
