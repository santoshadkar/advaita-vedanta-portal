import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div>
      <PageHeader eyebrow="Contact" title="Get in touch" sanskrit="सम्पर्कः" />
      <article className="text-foreground mx-auto max-w-3xl space-y-4 px-4 py-12 leading-relaxed sm:px-6">
        <p>
          This site is a work in progress. If you spot an error in a translation, transliteration,
          or an explanatory page — or if you have a suggestion for what to add next in the Library —
          please reach out.
        </p>
        <p>
          <a href="mailto:santoshanand.adkar@gmail.com" className="font-medium">
            santoshanand.adkar@gmail.com
          </a>
        </p>
      </article>
    </div>
  );
}
