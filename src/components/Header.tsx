"use client";

import Link from "next/link";
import { useState } from "react";
import { primaryNav, siteConfig } from "@/lib/site";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <header className="border-border bg-background/95 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="font-serif-reading flex items-baseline gap-2 text-lg font-semibold"
        >
          <span aria-hidden className="font-devanagari text-accent text-xl">
            अ
          </span>
          <span>{siteConfig.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => item.children && setOpenMenu(item.label)}
                onMouseLeave={() => item.children && setOpenMenu(null)}
              >
                <Link
                  href={item.href}
                  className="text-foreground hover:text-accent block rounded px-3 py-2 text-sm no-underline"
                  aria-expanded={item.children ? openMenu === item.label : undefined}
                  aria-haspopup={item.children ? "true" : undefined}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div
                    className={`border-border bg-surface absolute top-full left-0 min-w-64 rounded-lg border p-2 shadow-lg ${
                      openMenu === item.label ? "block" : "hidden"
                    }`}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="hover:bg-surface-muted block rounded px-3 py-2 text-sm no-underline"
                      >
                        <span className="text-foreground font-medium">{child.label}</span>
                        {child.description && (
                          <span className="text-foreground-muted block text-xs">
                            {child.description}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="border-border rounded border px-3 py-2 text-sm md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span className="sr-only">Toggle menu</span>
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Primary mobile"
          className="border-border border-t md:hidden"
        >
          <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
            {primaryNav.map((item) => (
              <li key={item.href} className="py-1">
                <Link
                  href={item.href}
                  className="block rounded px-2 py-2 text-sm font-medium no-underline"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="border-border ml-3 border-l pl-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="text-foreground-muted block rounded px-2 py-1.5 text-sm no-underline"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
