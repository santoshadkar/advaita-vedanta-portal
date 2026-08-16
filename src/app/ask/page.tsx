import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import AskClient from "./AskClient";

export const metadata: Metadata = { title: "Ask" };

export default function AskPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Ask"
        title="Ask about Advaita Vedanta"
        sanskrit="प्रश्नोत्तरम्"
        lead="A study assistant grounded in this site's own content. It retrieves relevant passages from the Learn pages, Glossary, and Library before answering, and is instructed to say when something isn't covered here rather than invent an answer."
      />
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <AskClient />
      </div>
    </div>
  );
}
