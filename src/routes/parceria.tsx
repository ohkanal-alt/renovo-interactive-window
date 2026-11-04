import { createFileRoute } from "@tanstack/react-router";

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
    ],
  }),
  component: ParceriaPage,
});

const vantagens = [
  "Primeira e mais importante: servir ao propósito Divino.",
  "Colaborar de maneira efetiva na melhoria da humanidade (crença).",
  "Acesso gratuito ao curso [App] de ingresso ao nosso Movimento.",
  "Opção de Certificar-se [facultativo].",
  "Distribuir CUPONS de desconto e cashback à seus seguidores.",
  "Retorno financeiro ao seu Canal / Rede Social / Etc.",
];

function ParceriaPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <p className="text-[0.66rem] tracking-[0.42em] text-muted-foreground uppercase">
        Programa de divulgação
      </p>
      <h1 className="mt-5 font-display text-5xl gilt-text">Parceiro do Paraíso</h1>
      <div className="rule-gold mt-7 w-40" />

      <div className="mt-10 space-y-6 leading-relaxed text-muted-foreground">
        <p className="text-foreground">Seja bem-vindo!</p>
        <p>
          Acreditamos que o elemento humano foi Criado para executar o Plano Divino, neste mundo; e,
          esta Obra, chegou numa etapa que se faz necessária a participação de um número substancial
          de "operários preparados".
        </p>
        <p>Portanto, precisamos convocá-los. Para tal, é imprescindível: divulgação.</p>
        <p>
          Este programa nasce com a missão de cumprir o propósito de reunir os Eleitos para formar a
          Força, neste Mundo, que viabilizará a Grande Fundação.
        </p>
        <p className="font-display text-2xl text-foreground">
          Venha fazer parte da equipe de multiplicadores do Paraíso.
        </p>
      </div>

      <h2 className="mt-14 text-[0.66rem] tracking-[0.32em] text-primary uppercase">Vantagens</h2>
      <ul className="mt-6 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
        {vantagens.map((v) => (
          <li key={v} className="bg-card/70 p-6 text-sm leading-relaxed text-muted-foreground">
            {v}
          </li>
        ))}
      </ul>

      <div className="mt-14 rounded-sm border border-primary/25 bg-card/60 p-8 text-center">
        <p className="text-foreground">Não perca tempo!</p>
        <p className="mt-3 text-sm text-muted-foreground">
          Melhorar o mundo será mais fácil do que pensa:
        </p>
        <a
          href="#"
          aria-label="VEJA — em breve"
          className="gilt-surface mt-6 inline-block rounded-sm px-12 py-3 font-display text-lg uppercase tracking-[0.3em] text-[var(--primary-foreground)] shadow-relic transition-transform hover:scale-105"
        >
          Veja
        </a>
        <p className="mt-6 text-sm text-muted-foreground">
          'Venha fazer parte deste time, e juntos: "mandar brasa"!
        </p>
      </div>
    </main>
  );
}
