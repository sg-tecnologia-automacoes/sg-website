export const locales = ['en', 'pt', 'fr', 'de'] as const;
export type Locale = (typeof locales)[number];

// Company inbox (Josh, 2026-11-30). Change it here only.
export const CONTACT_EMAIL = 'sgtechnologyautomation@gmail.com';

type Block = { h3: string; p: string };
type Section = {
  id: string;
  nav: string;
  h2: string;
  /** leading words of h2 set in the accent colour (the service name) */
  accent: number;
  lead: string;
  deliver: string[];
  block: Block;
  stack: string;
  note?: string;
};
type Step = { h3: string; p: string };

export type Copy = {
  htmlLang: string;
  langName: string;
  title: string;
  description: string;
  heroTitle: string;
  heroSub: string;
  heroLede: string;
  ctaStart: string;
  ctaSee: string;
  deliverLabel: string;
  stackLabel: string;
  sections: Section[];
  finale: { h2: string; p: string; email: string; stepsLabel: string; steps: Step[]; founders: string; legal: string };
  langLabel: string;
  skip: string;
};

export const copy: Record<Locale, Copy> = {
  en: {
    htmlLang: 'en-GB',
    langName: 'English',
    title: 'SG Technology & Automation: mobile apps, SaaS, automation and infrastructure',
    description:
      'A London technology company. We design and build mobile apps for Android and iPhone, and the SaaS, automation and infrastructure behind them.',
    heroTitle: 'SG TECHNOLOGY',
    heroSub: 'Apps · SaaS · Automation · Infrastructure',
    heroLede: 'We design and build mobile apps, and everything behind them: the product, the automations and the infrastructure they run on.',
    ctaStart: 'Start a project',
    ctaSee: 'See what we build',
    deliverLabel: 'What you get',
    stackLabel: 'Built with',
    sections: [
      {
        id: 'apps',
        nav: 'Apps',
        h2: 'Mobile apps that feel at home on both phones.',
        accent: 2,
        lead: 'We design and build for Android and iPhone from a single codebase, then sweat the details each platform expects: its gestures, its keyboard, its sheets and its haptics. Your users get one product that still feels native in their hand.',
        deliver: [
          'Product design: flows, screens and a clickable prototype before any code',
          'One codebase shipping to Google Play and the App Store',
          'Offline-first data that syncs when the signal comes back',
          'Signed builds, store listings and closed testing through to launch',
        ],
        block: {
          h3: 'Built to be trusted.',
          p: 'Data stays on the device unless your users ask for it to leave. Money is stored exactly, in pennies, and every calculation rule has a test.',
        },
        stack: 'Kotlin Multiplatform · Compose Multiplatform · Flutter · Dart',
        note: 'Built in-house: Finora, a personal finance app, in closed testing on Google Play.',
      },
      {
        id: 'saas',
        nav: 'SaaS',
        h2: 'SaaS, from first sketch to first subscriber.',
        accent: 1,
        lead: 'We build the web product and the business underneath it: who can sign in, what they pay, what your team sees, and the API your apps talk to.',
        deliver: [
          'Accounts, roles and secure sign-in',
          'Subscriptions, billing and invoices',
          'An admin area your team can run the business from',
          'One documented API shared by the web and the apps',
        ],
        block: {
          h3: 'Nothing ships unreviewed.',
          p: 'Every change is a pull request, reviewed by the other engineer and merged only with a green CI run.',
        },
        stack: 'Laravel · PHP · REST APIs · GitHub Actions',
      },
      {
        id: 'automation',
        nav: 'Automation',
        h2: 'Automation that does the repetitive work.',
        accent: 1,
        lead: 'Most businesses still run on copy and paste between tools. We connect the ones you already use, so orders, invoices, leads and reports move on their own and your people get back to the work that needs them.',
        deliver: [
          'Integrations between your CRM, shop, accounting and email',
          'Scheduled jobs and webhooks that run while you sleep',
          'Lead capture and follow-up that never forgets a contact',
          'Reports that build themselves and land in your inbox',
        ],
        block: {
          h3: 'Visible and reversible.',
          p: 'Each automation records what it did and can be paused, so you always know what ran and why.',
        },
        stack: 'APIs · Webhooks · Scheduled jobs · Your existing tools',
      },
      {
        id: 'infrastructure',
        nav: 'Infrastructure',
        h2: 'Infrastructure you never have to think about.',
        accent: 1,
        lead: 'Servers, databases, backups and the pipeline that ships your code: set up once, properly, and written down, so nothing depends on one person’s memory.',
        deliver: [
          'Hosting sized to your real traffic',
          'Daily backups, with a restore that has actually been tested',
          'Every change built, tested and deployed the same way',
          'Monitoring and alerts, so problems reach us before your customers',
        ],
        block: {
          h3: 'Small, safe releases.',
          p: 'Builds are signed and roll out in stages: first to testers, then to everyone.',
        },
        stack: 'GitHub Actions · Docker · Linux · Managed databases',
      },
    ],
    finale: {
      h2: 'Let’s build yours.',
      p: 'Based in London, working with businesses in the UK, Switzerland and Brazil, in English, Portuguese, French and German.',
      email: 'Email us',
      stepsLabel: 'How a project runs',
      steps: [
        { h3: 'Conversation', p: 'You tell us the problem. We ask the questions that change the plan.' },
        { h3: 'Written plan', p: 'Scope, milestones and price on paper before any code is written.' },
        { h3: 'Build in the open', p: 'Small releases you can try as we go, every change reviewed.' },
        { h3: 'Launch and after', p: 'Store and server release, then monitoring and the next version.' },
      ],
      founders: 'Founded by Josh and Gustavo, the two engineers who build every project.',
      legal: 'SG Tecnologia e Automações · London',
    },
    langLabel: 'Language',
    skip: 'Skip to content',
  },
  pt: {
    htmlLang: 'pt-BR',
    langName: 'Português',
    title: 'SG Tecnologia e Automações: apps, SaaS, automação e infraestrutura',
    description:
      'Empresa de tecnologia em Londres. Criamos apps para Android e iPhone, e o SaaS, as automações e a infraestrutura por trás deles.',
    heroTitle: 'SG TECNOLOGIA',
    heroSub: 'Apps · SaaS · Automação · Infraestrutura',
    heroLede: 'Criamos aplicativos mobile e tudo o que está por trás deles: o produto, as automações e a infraestrutura onde rodam.',
    ctaStart: 'Começar um projeto',
    ctaSee: 'Ver o que fazemos',
    deliverLabel: 'O que você recebe',
    stackLabel: 'Feito com',
    sections: [
      {
        id: 'apps',
        nav: 'Apps',
        h2: 'Apps que ficam naturais nos dois celulares.',
        accent: 1,
        lead: 'Desenhamos e desenvolvemos para Android e iPhone a partir de um código só, e depois cuidamos dos detalhes que cada sistema espera: gestos, teclado, folhas e vibração. Seu usuário recebe um produto único que continua parecendo nativo na mão dele.',
        deliver: [
          'Design de produto: fluxos, telas e protótipo clicável antes de qualquer código',
          'Um código publicado no Google Play e na App Store',
          'Dados que funcionam sem internet e sincronizam quando o sinal volta',
          'Builds assinados, páginas nas lojas e teste fechado até o lançamento',
        ],
        block: {
          h3: 'Feito para ser confiável.',
          p: 'Os dados ficam no aparelho, a menos que o usuário peça para sair. Dinheiro é guardado exato, em centavos, e toda regra de cálculo tem teste.',
        },
        stack: 'Kotlin Multiplatform · Compose Multiplatform · Flutter · Dart',
        note: 'Produto próprio: Finora, app de finanças pessoais, em teste fechado no Google Play.',
      },
      {
        id: 'saas',
        nav: 'SaaS',
        h2: 'SaaS, do primeiro rascunho ao primeiro assinante.',
        accent: 1,
        lead: 'Construímos o produto web e o negócio por baixo dele: quem pode entrar, quanto paga, o que sua equipe vê e a API com que seus apps conversam.',
        deliver: [
          'Contas, permissões e login seguro',
          'Assinaturas, cobrança e notas',
          'Uma área administrativa de onde sua equipe toca o negócio',
          'Uma API documentada, a mesma para a web e para os apps',
        ],
        block: {
          h3: 'Nada entra sem revisão.',
          p: 'Toda mudança é um pull request, revisado pelo outro engenheiro e só entra com o CI verde.',
        },
        stack: 'Laravel · PHP · APIs REST · GitHub Actions',
      },
      {
        id: 'automation',
        nav: 'Automação',
        h2: 'Automação que faz o trabalho repetitivo.',
        accent: 1,
        lead: 'A maioria das empresas ainda funciona copiando e colando entre ferramentas. Conectamos as que você já usa, para que pedidos, notas, leads e relatórios andem sozinhos e sua equipe volte ao trabalho que precisa dela.',
        deliver: [
          'Integrações entre CRM, loja, contabilidade e e-mail',
          'Tarefas agendadas e webhooks que rodam enquanto você dorme',
          'Captura e acompanhamento de leads que não esquece ninguém',
          'Relatórios que se montam sozinhos e chegam no seu e-mail',
        ],
        block: {
          h3: 'Visível e reversível.',
          p: 'Cada automação registra o que fez e pode ser pausada, então você sempre sabe o que rodou e por quê.',
        },
        stack: 'APIs · Webhooks · Tarefas agendadas · As ferramentas que você já usa',
      },
      {
        id: 'infrastructure',
        nav: 'Infraestrutura',
        h2: 'Infraestrutura em que você nunca precisa pensar.',
        accent: 1,
        lead: 'Servidores, bancos de dados, backups e o pipeline que publica o seu código: montados uma vez, do jeito certo, e documentados, para nada depender da memória de uma pessoa.',
        deliver: [
          'Hospedagem dimensionada para o seu tráfego real',
          'Backup diário, com uma restauração que foi testada de verdade',
          'Toda mudança compilada, testada e publicada do mesmo jeito',
          'Monitoramento e alertas, para o problema chegar a nós antes do seu cliente',
        ],
        block: {
          h3: 'Lançamentos pequenos e seguros.',
          p: 'Os builds são assinados e liberados em etapas: primeiro para testadores, depois para todos.',
        },
        stack: 'GitHub Actions · Docker · Linux · Bancos de dados gerenciados',
      },
    ],
    finale: {
      h2: 'Vamos construir o seu.',
      p: 'Com base em Londres, trabalhando com empresas no Reino Unido, na Suíça e no Brasil, em inglês, português, francês e alemão.',
      email: 'Mande um e-mail',
      stepsLabel: 'Como um projeto anda',
      steps: [
        { h3: 'Conversa', p: 'Você conta o problema. Nós fazemos as perguntas que mudam o plano.' },
        { h3: 'Plano por escrito', p: 'Escopo, etapas e preço no papel antes de qualquer código.' },
        { h3: 'Construção aberta', p: 'Entregas pequenas que você testa no caminho, cada mudança revisada.' },
        { h3: 'Lançamento e depois', p: 'Publicação nas lojas e no servidor, depois monitoramento e a próxima versão.' },
      ],
      founders: 'Fundada por Josh e Gustavo, os dois engenheiros que constroem cada projeto.',
      legal: 'SG Tecnologia e Automações · Londres',
    },
    langLabel: 'Idioma',
    skip: 'Pular para o conteúdo',
  },
  fr: {
    htmlLang: 'fr',
    langName: 'Français',
    title: 'SG Technology & Automation : applications mobiles, SaaS, automatisation et infrastructure',
    description:
      'Une entreprise technologique à Londres. Nous concevons des applications pour Android et iPhone, ainsi que le SaaS, l’automatisation et l’infrastructure qui les font tourner.',
    heroTitle: 'SG TECHNOLOGY',
    heroSub: 'Apps · SaaS · Automatisation · Infrastructure',
    heroLede: 'Nous concevons et développons des applications mobiles, et tout ce qui se trouve derrière : le produit, les automatisations et l’infrastructure qui les fait tourner.',
    ctaStart: 'Lancer un projet',
    ctaSee: 'Voir ce que nous faisons',
    deliverLabel: 'Ce que vous obtenez',
    stackLabel: 'Technologies',
    sections: [
      {
        id: 'apps',
        nav: 'Apps',
        h2: 'Des applications à leur place sur les deux téléphones.',
        accent: 2,
        lead: 'Nous concevons pour Android et iPhone à partir d’un seul code, puis nous soignons ce que chaque système attend : ses gestes, son clavier, ses panneaux et ses retours haptiques. Vos utilisateurs ont un seul produit, qui reste natif dans leur main.',
        deliver: [
          'Design produit : parcours, écrans et prototype cliquable avant toute ligne de code',
          'Un seul code publié sur Google Play et l’App Store',
          'Des données qui fonctionnent hors ligne et se synchronisent au retour du réseau',
          'Versions signées, fiches des stores et tests fermés jusqu’au lancement',
        ],
        block: {
          h3: 'Pensée pour inspirer confiance.',
          p: 'Les données restent sur l’appareil, sauf si l’utilisateur demande à les partager. Les montants sont stockés exactement, en centimes, et chaque règle de calcul est testée.',
        },
        stack: 'Kotlin Multiplatform · Compose Multiplatform · Flutter · Dart',
        note: 'Produit maison : Finora, une application de finances personnelles, en test fermé sur Google Play.',
      },
      {
        id: 'saas',
        nav: 'SaaS',
        h2: 'Du SaaS, du premier croquis au premier abonné.',
        accent: 2,
        lead: 'Nous construisons le produit web et l’entreprise qui le porte : qui peut se connecter, ce qu’il paie, ce que votre équipe voit, et l’API avec laquelle vos applications dialoguent.',
        deliver: [
          'Comptes, rôles et connexion sécurisée',
          'Abonnements, facturation et factures',
          'Un espace d’administration pour piloter l’activité',
          'Une API documentée, partagée par le web et les applications',
        ],
        block: {
          h3: 'Rien ne part sans relecture.',
          p: 'Chaque changement passe par une pull request, relue par l’autre ingénieur et fusionnée seulement avec une CI au vert.',
        },
        stack: 'Laravel · PHP · API REST · GitHub Actions',
      },
      {
        id: 'automation',
        nav: 'Automatisation',
        h2: 'L’automatisation qui fait le travail répétitif.',
        accent: 1,
        lead: 'La plupart des entreprises fonctionnent encore au copier-coller entre outils. Nous relions ceux que vous utilisez déjà, pour que commandes, factures, prospects et rapports circulent seuls et que vos équipes reviennent au travail qui a besoin d’elles.',
        deliver: [
          'Intégrations entre CRM, boutique, comptabilité et e-mail',
          'Tâches planifiées et webhooks qui tournent pendant la nuit',
          'Capture et relance des prospects, sans en oublier un seul',
          'Des rapports qui se construisent seuls et arrivent dans votre boîte',
        ],
        block: {
          h3: 'Visible et réversible.',
          p: 'Chaque automatisation garde une trace de ce qu’elle a fait et peut être mise en pause : vous savez toujours ce qui a tourné, et pourquoi.',
        },
        stack: 'API · Webhooks · Tâches planifiées · Vos outils actuels',
      },
      {
        id: 'infrastructure',
        nav: 'Infrastructure',
        h2: 'Une infrastructure à laquelle vous n’avez plus à penser.',
        accent: 2,
        lead: 'Serveurs, bases de données, sauvegardes et la chaîne qui déploie votre code : installés une fois, correctement, et documentés, pour que rien ne dépende de la mémoire d’une seule personne.',
        deliver: [
          'Un hébergement dimensionné pour votre trafic réel',
          'Des sauvegardes quotidiennes, avec une restauration réellement testée',
          'Chaque changement compilé, testé et déployé de la même façon',
          'Supervision et alertes, pour que le problème nous arrive avant vos clients',
        ],
        block: {
          h3: 'Des mises en production petites et sûres.',
          p: 'Les versions sont signées et déployées par étapes : d’abord aux testeurs, puis à tout le monde.',
        },
        stack: 'GitHub Actions · Docker · Linux · Bases de données managées',
      },
    ],
    finale: {
      h2: 'Construisons la vôtre.',
      p: 'Basés à Londres, nous travaillons avec des entreprises au Royaume-Uni, en Suisse et au Brésil, en anglais, portugais, français et allemand.',
      email: 'Écrivez-nous',
      stepsLabel: 'Comment se déroule un projet',
      steps: [
        { h3: 'Échange', p: 'Vous nous exposez le problème. Nous posons les questions qui changent le plan.' },
        { h3: 'Plan écrit', p: 'Périmètre, étapes et prix sur papier avant la première ligne de code.' },
        { h3: 'Construction ouverte', p: 'De petites livraisons à tester en chemin, chaque changement relu.' },
        { h3: 'Lancement et suite', p: 'Mise en ligne sur les stores et les serveurs, puis supervision et la version suivante.' },
      ],
      founders: 'Fondée par Josh et Gustavo, les deux ingénieurs qui réalisent chaque projet.',
      legal: 'SG Tecnologia e Automações · Londres',
    },
    langLabel: 'Langue',
    skip: 'Aller au contenu',
  },
  de: {
    htmlLang: 'de',
    langName: 'Deutsch',
    title: 'SG Technology & Automation: Mobile Apps, SaaS, Automatisierung und Infrastruktur',
    description:
      'Ein Technologieunternehmen in London. Wir entwickeln Apps für Android und iPhone sowie das SaaS, die Automatisierung und die Infrastruktur dahinter.',
    heroTitle: 'SG TECHNOLOGY',
    heroSub: 'Apps · SaaS · Automatisierung · Infrastruktur',
    heroLede: 'Wir gestalten und entwickeln mobile Apps und alles, was dahintersteht: das Produkt, die Automatisierungen und die Infrastruktur, auf der sie laufen.',
    ctaStart: 'Projekt starten',
    ctaSee: 'Was wir bauen',
    deliverLabel: 'Was Sie bekommen',
    stackLabel: 'Technologien',
    sections: [
      {
        id: 'apps',
        nav: 'Apps',
        h2: 'Mobile Apps, die sich auf beiden Telefonen zu Hause fühlen.',
        accent: 2,
        lead: 'Wir gestalten und entwickeln für Android und iPhone aus einer Codebasis und kümmern uns dann um die Details, die jedes System erwartet: Gesten, Tastatur, Sheets und Haptik. Ihre Nutzer bekommen ein Produkt, das sich trotzdem nativ anfühlt.',
        deliver: [
          'Produktdesign: Abläufe, Screens und ein klickbarer Prototyp vor der ersten Zeile Code',
          'Eine Codebasis für Google Play und den App Store',
          'Offline-fähige Daten, die sich synchronisieren, sobald wieder Empfang da ist',
          'Signierte Builds, Store-Einträge und geschlossene Tests bis zum Launch',
        ],
        block: {
          h3: 'Gebaut, um Vertrauen zu verdienen.',
          p: 'Daten bleiben auf dem Gerät, solange Ihre Nutzer nichts anderes wünschen. Beträge werden exakt in Rappen und Cent gespeichert, und jede Rechenregel ist getestet.',
        },
        stack: 'Kotlin Multiplatform · Compose Multiplatform · Flutter · Dart',
        note: 'Eigenes Produkt: Finora, eine App für persönliche Finanzen, im geschlossenen Test bei Google Play.',
      },
      {
        id: 'saas',
        nav: 'SaaS',
        h2: 'SaaS, von der ersten Skizze zum ersten Abonnenten.',
        accent: 1,
        lead: 'Wir bauen das Webprodukt und das Geschäft darunter: wer sich anmelden darf, was er bezahlt, was Ihr Team sieht und die API, mit der Ihre Apps sprechen.',
        deliver: [
          'Konten, Rollen und sichere Anmeldung',
          'Abos, Abrechnung und Rechnungen',
          'Ein Adminbereich, aus dem Ihr Team das Geschäft steuert',
          'Eine dokumentierte API für Web und Apps zugleich',
        ],
        block: {
          h3: 'Nichts geht ungeprüft live.',
          p: 'Jede Änderung ist ein Pull Request, geprüft vom anderen Ingenieur und erst mit grüner CI zusammengeführt.',
        },
        stack: 'Laravel · PHP · REST-APIs · GitHub Actions',
      },
      {
        id: 'automation',
        nav: 'Automatisierung',
        h2: 'Automatisierung, die die Routine übernimmt.',
        accent: 1,
        lead: 'Die meisten Unternehmen laufen noch mit Kopieren und Einfügen zwischen Werkzeugen. Wir verbinden die, die Sie schon nutzen, damit Bestellungen, Rechnungen, Leads und Berichte von selbst fliessen und Ihr Team wieder die Arbeit macht, die es braucht.',
        deliver: [
          'Integrationen zwischen CRM, Shop, Buchhaltung und E-Mail',
          'Geplante Jobs und Webhooks, die laufen, während Sie schlafen',
          'Lead-Erfassung und Nachfassen, ohne einen Kontakt zu vergessen',
          'Berichte, die sich selbst erstellen und in Ihrem Postfach landen',
        ],
        block: {
          h3: 'Nachvollziehbar und umkehrbar.',
          p: 'Jede Automatisierung protokolliert, was sie getan hat, und lässt sich pausieren. So wissen Sie immer, was gelaufen ist und warum.',
        },
        stack: 'APIs · Webhooks · Geplante Jobs · Ihre bestehenden Werkzeuge',
      },
      {
        id: 'infrastructure',
        nav: 'Infrastruktur',
        h2: 'Infrastruktur, an die Sie nie denken müssen.',
        accent: 1,
        lead: 'Server, Datenbanken, Backups und die Pipeline, die Ihren Code ausliefert: einmal richtig eingerichtet und dokumentiert, damit nichts vom Gedächtnis einer einzelnen Person abhängt.',
        deliver: [
          'Hosting, ausgelegt auf Ihren echten Traffic',
          'Tägliche Backups mit einer Wiederherstellung, die wirklich getestet ist',
          'Jede Änderung auf dieselbe Weise gebaut, getestet und ausgeliefert',
          'Monitoring und Alarme, damit Probleme uns vor Ihren Kunden erreichen',
        ],
        block: {
          h3: 'Kleine, sichere Releases.',
          p: 'Builds sind signiert und werden schrittweise ausgerollt: zuerst an Tester, dann an alle.',
        },
        stack: 'GitHub Actions · Docker · Linux · Verwaltete Datenbanken',
      },
    ],
    finale: {
      h2: 'Bauen wir Ihre.',
      p: 'Mit Sitz in London, für Unternehmen in Grossbritannien, der Schweiz und Brasilien, auf Englisch, Portugiesisch, Französisch und Deutsch.',
      email: 'Schreiben Sie uns',
      stepsLabel: 'So läuft ein Projekt',
      steps: [
        { h3: 'Gespräch', p: 'Sie schildern das Problem. Wir stellen die Fragen, die den Plan verändern.' },
        { h3: 'Schriftlicher Plan', p: 'Umfang, Meilensteine und Preis auf Papier, bevor Code entsteht.' },
        { h3: 'Offen bauen', p: 'Kleine Releases, die Sie unterwegs testen, jede Änderung geprüft.' },
        { h3: 'Launch und danach', p: 'Veröffentlichung in Stores und auf Servern, dann Monitoring und die nächste Version.' },
      ],
      founders: 'Gegründet von Josh und Gustavo, den zwei Ingenieuren hinter jedem Projekt.',
      legal: 'SG Tecnologia e Automações · London',
    },
    langLabel: 'Sprache',
    skip: 'Zum Inhalt springen',
  },
};

export const localePath = (l: Locale) => (l === 'en' ? '/' : `/${l}/`);
