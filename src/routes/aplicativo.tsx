import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import clickSound from "@/assets/som-de-clique.mp3.asset.json";
import dawn from "@/assets/dawn.jpg";
import { dictionaries, currentLang, useI18n, usePageMeta } from "@/lib/i18n";

export const Route = createFileRoute("/aplicativo")({
  head: () => {
    const meta = dictionaries[currentLang()].meta.app;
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
  component: AplicativoPage,
});

const STORE_URL = "https://app-web.store/";
const SOUND_MS = 300;

function StoreSeeLink({ label }: { label: string }) {
  const [going, setGoing] = useState(false);
  const audio = useRef<HTMLAudioElement | undefined>(undefined);
  const timer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      audio.current?.pause();
    },
    [],
  );

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (going) return;
    setGoing(true);
    if (!audio.current) audio.current = new Audio(clickSound.url);
    audio.current.currentTime = 0;
    audio.current.play().catch(() => {});
    timer.current = window.setTimeout(() => window.location.assign(STORE_URL), SOUND_MS);
  };

  return (
    <a
      href={STORE_URL}
      onClick={handleClick}
      className="text-primary underline underline-offset-4 hover:text-foreground"
    >
      {label}
    </a>
  );
}

function AplicativoPage() {
  const { t } = useI18n();
  usePageMeta("app");
  const a = t.app;
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border/60">
        <img
          src={dawn}
          alt={a.heroAlt}
          width={1600}
          height={900}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/80 to-background" />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center">
          <p className="text-[0.66rem] tracking-[0.42em] text-muted-foreground uppercase">
            Ação do Paraíso
          </p>
          <h1 className="mt-5 font-display text-5xl leading-tight gilt-text text-3d sm:text-6xl">
            {a.title}
          </h1>
          <div className="rule-gold mx-auto mt-8 w-40" />
          {a.intro.split("\n\n").map((para) => (
            <p key={para} className="mt-6 text-base leading-relaxed text-muted-foreground first-of-type:mt-8">
              {para}
            </p>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="font-display text-3xl leading-snug text-foreground">{a.h2}</h2>
        <p className="mt-6 text-muted-foreground">{a.cta}</p>

        <div className="mt-10 overflow-hidden rounded-sm border border-border">
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/HzpVZ-eDmY4"
              title="Ação do Paraíso"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-14 space-y-6 text-[0.95rem] leading-relaxed text-muted-foreground">
          <p>{a.p1}</p>
          <p>{a.p2}</p>
          <p>{a.p3}</p>
          <p className="text-foreground">{a.p4}</p>
        </div>

        <div className="mt-12 rounded-sm border border-primary/25 bg-card/60 p-8">
          <p className="text-[0.66rem] tracking-[0.32em] text-primary uppercase">{a.langsLabel}</p>
          <p className="mt-4 font-display text-2xl text-foreground">{a.langsList}</p>
          <p className="mt-2 text-xs tracking-widest text-muted-foreground">
            {a.multi}{" "}
            <StoreSeeLink label={a.multiSee} />
          </p>
        </div>

        <p className="mt-10 text-sm text-primary">{a.attention}</p>

        <div className="mt-14 space-y-6 border-t border-border/60 pt-10 text-sm leading-relaxed text-muted-foreground">
          <p>
            <span className="text-foreground">{a.warnLabel}</span> {a.warn}
          </p>
          <p>
            <span className="text-foreground">{a.noticeLabel}</span> {a.notice}
          </p>
          <p>{a.important}</p>
        </div>

        <div className="mt-16 rounded-sm border border-border bg-card/60 p-8 text-center">
          <p className="text-muted-foreground">{a.creator}</p>
          <h3 className="mt-3 font-display text-3xl gilt-text">{a.program}</h3>
          <p className="mt-4 text-sm text-muted-foreground">{a.programText}</p>
          <Link
            to="/parceria"
            className="mt-7 inline-block rounded-sm bg-primary px-7 py-3 text-[0.66rem] tracking-[0.28em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
          >
            {a.access}
          </Link>
        </div>
      </section>
    </main>
  );
}
