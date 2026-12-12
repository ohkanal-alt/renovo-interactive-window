import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { dictionaries, currentLang, useI18n, usePageMeta } from "@/lib/i18n";
import { playSound, prepareSound, BOOK_OPEN_SOUND, PAGE_TURN_SOUND } from "@/lib/click-sound";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ChevronDown, BookOpen, X } from "lucide-react";

import bookCover from "@/assets/book-cover.jpg";
import parchment from "@/assets/parchment.jpg";

export const Route = createFileRoute("/")({
  head: () => {
    const meta = dictionaries[currentLang()].meta.home;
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
  component: RenovoPage,
});

function RenovoPage() {
  const navigate = useNavigate();
  const { t } = useI18n();
  usePageMeta("home");
  const folios = t.renovo.folios;
  const [opened, setOpened] = useState(false);
  const [page, setPage] = useState(0);
  const [closing, setClosing] = useState(false);
  const bookRef = useRef<HTMLDivElement>(null);
  const [side, setSide] = useState(0);
  const [small, setSmall] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    prepareSound(BOOK_OPEN_SOUND);
  }, []);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 1023px)");
    const on = () => setSmall(mql.matches);
    on();
    mql.addEventListener("change", on);
    return () => mql.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (opened && window.matchMedia("(max-width: 1023px)").matches) {
      bookRef.current?.focus({ preventScroll: true });
      bookRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [opened, page, side]);

  const [moreBelow, setMoreBelow] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const check = () => {
      const el = bookRef.current;
      if (!el || !window.matchMedia("(max-width: 1023px)").matches) return setMoreBelow(false);
      setMoreBelow(el.getBoundingClientRect().bottom > window.innerHeight - 40);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [opened, page, side]);

  const flip = () => playSound(PAGE_TURN_SOUND);
  const turnPage = (nextPage: number) => {
    if (nextPage !== page || side !== 0) flip();
    setPage(nextPage);
    setSide(0);
  };
  const isFirst = page === 0 && (!small || side === 0);
  const isLast = page === folios.length - 1 && (!small || side === 1);
  const goPrev = () => {
    if (isFirst) return;
    flip();
    if (small && side === 1) return setSide(0);
    setPage(page - 1);
    setSide(small ? 1 : 0);
  };
  const goNext = () => {
    if (isLast) return;
    flip();
    if (small && side === 0) return setSide(1);
    setPage(page + 1);
    setSide(0);
  };
  const onTouchStart = (e: TouchEvent) => {
    touchX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchX.current;
    touchX.current = null;
    const end = e.changedTouches[0]?.clientX;
    if (start == null || end == null || Math.abs(end - start) < 50) return;
    const forward = (end < start) !== (document.documentElement.dir === "rtl");
    if (forward) goNext();
    else goPrev();
  };

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => navigate({ to: "/aplicativo" }), 900);
  }, [navigate]);

  const folio = folios[page] ?? folios[0];
  if (!folio) return null;

  return (
    <main className="relative overflow-x-clip">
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
          tabIndex={-1}
          className="relative mx-auto scroll-mt-44 outline-none sm:scroll-mt-28"
          style={{ perspective: "2200px" }}
          aria-live="polite"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className={`relative mx-auto transition-[transform,opacity] duration-[900ms] ease-in-out motion-reduce:transition-none preserve-3d ${
              closing ? "scale-90 opacity-0" : "scale-100 opacity-100"
            }`}
          >
            {!opened ? (
              <Button
                variant="ghost"
                onClick={() => {
                  playSound(BOOK_OPEN_SOUND);
                  setOpened(true);
                }}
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
                <span className="flex min-h-[2.8rem] items-center justify-center gap-2 whitespace-normal gilt-surface px-3 py-2 text-sm font-bold tracking-normal text-primary-foreground uppercase">
                  <BookOpen className="size-5 shrink-0" aria-hidden="true" />
                  {t.renovo.openBook}
                </span>
              </Button>
            ) : (
              <div
                className="mx-auto grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-sm border border-primary/25 lg:grid-cols-2"
                style={{ boxShadow: "var(--shadow-relic)" }}
              >
                {[folio.left, folio.right].map((column, ci) => (
                  <article
                    key={`${page}-${ci}`}
                    className={`${small && ci !== side ? "hidden" : ""} ${small ? "animate-in fade-in slide-in-from-right-8 rtl:slide-in-from-left-8 duration-500 motion-reduce:animate-none" : ""} relative min-w-0 px-5 pt-7 pb-14 text-start sm:px-8 sm:pt-9 sm:pb-16 lg:min-h-[26rem] lg:px-10 lg:py-12 ${
                      ci === 0 ? "border-b border-ink/20 lg:border-b-0 lg:border-e" : ""
                    }`}
                    style={{
                      backgroundImage: `url(${parchment})`,
                      backgroundSize: "cover",
                      boxShadow: "var(--shadow-page)",
                    }}
                  >
                    {ci === 0 && (
                      <header className="mb-6">
                        <p className="text-xs tracking-normal text-oxblood/70 uppercase">
                          {folio.chapter}
                        </p>
                        <h2 className="mt-2 font-display text-3xl leading-tight break-words tracking-normal text-ink sm:text-4xl">{folio.title}</h2>
                        <div className="mt-4 h-px w-20 bg-oxblood/40" />
                      </header>
                    )}
                    {column.map((paragraph, pi) => (
                      <p
                        key={pi}
                        className={`mx-auto mb-5 max-w-prose whitespace-normal font-display text-xl leading-[1.65] [overflow-wrap:anywhere] text-ink sm:leading-[1.75] ${
                          ci === 0 && pi === 0 ? "drop-cap" : ""
                        }`}
                      >
                        {paragraph.replace(/\u00a0/g, " ")}
                      </p>
                    ))}
                    {ci === 1 && page === folios.length - 1 && (
                      <p className="mt-8 mb-5 font-display text-xl leading-relaxed break-words text-end text-ink">
                        {t.renovo.signature}
                      </p>
                    )}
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
          <div className="sticky bottom-0 z-30 lg:hidden h-0">
            {moreBelow && (
              <button
                type="button"
                onClick={() => window.scrollBy({ top: window.innerHeight * 0.6, behavior: "smooth" })}
                aria-label={t.renovo.scrollMore}
                className="absolute bottom-[6.5rem] left-1/2 flex -translate-x-1/2 items-center gap-0.5 whitespace-nowrap rounded-full gilt-surface px-2 py-1 text-[0.6rem] font-bold text-primary-foreground uppercase shadow-lg animate-bounce motion-reduce:animate-none"
              >
                {t.renovo.scrollMore}
                <ChevronDown className="size-3" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
        {opened && !closing && (
          <div className="sticky bottom-0 z-30 mx-auto mt-4 grid max-w-4xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-2 gap-y-1 border-t border-border bg-background px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:static lg:mt-8 lg:gap-3 lg:border-0 lg:bg-transparent lg:p-0">
            <Button
              variant="outline"
              onClick={goPrev}
              disabled={isFirst}
              className="h-auto min-h-12 min-w-0 whitespace-normal rounded-sm px-2 py-2 text-xs leading-snug tracking-normal uppercase lg:justify-self-start lg:px-3"
            >
              <ChevronLeft className="shrink-0 rtl:rotate-180" aria-hidden="true" />
              {t.renovo.prev}
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={close}
              aria-label={t.renovo.closeAndGo}
              title={t.renovo.closeAndGo}
              className="size-12 shrink-0 rounded-sm lg:hidden"
            >
              <X aria-hidden="true" />
            </Button>

            <div className="order-last col-span-3 flex min-w-0 justify-center lg:order-none lg:col-span-1 lg:col-start-2 lg:row-start-1">
              {folios.map((f, i) => (
                <Button
                  variant="ghost"
                  size="icon"
                  key={f.chapter}
                  onClick={() => turnPage(i)}
                  aria-label={f.chapter}
                  aria-current={i === page ? "step" : undefined}
                  title={f.chapter}
                  className="size-12 shrink-0 rounded-sm"
                >
                  <span className={`h-1.5 w-7 rounded-full ${i === page ? "bg-primary" : "bg-border"}`} />
                </Button>
              ))}
            </div>

            {!isLast ? (
              <Button
                variant="outline"
                onClick={goNext}
                className="h-auto min-h-12 min-w-0 whitespace-normal rounded-sm px-2 py-2 text-xs leading-snug tracking-normal uppercase lg:justify-self-end lg:px-3"
              >
                {t.renovo.next}
                <ChevronRight className="shrink-0 rtl:rotate-180" aria-hidden="true" />
              </Button>
            ) : (
              <Button
                onClick={close}
                className="h-auto min-h-12 min-w-0 whitespace-normal rounded-sm px-2 py-2 text-xs leading-snug tracking-normal uppercase lg:justify-self-end lg:px-3"
              >
                {t.renovo.close}
              </Button>
            )}
          </div>
        )}

        {opened && !closing && page < folios.length - 1 && (
          <p className="mt-3 hidden text-center text-sm text-muted-foreground lg:block">
            <Button variant="link" onClick={close} className="min-h-12 h-auto max-w-full whitespace-normal px-3 py-3 text-muted-foreground underline underline-offset-4 hover:text-primary">
              {t.renovo.closeAndGo}
            </Button>
          </p>
        )}
      </section>
    </main>
  );
}
