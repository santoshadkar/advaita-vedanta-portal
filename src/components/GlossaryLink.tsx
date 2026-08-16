import Link from "next/link";
import { glossary } from "@/content/glossary";

export default function GlossaryLink({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const entry = glossary.find((g) => g.slug === slug);
  return (
    <Link
      href={`/glossary#${slug}`}
      title={entry ? entry.definition : undefined}
      className="decoration-accent-soft hover:decoration-accent underline decoration-2 underline-offset-2"
    >
      {children}
    </Link>
  );
}
