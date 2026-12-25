import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "pt" | "en" | "ar" | "he";

export const languages: { code: Lang; label: string }[] = [
  { code: "pt", label: "Português" },
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
  { code: "he", label: "עברית" },
];

// Renders copy with *asterisks* around the words that should be emphasized.
export function RichText({ text, className }: { text: string; className?: string }) {
  const parts = text.split("*");
  return (
    <span className={className}>
      {parts.map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : part))}
    </span>
  );
}

export type Folio = { chapter: string; title: string; left: string[]; right: string[] };

export type PolicyKey = "privacy" | "lgpd" | "cookies";
export type PolicyBlock = { kind: "heading" | "paragraph"; text: string } | { kind: "list"; items: string[] };
export type PolicyDocument = { title: string; blocks: PolicyBlock[] };

// Preserve the supplied legal documents verbatim in their original language.
const legalDocuments: Record<PolicyKey, PolicyDocument> = {
  "cookies": {
    "title": "Cookies",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "A AEP utiliza cookies em seu website para melhorar a experiência do usuário:"
      },
      {
        "kind": "heading",
        "text": "Política de Cookies."
      },
      {
        "kind": "paragraph",
        "text": "Esta política descreve como a AEP utiliza cookies. De agora em diante, chamaremos de “Política”. O objetivo desta Política é fornecer ao usuário dos serviços e/ou sites da AEP (aqui coletivamente chamados de “Serviços”), informações claras sobre as finalidades para as quais a AEP utiliza cookies e suas opções de gerenciamento de configurações."
      },
      {
        "kind": "heading",
        "text": "O que são cookies?"
      },
      {
        "kind": "paragraph",
        "text": "Cookies são pequenos pedaços de texto que são baixados para o seu dispositivo quando, por exemplo, você visita um site."
      },
      {
        "kind": "heading",
        "text": "Como usamos cookies?"
      },
      {
        "kind": "paragraph",
        "text": "Tipo de cookie -  Finalidade:"
      },
      {
        "kind": "paragraph",
        "text": "Cookies estritamente necessários    Esses cookies são fundamentais para o uso dos recursos de nosso site, como fornecer conteúdo de forma técnica, definir suas preferências de privacidade, fazer login, fazer donativos de gratidão e preencher formulários. Sem esses cookies, nossos Serviços não podem ser prestados. Portanto, não é possível recusá-los."
      },
      {
        "kind": "paragraph",
        "text": "Opcionais / Funcionais    Esses cookies permitem que nosso site memorize as escolhas feitas por você, como seu nome de usuário ou a região em que você está, e forneçam recursos e conteúdo aprimorados e personalizados. Eles podem, por exemplo, ser usados para memorizar as alterações feitas em partes personalizáveis de páginas da Web. Esses cookies memorizam as escolhas que você faz para aprimorar sua experiência. Se você não permitir esses cookies, algumas escolhas feitas em visitas anteriores aos nossos Serviços não serão salvas."
      },
      {
        "kind": "paragraph",
        "text": "Os cookies ajudam a navegar entre as páginas de forma eficiente."
      },
      {
        "kind": "paragraph",
        "text": "A AEP utiliza duas categorias principais de cookies: cookies estritamente necessários e cookies opcionais:"
      },
      {
        "kind": "heading",
        "text": "Cookies estritamente necessários"
      },
      {
        "kind": "paragraph",
        "text": "Esses cookies são definidos pela AEP e são fundamentais para a navegabilidade em nosso site e na utilização dos recursos de nossos Serviços, como, por exemplo, quando você acessa a página dos donativos de gratidão, fazer login ou preencher formulários. Sem esses cookies, nossos Serviços não podem ser prestados. Portanto, não é possível recusá-los."
      },
      {
        "kind": "heading",
        "text": "Cookies opcionais"
      },
      {
        "kind": "paragraph",
        "text": "Esses Cookies - Opcionais - Funcionais - são definidos pela AEP, no entanto, você possui a liberdade de ativá-lo ou não no Painel de Cookies apresentado na página inicial do site."
      },
      {
        "kind": "paragraph",
        "text": "Você também pode gerenciar os Cookies pelo seu Navegador:"
      },
      {
        "kind": "heading",
        "text": "Configurações do navegador Web"
      },
      {
        "kind": "paragraph",
        "text": "As configurações do seu navegador também podem ser ajustadas para aceitar, recusar e/ou excluir cookies. Para isso, siga as instruções que geralmente estão em “Ajuda”, “Ferramentas” ou “Editar” nas configurações de seu navegador."
      },
      {
        "kind": "paragraph",
        "text": "Caso você configure seu navegador para recusar cookies, talvez não seja possível usar todos os recursos do site da AEP."
      },
      {
        "kind": "heading",
        "text": "Identificadores de dispositivos móveis"
      },
      {
        "kind": "paragraph",
        "text": "O sistema operacional do seu dispositivo móvel pode fornecer opções adicionais baseadas em interesse ou para redefinição dos identificadores de dispositivos móveis. Por exemplo, você pode usar a configuração “Permitir que aplicativos solicitem rastreamento” (em dispositivos iOS) ou “Retirar anúncios baseados em interesse” (em dispositivos Android). Essas configurações permitem limitar o uso de informações sobre a utilização de apps para fins de veiculação de anúncios personalizados."
      },
      {
        "kind": "heading",
        "text": "Publicidade baseada em interesse"
      },
      {
        "kind": "paragraph",
        "text": "A AEP não adota recursos para captar preferências do usuário com finalidade publicitária em seu site."
      },
      {
        "kind": "heading",
        "text": "Atualizações nesta Política."
      },
      {
        "kind": "paragraph",
        "text": "A AEP pode, ocasionalmente, realizar alterações e atualizações nesta Política."
      },
      {
        "kind": "paragraph",
        "text": "Quando tais mudanças nesta Política forem relevantes, o usuário será avisado de forma visível, conforme apropriado diante das circunstâncias. Por exemplo, pode ser mostrado um aviso em destaque na página inicial do site da AEP, envio de um e-mail ou uma notificação em seu dispositivo móvel."
      },
      {
        "kind": "heading",
        "text": "Como entrar em contato com a AEP"
      },
      {
        "kind": "paragraph",
        "text": "Primeiramente, agradecemos a leitura de Política da AEP. E, em caso de dúvidas sobre esta Política de Cookies, entre em contato com o Encarregado da Proteção de Dados (DPO) pelo e-mail acaodoparaiso@mail.com."
      },
      {
        "kind": "paragraph",
        "text": "Esta Política de Cookies está em vigor desde sua publicação."
      }
    ]
  },
  "lgpd": {
    "title": "Política de Proteção de Dados Pessoais - LGPD",
    "blocks": [
      {
        "kind": "heading",
        "text": "Compromisso da Ação Ecumênica do Paraíso (Ação do Paraíso) com a Privacidade e Proteção de Dados Pessoais"
      },
      {
        "kind": "paragraph",
        "text": "A AÇÃO ECUMÊNICA DO PARAÍSO, doravante denominada AEP, valoriza a privacidade e autonomia dos usuários de sua plataforma virtual e reconhecem a importância da proteção dos seus dados pessoais."
      },
      {
        "kind": "paragraph",
        "text": "Assim, como parte de seu compromisso, estabeleceu a Política de Proteção de Dados Pessoais, cujos termos formalizam o comprometimento e descreve como seus dados são tratados."
      },
      {
        "kind": "heading",
        "text": "Encarregado de Proteção de Dados - DPO"
      },
      {
        "kind": "paragraph",
        "text": "O Encarregado de Proteção de Dados Pessoais (Data Protection Officer - DPO) é responsável pelo atendimento aos Titulares de Dados Pessoais, tratamento dos fluxos e compromissos de proteção e segurança da informação da AEP. Caso tenha dúvidas sobre a Política de Proteção de Dados, entre em contato através do e-mail: acaodoparaiso@mail.com."
      },
      {
        "kind": "heading",
        "text": "Atendimento aos Titulares de Dados Pessoais especificamente sobre o Tratamento de seus Dados Pessoais"
      },
      {
        "kind": "paragraph",
        "text": "O canal de atendimento direto aos Titulares de Dados Pessoais, é monitorado pelo DPO. Caso possua dúvidas sobre a Política de Proteção de Dados, entre em contato diretamente através do e-mail: acaodoparaiso@mail.com."
      },
      {
        "kind": "paragraph",
        "text": "Todas as solicitações ao DPO serão analisadas e receberão uma resposta em até 15 dias, a contar da data do requerimento, conforme cada caso."
      },
      {
        "kind": "heading",
        "text": "Segurança da Informação"
      },
      {
        "kind": "paragraph",
        "text": "A segurança dos seus dados pessoais é de extrema importância, por isso a AEP se esforça, ao máximo, para protegê-los contra uso indevido, interferência, perda, acesso não autorizado, modificação ou divulgação. Para tanto, diversas medidas de segurança são adotadas para auxiliar na proteção dos seus dados pessoais, como a implementação de controles de acesso, utilização de firewalls e servidores seguros, dentre outros, além da implementação de um amplo programa de governança e privacidade, no qual todos os funcionários, colaboradores, parceiros e voluntários da AEP são periodicamente treinados e conscientizados sobre o compromisso de manter sigilo absoluto sobre as informações e dados pessoais a que, porventura tenham acesso, adotando, assim, as melhores práticas de tratamento de dados pessoais."
      }
    ]
  },
  "privacy": {
    "title": "Política de Privacidade e Termos de Uso",
    "blocks": [
      {
        "kind": "paragraph",
        "text": "A AEP - AÇÃO ECUMÊNICA DO PARAÍSO (Ação do Paraíso), deseja que a sua experiência com a doutrina ecumênica, por meio desse website, crie um sentimento de alegria e satisfação. Assim, respeitando os dispositivos da Lei nº 13.709/2018 - LGPD - Lei Geral de Proteção de Dados, a AEP estabeleceu a presente Política de Privacidade e Termos de Uso, com o objetivo de assegurar que seus direitos, conforme estabelecidos na LGPD, sejam observados, com relação ao nosso website: https://www.acaoparaiso.org."
      },
      {
        "kind": "paragraph",
        "text": "As informações e materiais contidos neste website são adequados ao território brasileiro, portanto ao acessá-lo você reconhece e concorda que, salvo quando expressamente indicado, este website é destinado ao uso no Brasil e será regido de acordo com a legislação brasileira."
      },
      {
        "kind": "paragraph",
        "text": "Todas as imagens e textos, sons, fotografias, gráficos personalizados, ícones, assim como o conjunto de imagem do website, são protegidos pela legislação de direitos autorais do Brasil e acordos internacionais aplicáveis, de modo que são de propriedade da AEP ou utilizados com a permissão de seu Titular."
      },
      {
        "kind": "paragraph",
        "text": "Exceto quando expressamente autorizado, é estritamente proibido: vender, licenciar, alugar, modificar, distribuir, copiar, reproduzir, transmitir, exibir publicamente, executar, publicar, adaptar, modificar ou criar obras derivadas, informações ou serviços a partir do conteúdo deste website. Sem prejuízo das limitações acima, você poderá imprimir ou baixar informações a partir do website, limitando-se apenas para uso exclusivamente pessoal e doméstico, desde que você mantenha intactas todas as notas de reservas de direitos e outros avisos de propriedade da AEP."
      },
      {
        "kind": "paragraph",
        "text": "O acesso a este website pode, eventualmente, ser prejudicado por falhas não atribuídas à AEP, tais como: indisponibilidade de acesso à internet por provedor e/ou estrutura computacional de acesso independentes. A AEP, portanto, não fornece qualquer garantia com relação a qualquer tempo de inatividade, atraso ou erros na transmissão ou entrega de quaisquer informações por meio do website."
      },
      {
        "kind": "paragraph",
        "text": "Por fim, ao utilizar este website, você concorda que nenhuma das partes envolvidas na criação, produção ou distribuição deste website é responsável por quaisquer danos diretos, incidentais, consequenciais, indiretos ou punitivos, ou quaisquer outras perdas, custos ou despesas de qualquer tipo, incluindo custas judiciais, honorários de peritos ou outras despesas, que possam surgir, direta ou indiretamente por meio do acesso, utilização, aplicação ou navegação deste website ou por meio da descarga (download) de quaisquer materiais, dados, textos, imagens, vídeos ou áudios a partir deste website, incluindo mas não se limitando a qualquer dano causado por vírus, bugs, ação humana ou omissão, ou qualquer outro sistema de computador, linha telefônica, hardware software ou mau funcionamento do programa, todos e quaisquer outros erros, falhas ou atrasos em transmissões de computador ou conexões de rede."
      },
      {
        "kind": "paragraph",
        "text": "Assim, a Política de Privacidade da AEP, se soma aos Termos de Uso conforme abaixo:"
      },
      {
        "kind": "heading",
        "text": "Finalidade"
      },
      {
        "kind": "paragraph",
        "text": "Nossa Política de Privacidade e Termos de Uso tem como finalidade a transparência, para com nossos Membros e Frequentadores, em observância ao art. 7º, incisos I e V da LGPD."
      },
      {
        "kind": "paragraph",
        "text": "Objetivando salvaguardar os direitos de nossos Membros e Frequentadores, a AEP busca, continuamente, adequar seus processos, para se manter em conformidade com as regras da LGPD."
      },
      {
        "kind": "paragraph",
        "text": "Ao acessar nosso website, o usuário aceita a nossa Política de Privacidade e Termos de Uso. Caso não concorde com a nossa Política de Privacidade e Termos de Uso, solicitamos que não continue sua navegação e não forneça qualquer dos seus dados pessoais."
      },
      {
        "kind": "heading",
        "text": "Objetivo e Abrangência"
      },
      {
        "kind": "paragraph",
        "text": "A presente Política de Privacidade abrange a coleta e tratamento de seus dados pessoais. No caso de coleta de dados sensíveis, estes são tratados com todo o sigilo e as práticas adotadas são descritas na presente Política de Privacidade e Termos de Uso."
      },
      {
        "kind": "paragraph",
        "text": "O objetivo desta Política de Privacidade e Termos de Uso é informá-lo:"
      },
      {
        "kind": "paragraph",
        "text": "1.    sobre os tipos de dados pessoais que podemos coletar e como eles podem ser tratados;"
      },
      {
        "kind": "paragraph",
        "text": "2.    que o compartilhamento de seus dados pessoais para outras organizações é realizado somente quando se tratar de uma exigência da LGPD, em especial observando-se o artigo 7ª da LGPD;"
      },
      {
        "kind": "paragraph",
        "text": "3.    que seus dados pessoais serão coletados para finalidade específica e não serão utilizados para outras finalidades que não as aqui estabelecidas;"
      },
      {
        "kind": "paragraph",
        "text": "4.    sobre as medidas de segurança aplicadas, as quais visam prevenir perda, mau uso ou alteração dos dados pessoais fornecidos e que estão sob controle da AEP."
      },
      {
        "kind": "paragraph",
        "text": "5.    que para garantir que a comunicação entre o Usuário e a AEP seja efetiva, ao final do preenchimento dos diversos formulários, abaixo identificados, é aplicado o dispositivo reCaptcha - não sou um robô, que ajuda os websites a se protegerem de spam e atividades abusivas, por meio de identificação de usuários humanos."
      },
      {
        "kind": "heading",
        "text": "Direito dos Titulares"
      },
      {
        "kind": "paragraph",
        "text": "Em conformidade com o Capítulo III da LGPD, a AEP tem por política assegurar os direitos dos titulares, em especial:"
      },
      {
        "kind": "paragraph",
        "text": "I.    Confirmação da existência de tratamento: o Titular de Dados Pessoais pode contatar a AEP, por meio de seus canais de comunicação, acima elencados, para saber se há dados pessoais de sua titularidade sendo tratado pela AEP;"
      },
      {
        "kind": "paragraph",
        "text": "II.    Acesso aos dados: o Titular de Dados Pessoais pode ter acesso aos seus dados pessoais, todavia antes de acessar os mesmos, a AEP deverá confirmar se o solicitante é realmente o Titular daqueles dados pessoais, a fim de se evitar um incidente de segurança, fornecendo dados pessoais para aquele que não é o referido Titular."
      },
      {
        "kind": "paragraph",
        "text": "III.    Correção de dados incompletos, inexatos ou desatualizados: Quando o Titular de Dados Pessoais identificar a inexatidão de seus dados pessoais, poderá requerer, por meio dos canais de comunicação acima elencados, a correção dos mesmos."
      },
      {
        "kind": "paragraph",
        "text": "IV.    Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade com o disposto nesta Lei: a AEP tem o compromisso de coletar apenas dados pessoais estritamente necessários ao desempenho de sua Missão, porém caso o Titular de Dados Pessoais identifique algum dado pessoal que esteja sendo tratado em desconformidade com a LGPD, poderá requerer que este dado pessoal seja eliminado do Banco de Dados da AEP, todavia, caso o dado pessoal em questão, deva ser mantido para o cumprimento de obrigação legal ou regulatória, conforme previsto no artigo 7º, inciso II, a AEP informará o respectivo Titular de Dados Pessoais desta impossibilidade."
      },
      {
        "kind": "paragraph",
        "text": "V.    Portabilidade dos dados para outra instituição: o Titular de Dados Pessoais poderá requerer, de forma expressa (escrita), a portabilidade de seus dados pessoais para outra instituição religiosa, todavia a AEP se reserva ao direito de manter sob sigilo, informações que sejam consideradas como segredo institucional. O requerimento deverá ser encaminhado para o e-mail: acaodoparaiso@mail.com. O encarregado de dados (DPO) analisará a adequação e viabilidade para atendimento da solicitação."
      },
      {
        "kind": "paragraph",
        "text": "VI.    Eliminação dos dados pessoais tratados com o consentimento do titular, exceto nas hipóteses previstas no artigo 16 da LGPD, que determina que a AEP deverá manter dados pessoais para o cumprimento de obrigação legal ou os dados anonimizados, não podendo ser acessados por terceiros. O requerimento para eliminação dos dados pessoais deverá ser encaminhado para o e-mail: acaodoparaiso@mail.com. Após a verificação da correta identificação do requerente, se ele é de fato o Titular dos Dados Pessoais, objeto do requerimento, serão tomadas as medidas cabíveis, para atendimento ao requerimento."
      },
      {
        "kind": "paragraph",
        "text": "VII.    Informação das entidades públicas ou privadas com as quais a AEP realizou uso compartilhado de dados: cabe ressaltar que a AEP somente poderá compartilhar dados pessoais, por força do artigo 7º, inciso II, para o cumprimento de obrigação legal ou regulatória, mas caso o Titular de Dados Pessoais assim o requeira deverá encaminhar e-mail para: acaodoparaiso@mail.com."
      },
      {
        "kind": "paragraph",
        "text": "VIII.    Informação sobre a possibilidade de não fornecer consentimento e sobre as consequências da negativa. Em havendo este interesse, o Titular de Dados Pessoais deverá encaminhar e-mail para: acaodoparaiso@mail.com."
      },
      {
        "kind": "paragraph",
        "text": "IX.    Revogação do consentimento: O Titular de Dados Pessoais poderá, a qualquer tempo, revogar seu consentimento para o tratamento de seus dados pessoais, porém a revogação tem efeito, a partir do requerimento de revogação, não tendo a obrigação por parte da AEP de eliminar dados pessoais que se tornaram públicos, como no caso de relato de experiência de fé, divulgação de imagem previamente autorizada pelo Titular de Dados Pessoais. A solicitação para revogação do consentimento deverá ser encaminhada para o e-mail: acaodoparaiso@mail.com."
      },
      {
        "kind": "paragraph",
        "text": "Demais situações não previstas na presente Política de Privacidade e Termos de Uso serão analisadas, caso a caso, por um Comitê de Privacidade, sob a coordenação do Encarregado de Proteção de Dados Pessoais (DPO)."
      },
      {
        "kind": "heading",
        "text": "Endereço de IP"
      },
      {
        "kind": "paragraph",
        "text": "Podemos coletar informações sobre seu computador, incluindo, quando disponível, seu endereço de IP, dados sobre seu sistema operacional e tipo de navegador, apenas para a finalidade de melhorar a administração de nossas soluções, sistemas e tecnologias. Apesar desta coleta, nenhum indivíduo é identificado de forma isolada."
      },
      {
        "kind": "paragraph",
        "text": "Para assegurar o princípio de transparência, uma Política de Cookies está disponível no website, onde o Usuário tem informações sobre quais cookies são necessários e quais ele terá a opção de habilitá-los ou não."
      },
      {
        "kind": "heading",
        "text": "Coleta e Uso de Dados Pessoais"
      },
      {
        "kind": "paragraph",
        "text": "Por meio do nosso website, podemos coletar os seguintes dados pessoais com a respectiva finalidade:"
      },
      {
        "kind": "heading",
        "text": "Registro de Membro e Programa de Níveis"
      },
      {
        "kind": "paragraph",
        "text": "Para o primeiro acesso, o Usuário deverá se cadastrar, fornecendo:"
      },
      {
        "kind": "list",
        "items": [
          "Nome completo",
          "CPF",
          "E-mail e senha, estes dois últimos dados são para garantir o sigilo e controle de seu acesso."
        ]
      },
      {
        "kind": "heading",
        "text": "Colaboração Monetária"
      },
      {
        "kind": "paragraph",
        "text": "A qualquer momento, o Usuário pode oferecer sua Colaboração em Prol da Causa, tendo algumas opções para realização de sua oferta."
      },
      {
        "kind": "list",
        "items": [
          "O Usuário tem a opção de escolher a forma de colaboração, por transferência  Bancária ou PIX.",
          "Sabendo que o seu pagamento não é obrigatório e deixar de pagá-lo não dará causa a protesto, a cobrança judicial ou extrajudicial, nem a inserção de seu nome em cadastro de restrição ao crédito”."
        ]
      },
      {
        "kind": "heading",
        "text": "Fale Conosco"
      },
      {
        "kind": "paragraph",
        "text": "Todos os contatos através de comunicação via email, mantendo-se a privacidade."
      },
      {
        "kind": "heading",
        "text": "Divulgação dos Dados Pessoais"
      },
      {
        "kind": "paragraph",
        "text": "Não divulgamos os dados pessoais coletados em nosso website para quaisquer outras organizações, apenas os Operadores de Dados Pessoais, por nós contratados, como provedor de internet, banco de dados em nuvem, instituição financeira para emissão de boleto etc., que suportam as atividades de nosso website podem ter acesso ao conjunto de dados pessoais coletados, todavia estes não têm acesso ao conteúdo dos dados pessoais. Assim, por exemplo, quando a AEP armazena os dados pessoais e informações em um ambiente em nuvem, a empresa contratada disponibiliza o espaço para, ali, realizar a guarda dos arquivos, porém sem qualquer acesso aos dados pessoais em si."
      },
      {
        "kind": "heading",
        "text": "Segurança"
      },
      {
        "kind": "paragraph",
        "text": "A AEP adota medidas de segurança para garantir o sigilo e a confidencialidade de seus dados pessoais, assim nossa instituição conta com barreiras de segurança, como firewall, IPS, VPN entre outros dispositivos de segurança. Igualmente a segregação de pastas e o controle de acesso por login e senha, a fim de se garantir que somente as pessoas autorizadas tenham acesso a determinadas informações são parte das boas práticas de governança da AEP."
      },
      {
        "kind": "paragraph",
        "text": "Igualmente a AEP mantém sistemática de backups periódicos, para que os dados pessoais e informações tratados sejam preservados quanto à qualidade, confiabilidade, integridade e disponibilidade."
      },
      {
        "kind": "heading",
        "text": "Atualizações e/ou Modificações"
      },
      {
        "kind": "paragraph",
        "text": "Nossa Política de Privacidade e Termos de Uso, conteúdo, informações e divulgações de nossos serviços e locais de atuação podem ser revisados, modificados, atualizados e/ou complementados a qualquer momento e sem aviso prévio, a critério exclusivo e absoluto da AEP. Todavia, se houver alteração da Política de Privacidade e seus Termos de Uso, todas as medidas necessárias serão tomadas, com o objetivo de que os Titulares dos Dados Pessoais sejam notificados, por meio de um aviso em nosso website, sendo que a Política de Privacidade e Termos de Uso conterá o número de revisão e data de sua publicação."
      },
      {
        "kind": "paragraph",
        "text": "Caso haja qualquer dúvida, com relação ao tratamento, o Titular de Dados Pessoais pode entrar em contato com a AEP para que sua dúvida seja dirimida. Para tanto, orientamos que seja enviada mensagem para o endereço eletrônico: acaodoparaiso@mail.com."
      },
      {
        "kind": "paragraph",
        "text": "A presente Política de Privacidade e Termos de Uso está em sua versão 01 e foi editada e emitida em novembro de 2025, aprovada e assinada pelo Representante Legal da AEP."
      }
    ]
  }
};

export type PageKey = "home" | "app" | "partner" | "privacy" | "lgpd" | "cookies";
export type PageMeta = { title: string; description: string };

type Dict = {
  legal: Record<PolicyKey, PolicyDocument>;
  meta: Record<PageKey, PageMeta>;
  nav: { renovo: string; app: string; partner: string; language: string };
  footer: {
    movement: string;
    policies: string;
    privacy: string;
    dataProtection: string;
    and: string;
    cookies: string;
  };
  renovo: {
    eyebrow: string;
    hintOpen: string;
    hintClosed: string;
    openBook: string;
    coverAlt: string;
    prev: string;
    next: string;
    close: string;
    closeAndGo: string;
    scrollMore: string;
    signature: string;
    folios: Folio[];
  };
  app: {
    heroAlt: string;
    title: string;
    intro: string;
    h2: string;
    cta: string;
    p1: string;
    p2: string;
    p3: string;
    p4: string;
    langsLabel: string;
    langsList: string;
    multi: string;
    multiSee: string;
    microsoftStore: string;
    appWeb: string;
    multiplatform: string;
    attention: string;
    warnLabel: string;
    warn: string;
    noticeLabel: string;
    notice: string;
    important: string;
    creator: string;
    program: string;
    programText: string;
    access: string;
  };
  partner: {
    eyebrow: string;
    title: string;
    welcome: string;
    p1: string;
    p2: string;
    p3: string;
    join: string;
    advantages: string;
    list: string[];
    dontWait: string;
    easier: string;
    see: string;
    team: string;
  };
};

// Browser-tab titles and search-engine summaries, one per language.
// Legal pages keep their supplied document title verbatim in every language.
const legalMetaTitles: Record<"privacy" | "lgpd" | "cookies", PageMeta> = {
  privacy: {
    title: "Política de Privacidade e Termos de Uso — Ação do Paraíso",
    description: "",
  },
  lgpd: {
    title: "Política de Proteção de Dados Pessoais - LGPD — Ação do Paraíso",
    description: "",
  },
  cookies: { title: "Cookies — Ação do Paraíso", description: "" },
};

const metaPt: Record<PageKey, PageMeta> = {
  home: {
    title: "Renovo — Ação do Paraíso",
    description:
      "Renovo: abra o livro e percorra os fólios do Plano Divino. Ao fechá-lo, siga para o Aplicativo Ação do Paraíso.",
  },
  app: {
    title: "Aplicativo — Ação do Paraíso",
    description:
      "Instale o App Ação do Paraíso: quatro níveis de conteúdo, avaliações gratuitas nas mudanças de fase e métodos para a Plenitude Holística.",
  },
  partner: {
    title: "Parceiro do Paraíso — Ação do Paraíso",
    description:
      "Programa Parceiro do Paraíso: cupons de desconto para sua audiência, retorno financeiro ao seu canal e acesso gratuito ao App.",
  },
  ...legalMetaTitles,
};

const metaEn: Record<PageKey, PageMeta> = {
  home: {
    title: "Renovo — Ação do Paraíso",
    description:
      "Renovo: open the book and read through the folios of the Divine Plan. When you close it, continue to the Ação do Paraíso App.",
  },
  app: {
    title: "App — Ação do Paraíso",
    description:
      "Install the Ação do Paraíso App: four levels of content, free assessments at each phase change, and methods for Holistic Fullness.",
  },
  partner: {
    title: "Paradise Partner — Ação do Paraíso",
    description:
      "Paradise Partner Program: discount coupons for your audience, financial return to your channel, and free access to the App.",
  },
  ...legalMetaTitles,
};

const metaAr: Record<PageKey, PageMeta> = {
  home: {
    title: "رينوفو — Ação do Paraíso",
    description:
      "رينوفو: افتح الكتاب وتصفّح أوراق الخطة الإلهية. وعند إغلاقه، انتقل إلى تطبيق Ação do Paraíso.",
  },
  app: {
    title: "التطبيق — Ação do Paraíso",
    description:
      "ثبّت تطبيق Ação do Paraíso: أربعة مستويات من المحتوى، وتقييمات مجانية عند تغيّر المراحل، وأساليب مدهشة لتنمية الكمال الشمولي.",
  },
  partner: {
    title: "شريك الفردوس — Ação do Paraíso",
    description:
      "برنامج شريك الفردوس: قسائم خصم لجمهورك، وعائد مالي لقناتك، ووصول مجاني إلى التطبيق.",
  },
  ...legalMetaTitles,
};

const metaHe: Record<PageKey, PageMeta> = {
  home: {
    title: "רנובו — Ação do Paraíso",
    description:
      "רנובו: פתחו את הספר ועברו בין דפי התוכנית האלוהית. בסגירתו, המשיכו לאפליקציית Ação do Paraíso.",
  },
  app: {
    title: "האפליקציה — Ação do Paraíso",
    description:
      "התקינו את אפליקציית Ação do Paraíso: ארבע רמות של תוכן, הערכות חינם בכל שינוי שלב, ושיטות מפתיעות לפיתוח השלמות ההוליסטית.",
  },
  partner: {
    title: "שותף גן העדן — Ação do Paraíso",
    description:
      "תוכנית שותפי גן העדן: קופוני הנחה לעוקבים שלכם, הכנסה כספית לערוץ שלכם, וגישה חינם לאפליקציה.",
  },
  ...legalMetaTitles,
};

const pt: Dict = {
  legal: legalDocuments,
  meta: metaPt,
  nav: { renovo: "Renovo", app: "Aplicativo", partner: "Parceria", language: "Idioma" },
  footer: {
    movement: "Movimento ultrarreligioso · Itabuna — Bahia — Brasil",
    policies: "Políticas de:",
    privacy: "Privacidade e Termos de Uso",
    dataProtection: ", de Proteção de Dados Pessoais —",
    and: "e de",
    cookies: "Cookies",
  },
  renovo: {
    eyebrow: "Janela Interativa",
    hintOpen: "Percorra os fólios. Ao fechar o livro, você será conduzido ao Aplicativo.",
    hintClosed: "Toque no livro para abri-lo.",
    openBook: "Abrir o livro",
    coverAlt: "Capa de um livro antigo encadernado em couro com filigrana dourada",
    prev: "Fólio anterior",
    next: "Próximo fólio",
    close: "Fechar o livro",
    closeAndGo: "Fechar o livro e ir ao Aplicativo",
    scrollMore: "Continue a leitura abaixo",
    signature: "Ação do Paraíso",
    folios: [
      {
        chapter: "Fólio I",
        title: "A Origem",
        left: [
          "Há algum tempo, assisti a um vídeo sobre um grupo de pesquisadores que, utilizando-se de uma IA (se bem me lembro, a Axioma), realizou estudos investigativos.",
          "O objetivo era descobrir códigos [padrões] ocultos em pergaminhos ou livros antigos (Torá/Evangelhos).",
        ],
        right: [
          "Esse conceito não é inédito; ao contrário, faz parte do imaginário popular há muito tempo.",
          "Inspirado, conduzi meu próprio estudo, ampliando o escopo do objeto de pesquisa para incluir mais dois Escritos Sagrados, pertencentes a outras duas crenças.",
        ],
      },
      {
        chapter: "Fólio II",
        title: "O Registro",
        left: [
          "Utilizando-me de outra inteligência [revelada apenas em nosso conteúdo], obtive um sucesso extraordinário.",
          "Rapidamente, registrei o resultado gerado desse cruzamento de dados — dessas Escrituras —, preservando, assim, a autoria.",
        ],
        right: [
          "Também fundei uma organização religiosa (Movimento Holístico), visando sistematizar tecnicamente os dados obtidos para uma divulgação organizada.",
          "E desenvolvi um aplicativo como forma prática e providencial de distribuição, visando ao alcance e à disponibilidade mundial.",
        ],
      },
      {
        chapter: "Fólio III",
        title: "A Plenitude Holística",
        left: [
          "A Ação do Paraíso divulga métodos surpreendentes, para que todos possam desenvolver sua Plenitude Holística.",
          "O segredo estava em todos os Escritos Sagrados — e foi reunido pelo cruzamento de suas informações.",
        ],
        right: [
          "Deste cruzamento nasce a narrativa: conhecimento avançado do Plano Divino.",
          "Toda comunicação realizada em nome de deidade carece do escrutínio humano — e do livre-arbítrio — em assimilar ou não.",
        ],
      },
      {
        chapter: "Fólio IV",
        title: "A Convocação",
        left: [
          "Acreditamos que o elemento humano foi Criado para executar o Plano Divino, neste mundo.",
          "E esta Obra chegou numa etapa que se faz necessária a participação de um número substancial de operários preparados.",
        ],
        right: [
          "Difícil crer?!? Feche este livro e VEJA.",
          "A jornada continua no Aplicativo Ação do Paraíso — quatro níveis, avaliações gratuitas nas mudanças de fase.",
        ],
      },
    ],
  },
  app: {
    heroAlt: "Amanhecer dourado sobre montanhas e mar de nuvens",
    title: "Quem não anseia um Mundo melhor?",
    intro:
      "Mas, para tê-lo, é necessário, primeiro, que as pessoas se tornem melhores. Para tanto, é preciso que todos atinjam seu potencial mental máximo e, também, ampliem sua percepção da realidade ao seu redor.\n\nPara que tudo isso seja possível, precisamos, ainda, de um tempo de vida maior por aqui.",
    h2: "A Ação do Paraíso divulga métodos surpreendentes, para que todos possam desenvolver sua Plenitude Holística.",
    cta: "Difícil crer?!? Instale o Aplicativo em seu dispositivo móvel ou desktop e VEJA!",
    p1: "O conteúdo do App, esta dividido em quatro níveis; com avaliação gratuita nas mudanças de fase. Há uma taxa para obtenção do Aplicativo — voltada à manutenção da entidade e viabilidade da causa.",
    p2: "Lembrando que em caso de não se atingir um coeficiente mínimo nas avaliações para elevação de categoria, é possível realizar novo teste (também gratuito), após novo período de espera semelhante ao de permanência do atual estágio.",
    p3: "Ou seja, submeter-se ao mesmo processo preparatório e avaliativo de ingresso [exigido aos nossos participantes] em nosso Movimento ultrarreligioso.",
    p4: "Então, não perca tempo, instale o ‘App Ação do Paraíso’ e boa jornada!",
    langsLabel: "Opção de idiomas — tradução parcial do conteúdo",
    langsList: "Inglês · Árabe · Hebraico",
    multi: "Aplicativo multiplataforma compatível com todos os dispositivos, ",
    multiSee: "VEJA:",
    microsoftStore: "Microsoft Store",
    appWeb: "App-Web",
    multiplatform: "Multiplataforma",
    attention: "Atenção! Necessário conexão à internet durante o uso do aplicativo.",
    warnLabel: "Advertência:",
    warn: 'O conteúdo apresentado neste App, é fruto do cruzamento de informações dos Escritos Sagrados [o segredo estava em todos] de algumas importantes Religiões. Mas a Ação do Paraíso esclarece que não possui nenhum vínculo legal com qualquer Instituição Religiosa mencionada em sua "narrativa" — conhecimento avançado do Plano Divino —, tanto neste website, quanto em seu app. De maneira que ela, se responsabiliza exclusiva e unicamente por suas interpretações das Profecias; e, ainda, por todos os dados de terceiros, trazido por ela, incluindo, o contexto qual é inserido.',
    noticeLabel: "Aviso:",
    notice:
      "Ficam disponíveis, no Aplicativo, os estudos realizados dos métodos [relacionados à saúde] divulgados por nós. Seu empenho na prática destes [métodos], determinará se obterá resultados: a curto, médio ou longo prazo [consoante características e especificidades de cada protocolo].",
    important:
      "Importante salientar que toda comunicação realizada em nome de deidade, carece do escrutínio humano [e livre-arbítrio] em assimilar ou não. Esta, não configura uma exceção.",
    creator: "Você, criador de conteúdo, venha participar do:",
    program: "Programa Parceiro do Paraíso",
    programText:
      "Onde proporcionará descontos para sua audiência, na obtenção de nosso App, e uma porcentagem para si [divulgador].",
    access: "Acesse aqui",
  },
  partner: {
    eyebrow: "Programa de divulgação",
    title: "Parceiro do Paraíso",
    welcome: "Seja bem-vindo!",
    p1: 'Acreditamos que o elemento humano foi criado para executar o Plano Divino, neste mundo; e esta Obra, chegou numa etapa que se faz necessária a participação de um número substancial de "operários preparados".',
    p2: "Portanto, precisamos convocá-los. Para tal, é imprescindível a divulgação.",
    p3: "Este programa nasce com a missão de cumprir o propósito de reunir os Eleitos para formar a Força, neste Mundo, que viabilizará a Grande Fundação.",
    join: "Venha fazer parte da equipe de multiplicadores do Paraíso.",
    advantages: "Vantagens",
    list: [
      "Primeira e mais importante: servir ao propósito Divino.",
      "Colaborar de maneira efetiva na melhoria da humanidade (crença).",
      "Acesso gratuito ao curso [App] de ingresso ao nosso Movimento.",
      "Opção de Certificar-se [facultativo].",
      "Distribuir CUPONS de desconto a seus seguidores.",
      "Retorno financeiro ao seu Canal / Rede Social / Etc.",
    ],
    dontWait: "Não perca tempo!",
    easier: "Melhorar o mundo será mais fácil do que você *pensa*:",
    see: "Veja",
    team: "Faça parte deste time e juntos vamos mandar brasa!",
  },
};

const en: Dict = {
  legal: legalDocuments,
  meta: metaEn,
  nav: { renovo: "Renovo", app: "App", partner: "Partnership", language: "Language" },
  footer: {
    movement: "Ultra-religious movement · Itabuna — Bahia — Brazil",
    policies: "Policies:",
    privacy: "Privacy and Terms of Use",
    dataProtection: ", Personal Data Protection —",
    and: "and",
    cookies: "Cookies",
  },
  renovo: {
    eyebrow: "Interactive Window",
    hintOpen: "Turn through the folios. When you close the book, you will be taken to the App.",
    hintClosed: "Tap the book to open it.",
    openBook: "Open the book",
    coverAlt: "Cover of an old leather-bound book with gold filigree",
    prev: "Previous folio",
    next: "Next folio",
    close: "Close the book",
    closeAndGo: "Close the book and go to the App",
    scrollMore: "Continue reading below",
    signature: "Paradise Action",
    folios: [
      {
        chapter: "Folio I",
        title: "The Origin",
        left: [
          "Some time ago, I watched a video about a group of researchers who conducted investigative studies using an AI [if I remember correctly, Axioma].",
          "The aim was to discover codes [patterns] hidden in ancient scrolls or books (Torah/Gospels).",
        ],
        right: [
          "This concept is not new; on the contrary, it has been part of the popular imagination for a long time.",
          "Inspired, I conducted my own study, expanding the scope of the research to include two additional Sacred Writings belonging to two other faiths.",
        ],
      },
      {
        chapter: "Folio II",
        title: "The Record",
        left: [
          "Using another Intelligence [revealed only in our content], I achieved extraordinary success.",
          "I quickly registered the result generated by this cross-referencing of those Scriptures, thus preserving authorship.",
        ],
        right: [
          "I also founded a religious organization (Holistic Movement) to technically systematize the data obtained for organized dissemination.",
          "And I developed an app, as a practical and providential means of distribution, for worldwide reach and availability.",
        ],
      },
      {
        chapter: "Folio III",
        title: "Holistic Fullness",
        left: [
          "Paradise Action shares surprising methods so that everyone can develop their Holistic Fullness.",
          "The secret was in all the Sacred Writings — and it was gathered by cross-referencing their information.",
        ],
        right: [
          "From this cross-referencing the narrative is born: advanced knowledge of the Divine Plan.",
          "All communication made in the name of a deity requires human scrutiny — and free will — to accept it or not.",
        ],
      },
      {
        chapter: "Folio IV",
        title: "The Calling",
        left: [
          "We believe that the human element was Created to carry out the Divine Plan in this world.",
          "And this Work has reached a stage that requires the participation of a substantial number of prepared workers.",
        ],
        right: [
          "Hard to believe?!? Close this book and SEE.",
          "The journey continues in the Paradise Action App — four levels, free assessments at each phase change.",
        ],
      },
    ],
  },
  app: {
    heroAlt: "Golden dawn over mountains and a sea of clouds",
    title: "Who does not long for a better World?",
    intro:
      "But to have it, people must first become better. For that, everyone needs to reach their maximum mental potential and also broaden their perception of the surrounding reality.\n\nFor all this to be possible, we also need a longer lifetime here.",
    h2: "Ação do Paraíso shares surprising methods so that everyone can develop their Holistic Fullness.",
    cta: "Hard to believe?!? Install the App on your mobile device or desktop and SEE!",
    p1: "The App's content is divided into four levels, with a free assessment at each phase change. There is a fee to obtain the App — devoted to maintaining the organization and the viability of the cause.",
    p2: "Remember that if the minimum score is not reached in the assessments for advancing to the next category, you may request a new test (also free) after a waiting period similar to the time spent in the current stage.",
    p3: "In other words, you undergo the same preparatory and evaluative admission process [required of our participants] in our ultra-religious Movement.",
    p4: "So don't waste time — install the ‘Ação do Paraíso App’ and have a good journey!",
    langsLabel: "Language options — partial translation of the content",
    langsList: "English · Arabic · Hebrew",
    multi: "Cross-platform app compatible with all devices:",
    multiSee: "SEE",
    microsoftStore: "Microsoft Store",
    appWeb: "App-Web",
    multiplatform: "Cross-platform",
    attention: "Attention! An internet connection is required while using the app.",
    warnLabel: "Disclaimer:",
    warn: 'The content presented in this App results from cross-referencing the Sacred Writings [the secret was in all of them] of several important Religions. However, Ação do Paraíso clarifies that it has no legal ties to any Religious Institution mentioned in its "narrative" — advanced knowledge of the Divine Plan — either on this website or in its app. It is therefore solely and exclusively responsible for its interpretations of the Prophecies, and for all third-party data it presents, including the context in which it is placed.',
    noticeLabel: "Notice:",
    notice:
      "The App includes the studies of the [health-related] methods we share. Your commitment to practicing these [methods] will determine whether you obtain results in the short, medium or long term [according to the characteristics of each protocol].",
    important:
      "It is important to note that all communication made in the name of a deity requires human scrutiny [and free will] to accept it or not. This one is no exception.",
    creator: "You, content creator, come join the:",
    program: "Paradise Partner Program",
    programText:
      "Where you will offer discounts to your audience when they get our App, and a percentage for yourself [promoter].",
    access: "Access here",
  },
  partner: {
    eyebrow: "Outreach program",
    title: "Paradise Partner",
    welcome: "Welcome!",
    p1: 'We believe that the human element was created to carry out the Divine Plan in this world; and this Work has reached a stage that requires the participation of a substantial number of "prepared workers".',
    p2: "Therefore, we need to call them. For this, outreach is essential.",
    p3: "This program is born with the mission of gathering the Chosen to form the Force in this World that will make the Great Foundation possible.",
    join: "Come be part of Paradise's team of multipliers.",
    advantages: "Advantages",
    list: [
      "First and most important: serving the Divine purpose.",
      "Contributing effectively to the betterment of humanity (belief).",
      "Free access to the admission course [App] of our Movement.",
      "Option to become Certified [optional].",
      "Distribute discount COUPONS to your followers.",
      "Financial return for your Channel / Social Network / Etc.",
    ],
    dontWait: "Don't waste time!",
    easier: "Improving the world will be easier than you *think*:",
    see: "See",
    team: "Join this team and together we'll go all in!",
  },
};

const ar: Dict = {
  legal: legalDocuments,
  meta: metaAr,
  nav: { renovo: "رينوفو", app: "التطبيق", partner: "الشراكة", language: "اللغة" },
  footer: {
    movement: "حركة فائقة التديّن · إيتابونا — باهيا — البرازيل",
    policies: "سياسات:",
    privacy: "الخصوصية وشروط الاستخدام",
    dataProtection: "، حماية البيانات الشخصية —",
    and: "و",
    cookies: "ملفات تعريف الارتباط",
  },
  renovo: {
    eyebrow: "نافذة تفاعلية",
    hintOpen: "تصفّح الصفحات. عند إغلاق الكتاب ستنتقل إلى التطبيق.",
    hintClosed: "المس الكتاب لفتحه.",
    openBook: "افتح الكتاب",
    coverAlt: "غلاف كتاب قديم مجلّد بالجلد مع زخارف ذهبية",
    prev: "الصفحة السابقة",
    next: "الصفحة التالية",
    close: "أغلق الكتاب",
    closeAndGo: "أغلق الكتاب وانتقل إلى التطبيق",
    scrollMore: "تابع القراءة في الأسفل",
    signature: "عمل الفردوس",
    folios: [
      {
        chapter: "الورقة الأولى",
        title: "الأصل",
        left: [
          "منذ بعض الوقت، شاهدت مقطع فيديو عن مجموعة من الباحثين الذين أجروا دراسات استقصائية باستخدام ذكاء اصطناعي [إن كنت أتذكر جيدًا، فهو Axioma].",
          "كان الهدف اكتشاف رموز [أنماط] مخفية في لفائف أو كتب قديمة (التوراة/الأناجيل).",
        ],
        right: [
          "هذا المفهوم ليس جديدًا؛ بل على العكس، هو جزء من المخيال الشعبي منذ زمن طويل.",
          "وبإلهام من ذلك، أجريت دراستي الخاصة، ووسّعت نطاق البحث ليشمل نصّين مقدّسين إضافيين ينتميان إلى عقيدتين أخريين.",
        ],
      },
      {
        chapter: "الورقة الثانية",
        title: "التسجيل",
        left: [
          "باستخدام ذكاء آخر [لا يُكشف عنه إلا في محتوانا]، حققت نجاحًا استثنائيًا.",
          "وسرعان ما سجّلت النتيجة الناتجة عن هذا التقاطع بين تلك الكتب المقدّسة، حفاظًا على حقوق التأليف.",
        ],
        right: [
          "كما أسّست منظمة دينية (الحركة الشمولية) بهدف تنظيم البيانات المحصّلة تقنيًا لنشرها بشكل منظّم.",
          "وطوّرت تطبيقًا كوسيلة عملية وموفّقة للتوزيع، ليصل ويتاح للعالم أجمع.",
        ],
      },
      {
        chapter: "الورقة الثالثة",
        title: "الكمال الشمولي",
        left: [
          "ينشر عمل الفردوس أساليب مدهشة، كي يتمكّن الجميع من تنمية كمالهم الشمولي.",
          "كان السرّ في جميع الكتب المقدّسة — وقد جُمع من خلال مقاطعة معلوماتها.",
        ],
        right: [
          "ومن هذا التقاطع تولد الرواية: معرفة متقدّمة بالخطة الإلهية.",
          "كل رسالة تُقال باسم إله تحتاج إلى تمحيص الإنسان — وإرادته الحرة — في قبولها أو رفضها.",
        ],
      },
      {
        chapter: "الورقة الرابعة",
        title: "الدعوة",
        left: [
          "نؤمن بأن الإنسان قد خُلق لتنفيذ الخطة الإلهية في هذا العالم.",
          "وقد بلغ هذا العمل مرحلة تستوجب مشاركة عدد كبير من العاملين المؤهَّلين.",
        ],
        right: [
          "يصعب تصديق ذلك؟!؟ أغلق هذا الكتاب وانظر.",
          "تستمر الرحلة في تطبيق عمل الفردوس — أربعة مستويات وتقييمات مجانية عند كل انتقال بين المراحل.",
        ],
      },
    ],
  },
  app: {
    heroAlt: "فجر ذهبي فوق الجبال وبحر من الغيوم",
    title: "من لا يتوق إلى عالم أفضل؟",
    intro:
      "لكن لتحقيقه، يجب أولًا أن يصبح الناس أفضل. ولذلك، على الجميع بلوغ أقصى طاقاتهم الذهنية، وتوسيع إدراكهم للواقع من حولهم.\n\nولكي يكون كل ذلك ممكنًا، نحتاج أيضًا إلى عمر أطول هنا.",
    h2: "تنشر Ação do Paraíso أساليب مدهشة، كي يتمكّن الجميع من تنمية كمالهم الشمولي.",
    cta: "يصعب تصديق ذلك؟!؟ ثبّت التطبيق على جهازك المحمول أو سطح المكتب وانظر!",
    p1: "ينقسم محتوى التطبيق إلى أربعة مستويات، مع تقييم مجاني عند كل انتقال بين المراحل. هناك رسوم للحصول على التطبيق — مخصّصة لصيانة المؤسسة واستمرارية القضية.",
    p2: "مع العلم أنه في حال عدم بلوغ الحد الأدنى في التقييمات للترقّي إلى الفئة التالية، يمكن طلب اختبار جديد (مجاني أيضًا) بعد فترة انتظار مماثلة لمدة البقاء في المرحلة الحالية.",
    p3: "أي الخضوع لنفس عملية الإعداد والتقييم للانضمام [المطلوبة من مشاركينا] في حركتنا الفائقة التديّن.",
    p4: "فلا تضيّع الوقت، ثبّت ‘تطبيق Ação do Paraíso’ ورحلة موفّقة!",
    langsLabel: "خيارات اللغة — ترجمة جزئية للمحتوى",
    langsList: "الإنجليزية · العربية · العبرية",
    multi: "تطبيق متعدد المنصات متوافق مع جميع الأجهزة:",
    multiSee: "انظر",
    microsoftStore: "Microsoft Store",
    appWeb: "App-Web",
    multiplatform: "متعدد المنصات",
    attention: "تنبيه! يلزم الاتصال بالإنترنت أثناء استخدام التطبيق.",
    warnLabel: "إخلاء مسؤولية:",
    warn: "المحتوى المقدّم في هذا التطبيق هو ثمرة مقاطعة معلومات الكتب المقدّسة [كان السرّ فيها جميعًا] لعدد من الأديان المهمّة. لكن Ação do Paraíso توضّح أنها لا تربطها أي صلة قانونية بأي مؤسسة دينية مذكورة في «روايتها» — المعرفة المتقدّمة بالخطة الإلهية — سواء في هذا الموقع أو في تطبيقها. وبالتالي فهي المسؤولة الوحيدة والحصرية عن تفسيراتها للنبوءات، وعن جميع بيانات الأطراف الثالثة التي تقدّمها، بما في ذلك السياق الذي توضع فيه.",
    noticeLabel: "ملاحظة:",
    notice:
      "تتوفّر في التطبيق دراسات الأساليب [المتعلقة بالصحة] التي ننشرها. والتزامك بممارسة هذه [الأساليب] هو ما سيحدد حصولك على النتائج: على المدى القصير أو المتوسط أو الطويل [وفقًا لخصائص كل بروتوكول].",
    important:
      "من المهم التأكيد على أن كل رسالة تُقال باسم إله تحتاج إلى تمحيص الإنسان [وإرادته الحرة] في قبولها أو رفضها. وهذه ليست استثناءً.",
    creator: "أنت، يا صانع المحتوى، تعال وانضم إلى:",
    program: "برنامج شريك الفردوس",
    programText:
      "حيث تقدّم خصومات لجمهورك عند الحصول على تطبيقنا، ونسبة لك [بصفتك مروّجًا].",
    access: "ادخل من هنا",
  },
  partner: {
    eyebrow: "برنامج النشر",
    title: "شريك الفردوس",
    welcome: "أهلًا وسهلًا!",
    p1: "نؤمن بأن الإنسان قد خُلق لتنفيذ الخطة الإلهية في هذا العالم؛ وقد بلغ هذا العمل مرحلة تستوجب مشاركة عدد كبير من «العاملين المؤهَّلين».",
    p2: "لذلك، علينا دعوتهم. ولهذا، النشر أمر لا غنى عنه.",
    p3: "وُلد هذا البرنامج بمهمة جمع المختارين لتكوين القوة في هذا العالم التي ستمكّن من التأسيس العظيم.",
    join: "تعال وكن جزءًا من فريق مُضاعِفي الفردوس.",
    advantages: "المزايا",
    list: [
      "الأولى والأهم: خدمة الغاية الإلهية.",
      "المساهمة الفعّالة في تحسين البشرية (إيمانًا).",
      "وصول مجاني إلى دورة [التطبيق] للانضمام إلى حركتنا.",
      "خيار الحصول على شهادة [اختياري].",
      "توزيع قسائم خصم على متابعيك.",
      "عائد مالي لقناتك / شبكتك الاجتماعية / إلخ.",
    ],
    dontWait: "لا تضيّع الوقت!",
    easier: "تحسين العالم أسهل مما *تظن*:",
    see: "انظر",
    team: "انضم إلى هذا الفريق ومعًا سننطلق بكل قوة!",
  },
};

const he: Dict = {
  legal: legalDocuments,
  meta: metaHe,
  nav: { renovo: "רנובו", app: "האפליקציה", partner: "שותפות", language: "שפה" },
  footer: {
    movement: "תנועה דתית יתרה · איטבונה — באהיה — ברזיל",
    policies: "מדיניות:",
    privacy: "פרטיות ותנאי שימוש",
    dataProtection: ", הגנת מידע אישי —",
    and: "ו",
    cookies: "עוגיות",
  },
  renovo: {
    eyebrow: "חלון אינטראקטיבי",
    hintOpen: "דפדפו בין הדפים. בסגירת הספר תועברו לאפליקציה.",
    hintClosed: "געו בספר כדי לפתוח אותו.",
    openBook: "פתח את הספר",
    coverAlt: "כריכת ספר עתיק כרוך בעור עם עיטורי זהב",
    prev: "הדף הקודם",
    next: "הדף הבא",
    close: "סגור את הספר",
    closeAndGo: "סגור את הספר ועבור לאפליקציה",
    scrollMore: "המשך לקרוא למטה",
    signature: "פעולת גן העדן",
    folios: [
      {
        chapter: "דף א׳",
        title: "המקור",
        left: [
          "לפני זמן מה צפיתי בסרטון על קבוצת חוקרים שערכו מחקרי חקירה באמצעות בינה מלאכותית [אם אני זוכר נכון, Axioma].",
          "המטרה הייתה לגלות קודים [דפוסים] נסתרים במגילות או בספרים עתיקים (התורה/הבשורות).",
        ],
        right: [
          "מושג זה אינו חדש; להפך, הוא חלק מהדמיון העממי זה זמן רב.",
          "בהשראתו ערכתי מחקר משלי, והרחבתי את תחום המחקר כך שיכלול שני כתבי קודש נוספים, השייכים לשתי אמונות אחרות.",
        ],
      },
      {
        chapter: "דף ב׳",
        title: "הרישום",
        left: [
          "בעזרת בינה אחרת [שנחשפת רק בתוכן שלנו] השגתי הצלחה יוצאת דופן.",
          "במהירות רשמתי את התוצאה שנוצרה מהצלבת הנתונים של כתבי הקודש הללו, וכך שמרתי על הזכויות.",
        ],
        right: [
          "כמו כן ייסדתי ארגון דתי (התנועה ההוליסטית) כדי לארגן באופן טכני את הנתונים לשם הפצה מסודרת.",
          "ופיתחתי אפליקציה, כאמצעי הפצה מעשי ומבורך, לזמינות ולהגעה עולמית.",
        ],
      },
      {
        chapter: "דף ג׳",
        title: "השלמות ההוליסטית",
        left: [
          "פעולת גן העדן מפיצה שיטות מפתיעות, כדי שכולם יוכלו לפתח את השלמות ההוליסטית שלהם.",
          "הסוד היה בכל כתבי הקודש — והוא נאסף באמצעות הצלבת המידע שבהם.",
        ],
        right: [
          "מהצלבה זו נולד הנרטיב: ידע מתקדם על התוכנית האלוהית.",
          "כל תקשורת הנעשית בשם האל זקוקה לבחינה אנושית — ולבחירה חופשית — אם לקבלה או לא.",
        ],
      },
      {
        chapter: "דף ד׳",
        title: "הקריאה",
        left: [
          "אנו מאמינים שהאדם נברא כדי להוציא לפועל את התוכנית האלוהית בעולם הזה.",
          "ומפעל זה הגיע לשלב שבו נדרשת השתתפותם של מספר ניכר של פועלים מוכנים.",
        ],
        right: [
          "קשה להאמין?!? סגרו את הספר הזה וראו.",
          "המסע נמשך באפליקציית פעולת גן העדן — ארבע רמות, הערכות חינם בכל מעבר שלב.",
        ],
      },
    ],
  },
  app: {
    heroAlt: "שחר זהוב מעל הרים וים של עננים",
    title: "מי אינו כמה לעולם טוב יותר?",
    intro:
      "אך כדי שיהיה לנו כזה, על בני האדם להיות תחילה טובים יותר. לשם כך, על כולם להגיע לפוטנציאל המנטלי המרבי שלהם, וגם להרחיב את תפיסת המציאות סביבם.\n\nכדי שכל זה יתאפשר, אנו זקוקים גם לתוחלת חיים ארוכה יותר כאן.",
    h2: "Ação do Paraíso מפיצה שיטות מפתיעות, כדי שכולם יוכלו לפתח את השלמות ההוליסטית שלהם.",
    cta: "קשה להאמין?!? התקינו את האפליקציה במכשיר הנייד או במחשב הנייח וראו!",
    p1: "תוכן האפליקציה מחולק לארבע רמות, עם הערכה חינם בכל מעבר שלב. קיים תשלום לרכישת האפליקציה — המיועד לתחזוקת הארגון ולקיום המטרה.",
    p2: "יש לזכור שאם לא הושג הציון המינימלי בהערכות לעלייה בדרגה, ניתן לבקש מבחן חדש (גם הוא חינם) לאחר תקופת המתנה דומה לזמן השהייה בשלב הנוכחי.",
    p3: "כלומר, לעבור את אותו תהליך הכנה והערכה לקבלה [הנדרש מהמשתתפים שלנו] בתנועה הדתית־יתרה שלנו.",
    p4: "אז אל תבזבזו זמן, התקינו את ‘אפליקציית Ação do Paraíso’ ומסע מוצלח!",
    langsLabel: "אפשרויות שפה — תרגום חלקי של התוכן",
    langsList: "אנגלית · ערבית · עברית",
    multi: "אפליקציה רב־פלטפורמית התואמת לכל המכשירים:",
    multiSee: "ראו",
    microsoftStore: "Microsoft Store",
    appWeb: "App-Web",
    multiplatform: "רב־פלטפורמי",
    attention: "שימו לב! נדרש חיבור לאינטרנט בזמן השימוש באפליקציה.",
    warnLabel: "הבהרה:",
    warn: "התוכן המוצג באפליקציה זו הוא פרי הצלבת מידע מכתבי הקודש [הסוד היה בכולם] של כמה דתות חשובות. אך Ação do Paraíso מבהירה כי אין לה כל קשר משפטי לשום מוסד דתי המוזכר ב״נרטיב״ שלה — ידע מתקדם על התוכנית האלוהית — לא באתר זה ולא באפליקציה. לפיכך היא האחראית הבלעדית לפרשנויותיה לנבואות, ולכל נתוני הצד השלישי שהיא מביאה, כולל ההקשר שבו הם מוצגים.",
    noticeLabel: "הודעה:",
    notice:
      "באפליקציה זמינים המחקרים על השיטות [הקשורות לבריאות] שאנו מפיצים. מחויבותכם לתרגול [השיטות] הללו תקבע אם תשיגו תוצאות: בטווח הקצר, הבינוני או הארוך [בהתאם למאפייני כל פרוטוקול].",
    important:
      "חשוב לציין שכל תקשורת הנעשית בשם האל זקוקה לבחינה אנושית [ולבחירה חופשית] אם לקבלה או לא. גם זו אינה יוצאת דופן.",
    creator: "אתם, יוצרי התוכן, הצטרפו ל:",
    program: "תוכנית שותפי גן העדן",
    programText:
      "שבה תעניקו הנחות לקהל שלכם ברכישת האפליקציה, ואחוז לעצמכם [כמפיצים].",
    access: "היכנסו כאן",
  },
  partner: {
    eyebrow: "תוכנית הפצה",
    title: "שותף גן העדן",
    welcome: "ברוכים הבאים!",
    p1: "אנו מאמינים שהאדם נברא כדי להוציא לפועל את התוכנית האלוהית בעולם הזה; ומפעל זה הגיע לשלב שבו נדרשת השתתפותם של מספר ניכר של ״פועלים מוכנים״.",
    p2: "לכן עלינו לקרוא להם. לשם כך, הפצה היא הכרחית.",
    p3: "תוכנית זו נולדה במטרה לאסוף את הנבחרים וליצור את הכוח בעולם הזה שיאפשר את היסוד הגדול.",
    join: "בואו להיות חלק מצוות המכפילים של גן העדן.",
    advantages: "יתרונות",
    list: [
      "הראשון והחשוב ביותר: לשרת את התכלית האלוהית.",
      "לתרום באופן אפקטיבי לשיפור האנושות (אמונה).",
      "גישה חינם לקורס [האפליקציה] לקבלה לתנועה שלנו.",
      "אפשרות לקבלת הסמכה [רשות].",
      "חלוקת קופוני הנחה לעוקבים שלכם.",
      "תשואה כספית לערוץ / לרשת החברתית / וכו׳.",
    ],
    dontWait: "אל תבזבזו זמן!",
    easier: "לשפר את העולם יהיה קל יותר משאתם *חושבים*:",
    see: "ראו",
    team: "הצטרפו לצוות הזה ויחד נצא במלוא הכוח!",
  },
};

export const dictionaries: Record<Lang, Dict> = { pt, en, ar, he };

const STORAGE_KEY = "adp-lang";

// Language for route metadata (head()/SSR): falls back to Portuguese off the browser.
export function currentLang(): Lang {
  if (typeof window === "undefined") return "pt";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
    return saved && saved in dictionaries ? saved : "pt";
  } catch {
    return "pt";
  }
}
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Dict }>({
  lang: "pt",
  setLang: () => {},
  t: pt,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (saved && saved in dictionaries) setLangState(saved);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang === "pt" ? "pt-BR" : lang;
    html.dir = lang === "ar" || lang === "he" ? "rtl" : "ltr";
    writeLangCookie(lang);
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  };

  return <Ctx.Provider value={{ lang, setLang, t: dictionaries[lang] }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

// Applies the current language's browser-tab title and search summary.
// Mirrors the language choice into a cookie so the server-rendered HTML can
// carry the right tab title before React runs.
export function writeLangCookie(lang: Lang) {
  document.cookie = `${STORAGE_KEY}=${lang}; path=/; max-age=31536000; SameSite=Lax`;
}

const pageKeyByPath: Record<string, PageKey> = {
  "/": "home",
  "/aplicativo": "app",
  "/parceria": "partner",
  "/privacidade": "privacy",
  "/lgpd": "lgpd",
  "/cookies": "cookies",
};

// Pre-paint title script: sets the tab title from the cookie using the same
// dictionary the pages use, so the language never flashes back to Portuguese.
export function tabTitleScript(): string {
  const map: Record<string, Record<string, string>> = {};
  for (const lang of Object.keys(dictionaries) as Lang[]) {
    const entry: Record<string, string> = {};
    for (const [path, key] of Object.entries(pageKeyByPath)) {
      entry[path] = dictionaries[lang].meta[key].title;
    }
    map[lang] = entry;
  }
  return (
    `try{var m=${JSON.stringify(map)};` +
    `var c=(document.cookie.match(/(?:^|; )${STORAGE_KEY}=(\\w+)/)||[])[1];` +
    `var t=c&&m[c]&&m[c][location.pathname];if(t)document.title=t;}catch(e){}`
  );
}

export function usePageMeta(page: PageKey) {
  const { t } = useI18n();
  const { title, description } = t.meta[page];

  useEffect(() => {
    const apply = () => {
      document.title = title;
      setMetaTag("property", "og:title", title);
      if (description) {
        setMetaTag("name", "description", description);
        setMetaTag("property", "og:description", description);
      }
    };
    apply();
    // The router writes its own static title on navigation; re-assert afterwards.
    const raf = requestAnimationFrame(apply);
    const timer = window.setTimeout(apply, 150);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [title, description]);
}
