import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/PolicyPage";
import { dictionaries, currentLang, usePageMeta } from "@/lib/i18n";

export const Route = createFileRoute("/cookies")({
  head: () => {
    const document = dictionaries.pt.legal.cookies;
    const title = dictionaries[currentLang()].meta.cookies.title;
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
  usePageMeta("cookies");
  return <PolicyPage policy="cookies" />;
}
