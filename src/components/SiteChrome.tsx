import { Link } from "@tanstack/react-router";

import { languages, useI18n } from "@/lib/i18n";
import logoGold from "@/assets/logo-gold.png.asset.json";


export function SiteHeader() {
  const { t, lang, setLang } = useI18n();
  const nav = [
    { to: "/", label: t.nav.renovo },
    { to: "/aplicativo", label: t.nav.app },
    { to: "/parceria", label: t.nav.partner },
  ] as const;
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-4">
        <Link to="/" className="group flex items-center gap-3">
          <img
            src={logoGold.url}
            alt="Logo Ação do Paraíso"
            width={36}
            height={36}
            className="h-9 w-9"
          />
          <span className="font-display text-xl tracking-[0.18em] uppercase gilt-text text-3d">
            Ação do Paraíso
          </span>
        </Link>

        <nav className="flex items-center gap-6 text-[0.72rem] tracking-[0.22em] uppercase text-3d">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-primary" }}
              inactiveProps={{ className: "text-muted-foreground hover:text-foreground" }}
              className="transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-border/40">
        <div
          role="group"
          aria-label={t.nav.language}
          className="mx-auto flex max-w-5xl flex-wrap items-center justify-end gap-4 px-6 py-1.5 text-[0.7rem] tracking-[0.12em]"
        >
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => setLang(l.code)}
              aria-pressed={lang === l.code}
              lang={l.code}
              className={`transition-colors ${lang === l.code ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="mt-24 border-t border-border/60 py-12">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <div className="rule-gold mx-auto mb-6 w-24" />
        <img
          src={logoGold.url}
          alt="Logo Ação do Paraíso"
          width={56}
          height={56}
          loading="lazy"
          className="mx-auto mb-3 h-14 w-14"
        />
        <p className="font-display text-lg text-muted-foreground">Ação do Paraíso</p>
        <p className="mt-2 text-xs tracking-widest text-muted-foreground uppercase">
          {t.footer.movement}
        </p>

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          {t.footer.policies}{" "}
          <a
            href="https://sites.google.com/view/acaoparaiso/termos"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary/90 underline-offset-4 hover:underline"
          >
            {t.footer.privacy}
          </a>
          {t.footer.dataProtection}{" "}
          <a
            href="https://sites.google.com/view/acaoparaiso/lgpd"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary/90 underline-offset-4 hover:underline"
          >
            LGPD
          </a>{" "}
          {t.footer.and}{" "}
          <a
            href="https://sites.google.com/view/acaoparaiso/cookies"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary/90 underline-offset-4 hover:underline"
          >
            {t.footer.cookies}
          </a>
          .
        </p>

        <div className="mt-6 flex items-center justify-center gap-5 text-muted-foreground">
          <a
            href="https://www.instagram.com/o_auxiliador/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram — Ação do Paraíso"
            className="transition-colors hover:text-primary"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 1.62c-3.15 0-3.5.01-4.74.07-.91.04-1.4.2-1.73.32-.43.17-.74.37-1.07.7-.33.33-.53.64-.7 1.07-.12.33-.28.82-.32 1.73-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.04.91.2 1.4.32 1.73.17.43.37.74.7 1.07.33.33.64.53 1.07.7.33.12.82.28 1.73.32 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c.91-.04 1.4-.2 1.73-.32.43-.17.74-.37 1.07-.7.33-.33.53-.64.7-1.07.12-.33.28-.82.32-1.73.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.04-.91-.2-1.4-.32-1.73a2.9 2.9 0 0 0-.7-1.07 2.9 2.9 0 0 0-1.07-.7c-.33-.12-.82-.28-1.73-.32-1.24-.06-1.59-.07-4.74-.07Zm0 2.76a5.46 5.46 0 1 1 0 10.92 5.46 5.46 0 0 1 0-10.92Zm0 9a3.54 3.54 0 1 0 0-7.08 3.54 3.54 0 0 0 0 7.08Zm6.95-9.22a1.28 1.28 0 1 1-2.55 0 1.28 1.28 0 0 1 2.55 0Z" />
            </svg>
          </a>
          <a
            href="https://www.youtube.com/@açãoparaíso"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube — Ação do Paraíso"
            className="transition-colors hover:text-primary"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M23.5 6.2a3 3 0 0 0-2.12-2.12C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.53A3 3 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3 3 0 0 0 2.12 2.12c1.88.53 9.38.53 9.38.53s7.5 0 9.38-.53a3 3 0 0 0 2.12-2.12C24 15.92 24 12 24 12s0-3.92-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
            </svg>
          </a>
        </div>

        <p className="mt-6 text-[0.66rem] tracking-widest text-muted-foreground/70 uppercase">
          © Março, 2024 · Ação do Paraíso
        </p>
      </div>
    </footer>
  );
}
