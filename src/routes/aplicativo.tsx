import { createFileRoute, Link } from "@tanstack/react-router";

import dawn from "@/assets/dawn.jpg";

export const Route = createFileRoute("/aplicativo")({
  head: () => ({
    meta: [
      { title: "Aplicativo — Ação do Paraíso" },
      {
        name: "description",
        content:
          "Instale o App Ação do Paraíso: quatro níveis de conteúdo, avaliações gratuitas nas mudanças de fase e métodos para a Plenitude Holística.",
      },
      { property: "og:title", content: "Aplicativo — Ação do Paraíso" },
      {
        property: "og:description",
        content:
          "Quatro níveis, avaliações gratuitas e métodos surpreendentes para desenvolver sua Plenitude Holística.",
      },
    ],
  }),
  component: AplicativoPage,
});

function AplicativoPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border/60">
        <img
          src={dawn}
          alt="Amanhecer dourado sobre montanhas e mar de nuvens"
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
            Quem não anseia um Mundo melhor?
          </h1>
          <div className="rule-gold mx-auto mt-8 w-40" />
          <p className="mt-8 text-base leading-relaxed text-muted-foreground">
            Mas para tê-lo, primeiro, demanda que às pessoas se tornem melhores. Para tanto: é
            necessário que todos atinjam seu potencial mental máximo; e, também, amplie à percepção
            da realidade no entorno. Para que tudo isso seja possível, precisamos, ainda, de um
            tempo de vida maior, por aqui.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="font-display text-3xl leading-snug text-foreground">
          A Ação do Paraíso divulga métodos surpreendentes, para que todos possam desenvolver sua
          Plenitude Holística.
        </h2>
        <p className="mt-6 text-muted-foreground">
          Difícil crer?!? Instale o Aplicativo em de seu dispositivo móvel ou desktop e VEJA!
        </p>

        <div className="mt-10 overflow-hidden rounded-sm border border-border">
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/HzpVZ-eDmY4"
              title="Apresentação — Ação do Paraíso"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-14 space-y-6 text-[0.95rem] leading-relaxed text-muted-foreground">
          <p>
            O conteúdo do App, esta dividido em quatro níveis; com avaliação gratuita nas mudanças
            de fase. Há uma taxa para obtenção do Aplicativo — voltada à manutenção da entidade e
            viabilidade da causa.
          </p>
          <p>
            Lembrando que em caso de não se atingir um coeficiente mínimo nas avaliações para
            elevação de categoria, é possível solicitar novo teste (também gratuito), após novo
            período de espera semelhante ao de permanência do atual estágio.
          </p>
          <p>
            Ou seja, submeter-se ao mesmo processo preparatório e avaliativo de ingresso [exigido
            aos nossos participantes] em nosso Movimento ultrarreligioso.
          </p>
          <p className="text-foreground">
            Então, não perca tempo, instale o ‘App Ação do Paraíso’ e boa jornada!
          </p>
        </div>

        <div className="mt-12 rounded-sm border border-primary/25 bg-card/60 p-8">
          <p className="text-[0.66rem] tracking-[0.32em] text-primary uppercase">
            Opção de idiomas — tradução parcial do conteúdo
          </p>
          <p className="mt-4 font-display text-2xl text-foreground">Inglês · Árabe · Hebraico</p>
          <p className="mt-2 text-xs tracking-widest text-muted-foreground">
            Aplicativo multiplataforma compatível com todos os dispositivos: VEJA
          </p>
        </div>

        <p className="mt-10 text-sm text-primary">
          Atenção! Necessário conexão à internet durante o uso do aplicativo.
        </p>

        <div className="mt-14 space-y-6 border-t border-border/60 pt-10 text-sm leading-relaxed text-muted-foreground">
          <p>
            <span className="text-foreground">Advertência:</span> O conteúdo apresentado neste App,
            é fruto do cruzamento de informações dos Escritos Sagrados [o segredo estava em todos]
            de algumas importantes Religiões. Mas a Ação do Paraíso esclarece que não possui nenhum
            vínculo legal com qualquer Instituição Religiosa mencionada em sua "narrativa" —
            conhecimento avançado do Plano Divino —, tanto neste website, quanto em seu app. De
            maneira que ela, se responsabiliza exclusiva e unicamente por suas interpretações das
            Profecias; e, ainda, por todos os dados de terceiros, trazido por ela, incluindo, o
            contexto qual é inserido.
          </p>
          <p>
            <span className="text-foreground">Aviso:</span> Ficam disponíveis, no Aplicativo, os
            estudos realizados dos métodos [relacionados à saúde] divulgados por nós. Seu empenho na
            prática destes [métodos], determinará se obterá resultados: a curto, médio ou longo
            prazo [consoante características e especificidades de cada protocolo].
          </p>
          <p>
            Importante salientar que toda comunicação realizada em nome de deidade, carece do
            escrutínio humano [e livre-arbítrio] em assimilar ou não. Esta, não configura uma
            exceção.
          </p>
        </div>

        <div className="mt-16 rounded-sm border border-border bg-card/60 p-8 text-center">
          <p className="text-muted-foreground">Você, criador de conteúdo, venha participar do:</p>
          <h3 className="mt-3 font-display text-3xl gilt-text">Programa Parceiro do Paraíso</h3>
          <p className="mt-4 text-sm text-muted-foreground">
            Onde proporcionará descontos e cashbacks para sua audiência, na obtenção de nosso App, e
            uma porcentagem para si [divulgador].
          </p>
          <Link
            to="/parceria"
            className="mt-7 inline-block rounded-sm bg-primary px-7 py-3 text-[0.66rem] tracking-[0.28em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
          >
            Acesse aqui
          </Link>
        </div>
      </section>
    </main>
  );
}
