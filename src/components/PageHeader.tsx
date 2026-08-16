export default function PageHeader({
  eyebrow,
  title,
  sanskrit,
  lead,
}: {
  eyebrow?: string;
  title: string;
  sanskrit?: string;
  lead?: string;
}) {
  return (
    <div className="border-border bg-surface border-b">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {eyebrow && (
          <p className="text-accent mb-2 text-sm font-medium tracking-wide uppercase">{eyebrow}</p>
        )}
        <h1 className="font-serif-reading text-foreground text-3xl font-semibold sm:text-4xl">
          {title}
        </h1>
        {sanskrit && <p className="font-devanagari text-accent-strong mt-2 text-2xl">{sanskrit}</p>}
        {lead && (
          <p className="text-foreground-muted mt-4 max-w-2xl text-lg leading-relaxed">{lead}</p>
        )}
      </div>
    </div>
  );
}
