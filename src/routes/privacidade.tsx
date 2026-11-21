import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/PolicyPage";
import { dictionaries, usePageMeta } from "@/lib/i18n";

export const Route = createFileRoute("/privacidade")({
  head: () => {
    const document = dictionaries.pt.legal.privacy;
    const title = `${document.title} — Ação do Paraíso`;
    const description = document.blocks.find((block) => block.kind === "paragraph");
    const summary = description?.kind === "paragraph" ? description.text : document.title;
    return {
      meta: [
        { title },
        { name: "description", content: summary },
        { property: "og:title", content: title },
        { property: "og:description", content: summary },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Page,
});

function Page() {
  usePageMeta("privacy");
  return <PolicyPage policy="privacy" />;
}
