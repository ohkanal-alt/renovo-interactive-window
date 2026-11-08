import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { useI18n } from "@/lib/i18n";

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

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => navigate({ to: "/aplicativo" }), 900);
  }, [navigate]);

  const folio = folios[page] ?? folios[0]!;

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="ember absolute top-24 left-[12%] h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
        <div
          className="ember absolute right-[8%] bottom-10 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <section className="mx-auto flex max-w-5xl flex-col items-center px-6 pt-16 pb-6 text-center">
        <p className="text-[0.66rem] tracking-[0.42em] text-muted-foreground uppercase">
          {t.renovo.eyebrow}
        </p>
        <h1 className="mt-4 font-display text-6xl leading-none gilt-text sm:text-7xl">Renovo</h1>
        <div className="rule-gold mt-6 w-40" />
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
          {opened
            ? t.renovo.hintOpen
            : t.renovo.hintClosed}
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-24">
        <div
          className="relative mx-auto"
          style={{ perspective: "2200px" }}
          aria-live="polite"
        >
          <div
            className={`relative mx-auto transition-[transform,opacity] duration-[900ms] ease-in-out preserve-3d ${
              closing ? "scale-90 opacity-0" : "scale-100 opacity-100"
            }`}
          >
            {!opened ? (
              <button
                onClick={() => setOpened(true)}
                aria-label={t.renovo.openBook}
                className="group relative mx-auto block w-full max-w-[340px] overflow-hidden rounded-sm ring-1 ring-primary/25 transition-transform duration-700 hover:-translate-y-2 hover:ring-primary/50"
                style={{ boxShadow: "var(--shadow-relic)" }}
              >
                <img
                  src={bookCover}
                  alt={t.renovo.coverAlt}
                  width={1024}
                  height={1280}
                  className="w-full"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent px-6 pt-14 pb-6 text-[0.66rem] tracking-[0.35em] text-primary uppercase text-3d">
                  {t.renovo.openBook}
                </span>
              </button>
            ) : (
              <div
                className="mx-auto grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-sm border border-primary/25 md:grid-cols-2"
                style={{ boxShadow: "var(--shadow-relic)" }}
              >
                {[folio.left, folio.right].map((column, ci) => (
                  <article
                    key={ci}
                    className={`relative min-h-[26rem] px-8 py-12 text-start sm:px-12 ${
                      ci === 0 ? "md:border-e md:border-ink/20" : ""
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
                        <h2 className="mt-2 font-display text-4xl text-ink">{folio.title}</h2>
                        <div className="mt-4 h-px w-20 bg-oxblood/40" />
                      </header>
                    )}
                    {column.map((paragraph, pi) => (
                      <p
                        key={pi}
                        className={`mb-5 font-display text-[1.2rem] leading-[1.75] text-ink ${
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
          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="rounded-sm border border-border px-5 py-2 text-[0.66rem] tracking-[0.28em] uppercase transition-colors hover:border-primary/60 hover:text-primary disabled:opacity-30"
            >
              {t.renovo.prev}
            </button>

            <div className="flex gap-2">
              {folios.map((f, i) => (
                <button
                  key={f.chapter}
                  onClick={() => setPage(i)}
                  aria-label={f.chapter}
                  className={`h-1.5 w-8 rounded-full transition-colors ${
                    i === page ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>

            {page < folios.length - 1 ? (
              <button
                onClick={() => setPage((p) => p + 1)}
                className="rounded-sm border border-border px-5 py-2 text-[0.66rem] tracking-[0.28em] uppercase transition-colors hover:border-primary/60 hover:text-primary"
              >
                {t.renovo.next}
              </button>
            ) : (
              <button
                onClick={close}
                className="rounded-sm bg-primary px-6 py-2.5 text-[0.66rem] tracking-[0.28em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
              >
                {t.renovo.close}
              </button>
            )}
          </div>
        )}

        {opened && !closing && page < folios.length - 1 && (
          <p className="mt-6 text-center text-xs text-muted-foreground">
            <button onClick={close} className="underline underline-offset-4 hover:text-primary">
              {t.renovo.closeAndGo}
            </button>
          </p>
        )}
      </section>
    </main>
  );
}
