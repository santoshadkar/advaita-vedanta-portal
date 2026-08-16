import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { upanishadCatalog } from "@/content/library-catalog";

export const metadata: Metadata = { title: "Upanishads" };

export default function UpanishadsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Library"
        title="Upanishads"
        sanskrit="उपनिषदः"
        lead="The eleven principal (mukhya) Upanishads. The Isha Upanishad is fully populated below as a working example of the site's text pattern; the rest will be added over time."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <ul className="divide-border border-border bg-surface divide-y rounded-xl border">
          {upanishadCatalog.map((u) => (
            <li key={u.slug} className="flex items-center justify-between gap-4 p-4">
              <div>
                <span className="font-devanagari text-accent-strong mr-3 text-lg">
                  {u.sanskrit}
                </span>
                <span className="font-serif-reading text-foreground">{u.title}</span>
              </div>
              {u.available ? (
                <Link
                  href={`/library/upanishads/${u.slug}`}
                  className="bg-accent hover:bg-accent-strong shrink-0 rounded-full px-4 py-1.5 text-xs font-medium text-white no-underline"
                >
                  Read
                </Link>
              ) : (
                <span className="border-border text-foreground-muted shrink-0 rounded-full border px-4 py-1.5 text-xs">
                  Coming soon
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
