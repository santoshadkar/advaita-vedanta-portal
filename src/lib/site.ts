export const siteConfig = {
  name: "Advaita Vedanta",
  tagline: "A study path into the non-dual teaching of the Upanishads",
  description:
    "A structured, source-grounded introduction to Advaita Vedanta — from first principles through advanced study — with a library of primary Sanskrit texts in Devanagari, transliteration, and English.",
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Learn",
    href: "/learn",
    children: [
      {
        label: "Foundations",
        href: "/learn/foundations",
        description: "What Vedanta is, the three prasthanas, core vocabulary",
      },
      {
        label: "Intermediate",
        href: "/learn/intermediate",
        description: "Mahavakyas, teaching method, koshas, states of consciousness",
      },
      {
        label: "Advanced",
        href: "/learn/advanced",
        description: "Shankara's Advaita, vivarta vs. parinama, adhyasa, Maya",
      },
    ],
  },
  {
    label: "Library",
    href: "/library",
    children: [
      { label: "Upanishads", href: "/library/upanishads" },
      { label: "Bhagavad Gita", href: "/library/gita" },
      { label: "Brahma Sutras", href: "/library/brahma-sutras" },
      { label: "Advaita Works", href: "/library/works" },
    ],
  },
  { label: "Teachers", href: "/teachers" },
  { label: "Glossary", href: "/glossary" },
  { label: "Ask", href: "/ask" },
];

export const footerNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Sources & Attribution", href: "/sources" },
  { label: "Contact", href: "/contact" },
];
