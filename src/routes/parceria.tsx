import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { dictionaries, currentLang, useI18n, usePageMeta, RichText } from "@/lib/i18n";
import { playClickSound } from "@/lib/click-sound";

export const Route = createFileRoute("/parceria")({
  head: () => {
    const meta = dictionaries[currentLang()].meta.partner;
    return {
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ParceriaPage,
});

const PARTNER_URL = "https://acaoparaiso.org/area-do-parceiro";
const FLASH_MS = 700;

function PartnerSeeButton({ label }: { label: string }) {
  const [flashing, setFlashing] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (flashing) return;
    setFlashing(true);
    playClickSound();
    timer.current = window.setTimeout(() => window.location.assign(PARTNER_URL), FLASH_MS);
  };

  return (
    <a
      href={PARTNER_URL}
      aria-label={label}
      onClick={handleClick}
      className={`gilt-surface mt-6 inline-block rounded-sm px-12 py-3 font-display text-lg uppercase tracking-[0.3em] text-[var(--primary-foreground)] shadow-relic transition-transform hover:scale-105 ${
        flashing ? "gilt-flash pointer-events-none" : ""
      }`}
    >
      {label}
    </a>
  );
}

function ParceriaPage() {
  const { t } = useI18n();
  usePageMeta("partner");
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
        <PartnerSeeButton label={p.see} />
        <p className="mt-6 text-sm text-muted-foreground">{p.team}</p>
      </div>
    </main>
  );
}
