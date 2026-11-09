import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";

import bookCover from "@/assets/book-cover.jpg";
import parchment from "@/assets/parchment.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Renovo — Ação do Paraíso" },
      {
        name: "description",
        content:
          "Renovo: abra o livro e percorra os fólios do Plano Divino. Ao fechá-lo, siga para o Aplicativo Ação do Paraíso.",
      },
      { property: "og:title", content: "Renovo — Ação do Paraíso" },
      {
        property: "og:description",
        content:
          "Uma janela interativa em forma de livro antigo. Percorra os fólios e siga para o Aplicativo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RenovoPage,
});

function RenovoPage() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const folios = t.renovo.folios;
  const [opened, setOpened] = useState(false);
  const [page, setPage] = useState(0);
  const [closing, setClosing] = useState(false);
  const bookRef = useRef<HTMLDivElement>(null);

  const turnPage = (nextPage: number) => {
    setPage(nextPage);
    if (window.matchMedia("(max-width: 767px)").matches) {
      bookRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  };

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => navigate({ to: "/aplicativo" }), 900);
  }, [navigate]);

  const folio = folios[page] ?? folios[0];
  if (!folio) return null;

  return (
    <main className="relative overflow-hidden">
      <section className="mx-auto flex max-w-5xl flex-col items-center px-5 pt-8 pb-5 text-center sm:px-6 sm:pt-16 sm:pb-6">
        <p className="text-[0.66rem] tracking-[0.42em] text-muted-foreground uppercase">
          {t.renovo.eyebrow}
        </p>
        <h1 className="mt-4 font-display text-6xl leading-none gilt-text sm:text-7xl">Renovo</h1>
        <div className="rule-gold mt-4 w-40 sm:mt-6" />
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:mt-6">
          {opened
            ? t.renovo.hintOpen
            : t.renovo.hintClosed}
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-3 pb-12 sm:px-4 sm:pb-24">
        <div
          ref={bookRef}
          className="relative mx-auto scroll-mt-40 sm:scroll-mt-28"
          style={{ perspective: "2200px" }}
          aria-live="polite"
        >
          <div
            className={`relative mx-auto transition-[transform,opacity] duration-[900ms] ease-in-out motion-reduce:transition-none preserve-3d ${
              closing ? "scale-90 opacity-0" : "scale-100 opacity-100"
            }`}
          >
            {!opened ? (
              <Button
                variant="ghost"
                onClick={() => setOpened(true)}
                aria-label={t.renovo.openBook}
                className="group relative mx-auto block h-auto w-full max-w-[240px] overflow-hidden rounded-sm p-0 ring-1 ring-primary/25 transition-transform duration-700 sm:max-w-[340px] sm:hover:-translate-y-2 hover:ring-primary/50 motion-reduce:transition-none"
                style={{ boxShadow: "var(--shadow-relic)" }}
              >
                <img
                  src={bookCover}
                  alt={t.renovo.coverAlt}
                  width={1024}
                  height={1280}
                  className="aspect-[4/5] w-full object-cover"
                />
                <span className="flex min-h-14 items-center justify-center gap-2 whitespace-normal gilt-surface px-3 py-3 text-sm font-bold tracking-normal text-primary-foreground uppercase">
                  <BookOpen className="size-5 shrink-0" aria-hidden="true" />
                  {t.renovo.openBook}
                </span>
              </Button>
            ) : (
              <div
                className="mx-auto grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-sm border border-primary/25 md:grid-cols-2"
                style={{ boxShadow: "var(--shadow-relic)" }}
              >
                {[folio.left, folio.right].map((column, ci) => (
                  <article
                    key={ci}
                    className={`relative min-w-0 min-h-[22rem] px-6 pt-8 pb-14 text-start sm:min-h-[26rem] sm:px-12 sm:py-12 ${
                      ci === 0 ? "border-b border-ink/20 md:border-b-0 md:border-e" : ""
                    }`}
                    style={{
                      backgroundImage: `url(${parchment})`,
                      backgroundSize: "cover",
                      boxShadow: "var(--shadow-page)",
                    }}
                  >
                    {ci === 0 && (
                      <header className="mb-6">
                        <p className="text-[0.6rem] tracking-[0.4em] text-oxblood/70 uppercase">
                          {folio.chapter}
                        </p>
                        <h2 className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">{folio.title}</h2>
                        <div className="mt-4 h-px w-20 bg-oxblood/40" />
                      </header>
                    )}
                    {column.map((paragraph, pi) => (
                      <p
                        key={pi}
                        className={`mb-5 font-display text-xl leading-[1.75] break-words text-ink sm:text-[1.2rem] ${
                          ci === 0 && pi === 0 ? "drop-cap" : ""
                        }`}
                      >
                        {paragraph}
                      </p>
                    ))}
                    <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[0.6rem] tracking-[0.3em] text-ink/45">
                      {page * 2 + ci + 1}
                    </span>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>

        {opened && !closing && (
          <div className="mx-auto mt-5 grid max-w-4xl grid-cols-2 items-center gap-3 sm:mt-8 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <Button
              variant="outline"
              onClick={() => turnPage(Math.max(0, page - 1))}
              disabled={page === 0}
              className="min-h-12 min-w-0 h-auto whitespace-normal rounded-sm px-3 py-3 text-xs leading-snug tracking-normal uppercase sm:justify-self-start"
            >
              <ChevronLeft className="shrink-0 rtl:rotate-180" aria-hidden="true" />
              {t.renovo.prev}
            </Button>

            <div className="order-last col-span-2 flex justify-center sm:order-none sm:col-span-1">
              {folios.map((f, i) => (
                <Button
                  variant="ghost"
                  size="icon"
                  key={f.chapter}
                  onClick={() => turnPage(i)}
                  aria-label={f.chapter}
                  aria-current={i === page ? "step" : undefined}
                  className="size-12 shrink-0 rounded-sm"
                >
                  <span className={`h-1.5 w-7 rounded-full ${i === page ? "bg-primary" : "bg-border"}`} />
                </Button>
              ))}
            </div>

            {page < folios.length - 1 ? (
              <Button
                variant="outline"
                onClick={() => turnPage(page + 1)}
                className="min-h-12 min-w-0 h-auto whitespace-normal rounded-sm px-3 py-3 text-xs leading-snug tracking-normal uppercase sm:justify-self-end"
              >
                {t.renovo.next}
                <ChevronRight className="shrink-0 rtl:rotate-180" aria-hidden="true" />
              </Button>
            ) : (
              <Button
                onClick={close}
                className="min-h-12 min-w-0 h-auto whitespace-normal rounded-sm px-3 py-3 text-xs leading-snug tracking-normal uppercase sm:justify-self-end"
              >
                {t.renovo.close}
              </Button>
            )}
          </div>
        )}

        {opened && !closing && page < folios.length - 1 && (
          <p className="mt-3 text-center text-sm text-muted-foreground">
            <Button variant="link" onClick={close} className="min-h-12 h-auto max-w-full whitespace-normal px-3 py-3 text-muted-foreground underline underline-offset-4 hover:text-primary">
              {t.renovo.closeAndGo}
            </Button>
          </p>
        )}
      </section>
    </main>
  );
}
