import { Link } from "@tanstack/react-router";

const nav = [
  { to: "/", label: "Renovo" },
  { to: "/aplicativo", label: "Aplicativo" },
  { to: "/parceria", label: "Parceria" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-4">
        <Link to="/" className="group flex items-baseline gap-3">
          <span className="font-display text-xl tracking-[0.18em] uppercase gilt-text">
            Ação do Paraíso
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-[0.72rem] tracking-[0.22em] uppercase">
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
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 py-10">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <div className="rule-gold mx-auto mb-6 w-24" />
        <p className="font-display text-lg text-muted-foreground">Ação do Paraíso</p>
        <p className="mt-2 text-xs tracking-widest text-muted-foreground uppercase">
          Movimento ultrarreligioso · parceria@acaodoparaiso.org
        </p>
      </div>
    </footer>
  );
}
