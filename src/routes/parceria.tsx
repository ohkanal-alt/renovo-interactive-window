import { createFileRoute } from "@tanstack/react-router";
import { useI18n, RichText } from "@/lib/i18n";

export const Route = createFileRoute("/parceria")({
  head: () => ({
    meta: [
      { title: "Parceiro do Paraíso — Ação do Paraíso" },
      {
        name: "description",
        content:
          "Programa Parceiro do Paraíso: cupons de desconto e cashback para sua audiência, retorno financeiro ao seu canal e acesso gratuito ao App.",
      },
      { property: "og:title", content: "Parceiro do Paraíso" },
      {
        property: "og:description",
        content:
          "Venha fazer parte da equipe de multiplicadores do Paraíso: cupons, cashback e retorno financeiro ao seu canal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ParceriaPage,
});

function ParceriaPage() {
  const { t } = useI18n();
  const p = t.partner;
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <p className="text-[0.66rem] tracking-[0.42em] text-muted-foreground uppercase">
        {p.eyebrow}
      </p>
      <h1 className="mt-5 font-display text-5xl gilt-text">{p.title}</h1>
      <div className="rule-gold mt-7 w-40" />

      <div className="mt-10 space-y-6 leading-relaxed text-muted-foreground">
        <p className="text-foreground">{p.welcome}</p>
        <p>{p.p1}</p>
        <p>{p.p2}</p>
        <p>{p.p3}</p>
        <p className="font-display text-2xl text-foreground">{p.join}</p>
      </div>

      <h2 className="mt-14 text-[0.66rem] tracking-[0.32em] text-primary uppercase">
        {p.advantages}
      </h2>
      <ul className="mt-6 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
        {p.list.map((v) => (
          <li key={v} className="bg-card/70 p-6 text-sm leading-relaxed text-muted-foreground">
            {v}
          </li>
        ))}
      </ul>

      <div className="mt-14 rounded-sm border border-primary/25 bg-card/60 p-8 text-center">
        <p className="text-foreground">{p.dontWait}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          <RichText text={p.easier} />
        </p>
        <a
          href="#"
          aria-label={p.see}
          className="gilt-surface mt-6 inline-block rounded-sm px-12 py-3 font-display text-lg uppercase tracking-[0.3em] text-[var(--primary-foreground)] shadow-relic transition-transform hover:scale-105"
        >
          {p.see}
        </a>
        <p className="mt-6 text-sm text-muted-foreground">{p.team}</p>
      </div>
    </main>
  );
}
