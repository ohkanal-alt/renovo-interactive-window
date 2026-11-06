import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "pt" | "en" | "ar" | "he";

export const languages: { code: Lang; label: string }[] = [
  { code: "pt", label: "Português" },
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
  { code: "he", label: "עברית" },
];

export type Folio = { chapter: string; title: string; left: string[]; right: string[] };

type Dict = {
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

const pt: Dict = {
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
    folios: [
      {
        chapter: "Fólio I",
        title: "A Origem",
        left: [
          "Há algum tempo, assisti a um vídeo sobre um grupo de pesquisadores que, utilizando-se de uma IA [se bem me lembro, a Axioma], realizou estudos investigativos.",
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
          "E desenvolvi um aplicativo como forma prática e providencial de distribuição, visando ao alcance e à disponibilidade mundial: Ação do Paraíso.",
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
    cta: "Difícil crer?!? Instale o Aplicativo em de seu dispositivo móvel ou desktop e VEJA!",
    p1: "O conteúdo do App, esta dividido em quatro níveis; com avaliação gratuita nas mudanças de fase. Há uma taxa para obtenção do Aplicativo — voltada à manutenção da entidade e viabilidade da causa.",
    p2: "Lembrando que em caso de não se atingir um coeficiente mínimo nas avaliações para elevação de categoria, é possível solicitar novo teste (também gratuito), após novo período de espera semelhante ao de permanência do atual estágio.",
    p3: "Ou seja, submeter-se ao mesmo processo preparatório e avaliativo de ingresso [exigido aos nossos participantes] em nosso Movimento ultrarreligioso.",
    p4: "Então, não perca tempo, instale o ‘App Ação do Paraíso’ e boa jornada!",
    langsLabel: "Opção de idiomas — tradução parcial do conteúdo",
    langsList: "Inglês · Árabe · Hebraico",
    multi: "Aplicativo multiplataforma compatível com todos os dispositivos: VEJA",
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
      "Onde proporcionará descontos e cashbacks para sua audiência, na obtenção de nosso App, e uma porcentagem para si [divulgador].",
    access: "Acesse aqui",
  },
  partner: {
    eyebrow: "Programa de divulgação",
    title: "Parceiro do Paraíso",
    welcome: "Seja bem-vindo!",
    p1: 'Acreditamos que o elemento humano foi Criado para executar o Plano Divino, neste mundo; e, esta Obra, chegou numa etapa que se faz necessária a participação de um número substancial de "operários preparados".',
    p2: "Portanto, precisamos convocá-los. Para tal, é imprescindível: divulgação.",
    p3: "Este programa nasce com a missão de cumprir o propósito de reunir os Eleitos para formar a Força, neste Mundo, que viabilizará a Grande Fundação.",
    join: "Venha fazer parte da equipe de multiplicadores do Paraíso.",
    advantages: "Vantagens",
    list: [
      "Primeira e mais importante: servir ao propósito Divino.",
      "Colaborar de maneira efetiva na melhoria da humanidade (crença).",
      "Acesso gratuito ao curso [App] de ingresso ao nosso Movimento.",
      "Opção de Certificar-se [facultativo].",
      "Distribuir CUPONS de desconto e cashback à seus seguidores.",
      "Retorno financeiro ao seu Canal / Rede Social / Etc.",
    ],
    dontWait: "Não perca tempo!",
    easier: "Melhorar o mundo será mais fácil do que pensa:",
    see: "Veja",
    team: "Faça parte deste time e juntos mandaremos brasa!",
  },
};

const en: Dict = {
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
    folios: [
      {
        chapter: "Folio I",
        title: "The Origin",
        left: [
          "Some time ago, I watched a video about a group of researchers who, using an AI [if I recall, it was Axioma], carried out investigative studies.",
          "The goal was to discover hidden codes [patterns] in ancient scrolls or books (Torah / Gospels).",
        ],
        right: [
          "This concept is not new; on the contrary, it has long been part of the popular imagination.",
          "Inspired, I conducted my own study, broadening its scope to two more Sacred Writings from two other faiths.",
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
          "And I developed an app, as a practical and providential means of distribution, for worldwide reach and availability: Ação do Paraíso.",
        ],
      },
      {
        chapter: "Folio III",
        title: "Holistic Fullness",
        left: [
          "Ação do Paraíso shares surprising methods so that everyone can develop their Holistic Fullness.",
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
          "The journey continues in the Ação do Paraíso App — four levels, free assessments at each phase change.",
        ],
      },
    ],
  },
  app: {
    heroAlt: "Golden dawn over mountains and a sea of clouds",
    title: "Who does not long for a better World?",
    intro:
      "But to have it, people must first become better. For that, everyone needs to reach their maximum mental potential and also broaden their perception of the surrounding reality. For all this to be possible, we also need a longer lifetime here.",
    h2: "Ação do Paraíso shares surprising methods so that everyone can develop their Holistic Fullness.",
    cta: "Hard to believe?!? Install the App on your mobile device or desktop and SEE!",
    p1: "The App's content is divided into four levels, with a free assessment at each phase change. There is a fee to obtain the App — devoted to maintaining the organization and the viability of the cause.",
    p2: "Remember that if the minimum score is not reached in the assessments for advancing to the next category, you may request a new test (also free) after a waiting period similar to the time spent in the current stage.",
    p3: "In other words, you undergo the same preparatory and evaluative admission process [required of our participants] in our ultra-religious Movement.",
    p4: "So don't waste time — install the ‘Ação do Paraíso App’ and have a good journey!",
    langsLabel: "Language options — partial translation of the content",
    langsList: "English · Arabic · Hebrew",
    multi: "Cross-platform app compatible with all devices: SEE",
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
      "Where you will offer discounts and cashback to your audience when they get our App, and a percentage for yourself [promoter].",
    access: "Access here",
  },
  partner: {
    eyebrow: "Outreach program",
    title: "Paradise Partner",
    welcome: "Welcome!",
    p1: 'We believe that the human element was Created to carry out the Divine Plan in this world; and this Work has reached a stage that requires the participation of a substantial number of "prepared workers".',
    p2: "Therefore, we need to call them. For this, outreach is essential.",
    p3: "This program is born with the mission of gathering the Chosen to form the Force in this World that will make the Great Foundation possible.",
    join: "Come be part of Paradise's team of multipliers.",
    advantages: "Advantages",
    list: [
      "First and most important: serving the Divine purpose.",
      "Contributing effectively to the betterment of humanity (belief).",
      "Free access to the admission course [App] of our Movement.",
      "Option to become Certified [optional].",
      "Distribute discount COUPONS and cashback to your followers.",
      "Financial return for your Channel / Social Network / Etc.",
    ],
    dontWait: "Don't waste time!",
    easier: "Improving the world will be easier than you think:",
    see: "See",
    team: "Join this team and together we'll go all in!",
  },
};

const ar: Dict = {
  nav: { renovo: "رينوفو", app: "التطبيق", partner: "الشراكة", language: "اللغة" },
  footer: {
    movement: "حركة دينية متشددة · إيتابونا — باهيا — البرازيل",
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
    folios: [
      {
        chapter: "الورقة الأولى",
        title: "الأصل",
        left: [
          "منذ فترة، شاهدت مقطع فيديو عن مجموعة من الباحثين الذين أجروا دراسات استقصائية باستخدام ذكاء اصطناعي [إن لم تخنّي الذاكرة، كان Axioma].",
          "كان الهدف اكتشاف رموز [أنماط] خفية في مخطوطات أو كتب قديمة (التوراة / الأناجيل).",
        ],
        right: [
          "هذه الفكرة ليست جديدة؛ بل هي جزء من المخيال الشعبي منذ زمن طويل.",
          "وبإلهام منها، أجريت دراستي الخاصة، موسّعًا نطاقها لتشمل كتابين مقدّسين آخرين من عقيدتين أخريين.",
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
          "وطوّرت تطبيقًا كوسيلة عملية وموفّقة للتوزيع، ليصل ويتاح للعالم أجمع: Ação do Paraíso.",
        ],
      },
      {
        chapter: "الورقة الثالثة",
        title: "الكمال الشمولي",
        left: [
          "تنشر Ação do Paraíso أساليب مدهشة، كي يتمكّن الجميع من تنمية كمالهم الشمولي.",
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
          "تستمر الرحلة في تطبيق Ação do Paraíso — أربعة مستويات وتقييمات مجانية عند كل انتقال بين المراحل.",
        ],
      },
    ],
  },
  app: {
    heroAlt: "فجر ذهبي فوق الجبال وبحر من الغيوم",
    title: "من لا يتوق إلى عالم أفضل؟",
    intro:
      "لكن لتحقيقه، يجب أولًا أن يصبح الناس أفضل. ولذلك، على الجميع بلوغ أقصى طاقاتهم الذهنية، وتوسيع إدراكهم للواقع من حولهم. ولكي يكون كل ذلك ممكنًا، نحتاج أيضًا إلى عمر أطول هنا.",
    h2: "تنشر Ação do Paraíso أساليب مدهشة، كي يتمكّن الجميع من تنمية كمالهم الشمولي.",
    cta: "يصعب تصديق ذلك؟!؟ ثبّت التطبيق على جهازك المحمول أو الحاسوب وانظر!",
    p1: "ينقسم محتوى التطبيق إلى أربعة مستويات، مع تقييم مجاني عند كل انتقال بين المراحل. هناك رسوم للحصول على التطبيق — مخصّصة لصيانة المؤسسة واستمرارية القضية.",
    p2: "مع العلم أنه في حال عدم بلوغ الحد الأدنى في التقييمات للترقّي إلى الفئة التالية، يمكن طلب اختبار جديد (مجاني أيضًا) بعد فترة انتظار مماثلة لمدة البقاء في المرحلة الحالية.",
    p3: "أي الخضوع لنفس عملية الإعداد والتقييم للانضمام [المطلوبة من مشاركينا] في حركتنا الدينية.",
    p4: "فلا تضيّع الوقت، ثبّت ‘تطبيق Ação do Paraíso’ ورحلة موفّقة!",
    langsLabel: "خيارات اللغة — ترجمة جزئية للمحتوى",
    langsList: "الإنجليزية · العربية · العبرية",
    multi: "تطبيق متعدد المنصات متوافق مع جميع الأجهزة: انظر",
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
      "حيث تقدّم خصومات واسترداد نقدي لجمهورك عند الحصول على تطبيقنا، ونسبة لك [بصفتك مروّجًا].",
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
      "توزيع قسائم خصم واسترداد نقدي على متابعيك.",
      "عائد مالي لقناتك / شبكتك الاجتماعية / إلخ.",
    ],
    dontWait: "لا تضيّع الوقت!",
    easier: "تحسين العالم أسهل مما تظن:",
    see: "انظر",
    team: "انضم إلى هذا الفريق ومعًا سننطلق بكل قوة!",
  },
};

const he: Dict = {
  nav: { renovo: "רנובו", app: "האפליקציה", partner: "שותפות", language: "שפה" },
  footer: {
    movement: "תנועה דתית · איטבונה — באהיה — ברזיל",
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
    folios: [
      {
        chapter: "דף א׳",
        title: "המקור",
        left: [
          "לפני זמן מה צפיתי בסרטון על קבוצת חוקרים שבעזרת בינה מלאכותית [אם אני זוכר נכון, Axioma] ערכו מחקרים חקירתיים.",
          "המטרה הייתה לגלות צפנים [דפוסים] נסתרים במגילות או בספרים עתיקים (תורה / בשורות).",
        ],
        right: [
          "רעיון זה אינו חדש; להפך, הוא חלק מהדמיון העממי מזה זמן רב.",
          "בהשראתו ערכתי מחקר משלי, והרחבתי את היקפו לשני כתבי קודש נוספים משתי אמונות אחרות.",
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
          "ופיתחתי אפליקציה, כאמצעי הפצה מעשי ומבורך, לזמינות ולהגעה עולמית: Ação do Paraíso.",
        ],
      },
      {
        chapter: "דף ג׳",
        title: "השלמות ההוליסטית",
        left: [
          "Ação do Paraíso מפיצה שיטות מפתיעות, כדי שכולם יוכלו לפתח את השלמות ההוליסטית שלהם.",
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
          "המסע נמשך באפליקציית Ação do Paraíso — ארבע רמות, הערכות חינם בכל מעבר שלב.",
        ],
      },
    ],
  },
  app: {
    heroAlt: "שחר זהוב מעל הרים וים של עננים",
    title: "מי אינו כמה לעולם טוב יותר?",
    intro:
      "אך כדי שיהיה לנו כזה, על בני האדם להיות תחילה טובים יותר. לשם כך, על כולם להגיע לפוטנציאל המנטלי המרבי שלהם, וגם להרחיב את תפיסת המציאות סביבם. כדי שכל זה יתאפשר, אנו זקוקים גם לתוחלת חיים ארוכה יותר כאן.",
    h2: "Ação do Paraíso מפיצה שיטות מפתיעות, כדי שכולם יוכלו לפתח את השלמות ההוליסטית שלהם.",
    cta: "קשה להאמין?!? התקינו את האפליקציה במכשיר הנייד או במחשב וראו!",
    p1: "תוכן האפליקציה מחולק לארבע רמות, עם הערכה חינם בכל מעבר שלב. קיים תשלום לרכישת האפליקציה — המיועד לתחזוקת הארגון ולקיום המטרה.",
    p2: "יש לזכור שאם לא הושג הציון המינימלי בהערכות לעלייה בדרגה, ניתן לבקש מבחן חדש (גם הוא חינם) לאחר תקופת המתנה דומה לזמן השהייה בשלב הנוכחי.",
    p3: "כלומר, לעבור את אותו תהליך הכנה והערכה לקבלה [הנדרש מהמשתתפים שלנו] בתנועה הדתית שלנו.",
    p4: "אז אל תבזבזו זמן, התקינו את ‘אפליקציית Ação do Paraíso’ ומסע מוצלח!",
    langsLabel: "אפשרויות שפה — תרגום חלקי של התוכן",
    langsList: "אנגלית · ערבית · עברית",
    multi: "אפליקציה רב־פלטפורמית התואמת לכל המכשירים: ראו",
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
      "שבה תעניקו הנחות והחזרים כספיים לקהל שלכם ברכישת האפליקציה, ואחוז לעצמכם [כמפיצים].",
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
      "חלוקת קופוני הנחה והחזרים כספיים לעוקבים שלכם.",
      "תשואה כספית לערוץ / לרשת החברתית / וכו׳.",
    ],
    dontWait: "אל תבזבזו זמן!",
    easier: "לשפר את העולם יהיה קל יותר משאתם חושבים:",
    see: "ראו",
    team: "הצטרפו לצוות הזה ויחד נצא במלוא הכוח!",
  },
};

export const dictionaries: Record<Lang, Dict> = { pt, en, ar, he };

const STORAGE_KEY = "adp-lang";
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
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  };

  return <Ctx.Provider value={{ lang, setLang, t: dictionaries[lang] }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
