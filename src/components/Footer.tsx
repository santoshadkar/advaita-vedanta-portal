import Link from "next/link";
import { footerNav, siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-border bg-surface border-t">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-foreground-muted text-sm">
            {siteConfig.name} — {siteConfig.tagline}
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="no-underline hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="text-foreground-muted mt-6 text-xs">
          Sanskrit source texts are in the public domain. English translations used are verified
          public-domain editions, cited on each text page — see{" "}
          <Link href="/sources" className="no-underline hover:underline">
            Sources &amp; Attribution
          </Link>
          . Explanatory content is original writing for this site and is not a translation of any
          copyrighted work.
        </p>
      </div>
    </footer>
  );
}
