import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import GlossaryClient from "./GlossaryClient";

export const metadata: Metadata = { title: "Glossary" };

export default function GlossaryPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Reference"
        title="Glossary"
        sanskrit="शब्दकोश"
        lead="A searchable reference for the Sanskrit terms used throughout this site. Definitions here are written for this site rather than quoted from any existing dictionary or textbook."
      />
      <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
        <GlossaryClient />
      </div>
    </div>
  );
}
