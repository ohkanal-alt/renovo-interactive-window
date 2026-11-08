import { useI18n, type PolicyKey } from "@/lib/i18n";

export function PolicyPage({ policy }: { policy: PolicyKey }) {
  const { t } = useI18n();
  const document = t.legal[policy];

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <article lang="pt-BR" dir="ltr" className="break-words text-start">
        <h1 className="font-display text-4xl leading-tight text-primary sm:text-5xl">
          {document.title}
        </h1>
        <div className="rule-gold mt-7 w-40" />
        <div className="mt-10 space-y-6 text-base leading-relaxed text-foreground/90">
          {document.blocks.map((block, index) =>
            block.kind === "heading" ? (
              <h2 key={index} className="pt-6 font-display text-2xl leading-snug text-primary sm:text-3xl">
                {block.text}
              </h2>
            ) : block.kind === "list" ? (
              <ul key={index} className="list-disc space-y-3 ps-6">
                {block.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            ) : (
              <p key={index} className="whitespace-pre-wrap">{block.text}</p>
            ),
          )}
        </div>
      </article>
    </main>
  );
}