import type { Locale } from './copy';

// Copy for the "Start a project" onboarding. No prices and no promised reply time (Josh, 2026-11-30):
// the goal is to open a conversation, and the value is discussed by email.

type Opt = { v: string; t: string; d?: string };
export type StartCopy = {
  title: string;
  intro: string;
  stepOf: string; // {n}
  steps: string[];
  s1: { h: string; help: string; options: Opt[]; error: string };
  s2: {
    h: string;
    help: string;
    prompts: string[];
    label: string;
    placeholder: string;
    min: string; // {n}
    existsLabel: string;
    exists: Opt[];
    whenLabel: string;
    when: Opt[];
  };
  s3: {
    h: string;
    help: string;
    name: string;
    email: string;
    company: string;
    whatsapp: string;
    errName: string;
    errEmailEmpty: string;
    errEmail: string;
    errPhone: string;
  };
  s4: {
    h: string;
    help: string;
    edit: string;
    labels: { services: string; description: string; exists: string; when: string; contact: string };
    none: string;
    consent: string;
    consentErr: string;
    privacy: string;
  };
  optional: string;
  nav: { back: string; next: string; send: string; sending: string; close: string; saved: string };
  done: { h: string; p: string; nextLabel: string; next: string[]; close: string };
  fail: { h: string; p: string; mail: string; subject: string };
  /** confirmation e-mail to the visitor (EmailJS auto-reply), in their language */
  mail: { subject: string; title: string; intro: string; summaryLabel: string; signoff: string; footer: string };
};

export const startCopy: Record<Locale, StartCopy> = {
  en: {
    title: 'Start a project',
    intro: 'Four short steps, about two minutes. Nothing is sent until you have reviewed it.',
    stepOf: 'Step {n} of 4',
    steps: ['What you need', 'About the project', 'How to reach you', 'Review and send'],
    s1: {
      h: 'What do you need?',
      help: 'Pick everything that applies. Not sure? Choose the last option and we will work it out together.',
      options: [
        { v: 'app', t: 'Mobile app', d: 'An app for Android and iPhone, from idea to the stores.' },
        { v: 'saas', t: 'SaaS or web platform', d: 'A web product with accounts, payments and an admin area.' },
        { v: 'automation', t: 'Automation', d: 'Connect your tools so repetitive work runs on its own.' },
        { v: 'infrastructure', t: 'Infrastructure', d: 'Hosting, backups, deployments and monitoring.' },
        { v: 'unsure', t: 'Not sure yet', d: 'Tell us the problem and we will suggest the right approach.' },
      ],
      error: 'Choose at least one option to continue.',
    },
    s2: {
      h: 'Tell us about the project',
      help: 'A few sentences are enough. These questions help:',
      prompts: ['What should it solve?', 'Who will use it?', 'What do you use today?'],
      label: 'Your project in a few sentences',
      placeholder:
        'For example: we run a cleaning company and take bookings by WhatsApp. We want an app where clients book and pay, and our team sees the day’s schedule.',
      min: 'Write at least {n} characters so we understand the basics.',
      existsLabel: 'What exists today?',
      exists: [
        { v: 'idea', t: 'Just the idea' },
        { v: 'design', t: 'Designs or a prototype' },
        { v: 'live', t: 'Something already running' },
      ],
      whenLabel: 'When would you like to start?',
      when: [
        { v: 'asap', t: 'As soon as possible' },
        { v: 'soon', t: 'In 1 to 3 months' },
        { v: 'flexible', t: 'No rush' },
        { v: 'unsure', t: 'Not sure' },
      ],
    },
    s3: {
      h: 'How can we reach you?',
      help: 'We reply by email. Add WhatsApp if you prefer a quick chat.',
      name: 'Your name',
      email: 'Email',
      company: 'Company',
      whatsapp: 'WhatsApp',
      errName: 'Please write your name.',
      errEmailEmpty: 'We need an email to reply to you.',
      errEmail: 'This email looks incomplete. It should look like name@company.com.',
      errPhone: 'Use numbers, spaces and +, with the country code, for example +44 7700 900123.',
    },
    s4: {
      h: 'Review and send',
      help: 'Check everything below. You can change any part before sending.',
      edit: 'Edit',
      labels: { services: 'You need', description: 'The project', exists: 'Today', when: 'Start', contact: 'Contact' },
      none: 'Not specified',
      consent: 'I agree that SG Tecnologia e Automações may use these details to reply to this request.',
      consentErr: 'Please tick the box so we can reply to you.',
      privacy: 'We use your details only to answer this request. We do not share or sell them, and we delete them whenever you ask.',
    },
    optional: 'optional',
    nav: { back: 'Back', next: 'Continue', send: 'Send request', sending: 'Sending…', close: 'Close', saved: 'Draft saved on this device' },
    done: {
      h: 'Request received.',
      p: 'Thank you, {name}. We read every request ourselves.',
      nextLabel: 'What happens now',
      next: ['We read your request and note our questions.', 'We reply by email to set up a short call.', 'After the call you receive a written plan for your project.'],
      close: 'Back to the site',
    },
    mail: {
      subject: 'We received your project request',
      title: 'Thank you, {name}. Your request is with us.',
      intro: 'We read every request ourselves. Here is what happens next, and a copy of what you sent us.',
      summaryLabel: 'Your request',
      signoff: 'Speak soon,',
      footer: 'You are receiving this because you sent a request on our website. Reply to this email if anything needs correcting.',
    },
    fail: {
      h: 'We could not send it from here.',
      p: 'Nothing is lost: send the same request from your email app with one click.',
      mail: 'Open my email with the request',
      subject: 'New project request',
    },
  },
  pt: {
    title: 'Começar um projeto',
    intro: 'Quatro passos curtos, cerca de dois minutos. Nada é enviado antes de você revisar.',
    stepOf: 'Passo {n} de 4',
    steps: ['O que você precisa', 'Sobre o projeto', 'Como falar com você', 'Revisar e enviar'],
    s1: {
      h: 'Do que você precisa?',
      help: 'Marque tudo o que se aplica. Não sabe ainda? Escolha a última opção e descobrimos juntos.',
      options: [
        { v: 'app', t: 'Aplicativo mobile', d: 'Um app para Android e iPhone, da ideia às lojas.' },
        { v: 'saas', t: 'SaaS ou plataforma web', d: 'Um produto web com contas, pagamentos e área administrativa.' },
        { v: 'automation', t: 'Automação', d: 'Conectar suas ferramentas para o trabalho repetitivo rodar sozinho.' },
        { v: 'infrastructure', t: 'Infraestrutura', d: 'Hospedagem, backups, publicação e monitoramento.' },
        { v: 'unsure', t: 'Ainda não sei', d: 'Conte o problema e sugerimos o melhor caminho.' },
      ],
      error: 'Escolha pelo menos uma opção para continuar.',
    },
    s2: {
      h: 'Conte sobre o projeto',
      help: 'Algumas frases bastam. Estas perguntas ajudam:',
      prompts: ['O que ele precisa resolver?', 'Quem vai usar?', 'O que você usa hoje?'],
      label: 'Seu projeto em algumas frases',
      placeholder:
        'Por exemplo: temos uma empresa de limpeza e recebemos agendamentos pelo WhatsApp. Queremos um app onde o cliente agenda e paga, e a equipe vê a agenda do dia.',
      min: 'Escreva pelo menos {n} caracteres para entendermos o básico.',
      existsLabel: 'O que já existe hoje?',
      exists: [
        { v: 'idea', t: 'Só a ideia' },
        { v: 'design', t: 'Design ou protótipo' },
        { v: 'live', t: 'Algo já funcionando' },
      ],
      whenLabel: 'Quando gostaria de começar?',
      when: [
        { v: 'asap', t: 'O quanto antes' },
        { v: 'soon', t: 'Em 1 a 3 meses' },
        { v: 'flexible', t: 'Sem pressa' },
        { v: 'unsure', t: 'Não sei' },
      ],
    },
    s3: {
      h: 'Como falamos com você?',
      help: 'Respondemos por e-mail. Se preferir uma conversa rápida, deixe seu WhatsApp.',
      name: 'Seu nome',
      email: 'E-mail',
      company: 'Empresa',
      whatsapp: 'WhatsApp',
      errName: 'Escreva seu nome, por favor.',
      errEmailEmpty: 'Precisamos de um e-mail para responder.',
      errEmail: 'Este e-mail parece incompleto. Ele deve ficar assim: nome@empresa.com.',
      errPhone: 'Use números, espaços e +, com o código do país, por exemplo +55 11 91234 5678.',
    },
    s4: {
      h: 'Revisar e enviar',
      help: 'Confira tudo abaixo. Você pode mudar qualquer parte antes de enviar.',
      edit: 'Editar',
      labels: { services: 'Você precisa', description: 'O projeto', exists: 'Hoje', when: 'Início', contact: 'Contato' },
      none: 'Não informado',
      consent: 'Concordo que a SG Tecnologia e Automações use estes dados para responder a este pedido.',
      consentErr: 'Marque a caixa para podermos responder.',
      privacy: 'Usamos seus dados só para responder a este pedido. Não compartilhamos nem vendemos, e apagamos quando você pedir.',
    },
    optional: 'opcional',
    nav: { back: 'Voltar', next: 'Continuar', send: 'Enviar pedido', sending: 'Enviando…', close: 'Fechar', saved: 'Rascunho salvo neste aparelho' },
    done: {
      h: 'Pedido recebido.',
      p: 'Obrigado, {name}. Lemos cada pedido pessoalmente.',
      nextLabel: 'O que acontece agora',
      next: ['Lemos seu pedido e anotamos nossas perguntas.', 'Respondemos por e-mail para marcar uma conversa curta.', 'Depois da conversa você recebe um plano por escrito para o seu projeto.'],
      close: 'Voltar ao site',
    },
    mail: {
      subject: 'Recebemos seu pedido de projeto',
      title: 'Obrigado, {name}. Seu pedido chegou até nós.',
      intro: 'Lemos cada pedido pessoalmente. Veja o que acontece agora e uma cópia do que você nos enviou.',
      summaryLabel: 'Seu pedido',
      signoff: 'Até breve,',
      footer: 'Você recebeu este e-mail porque enviou um pedido pelo nosso site. Responda a esta mensagem se algo precisar ser corrigido.',
    },
    fail: {
      h: 'Não conseguimos enviar por aqui.',
      p: 'Nada se perdeu: envie o mesmo pedido pelo seu e-mail com um clique.',
      mail: 'Abrir meu e-mail com o pedido',
      subject: 'Novo pedido de projeto',
    },
  },
  fr: {
    title: 'Lancer un projet',
    intro: 'Quatre étapes courtes, environ deux minutes. Rien n’est envoyé avant votre relecture.',
    stepOf: 'Étape {n} sur 4',
    steps: ['Votre besoin', 'Le projet', 'Vous joindre', 'Relire et envoyer'],
    s1: {
      h: 'De quoi avez-vous besoin ?',
      help: 'Cochez tout ce qui s’applique. Pas encore sûr ? Choisissez la dernière option, nous le verrons ensemble.',
      options: [
        { v: 'app', t: 'Application mobile', d: 'Une application Android et iPhone, de l’idée aux stores.' },
        { v: 'saas', t: 'SaaS ou plateforme web', d: 'Un produit web avec comptes, paiements et espace d’administration.' },
        { v: 'automation', t: 'Automatisation', d: 'Relier vos outils pour que le travail répétitif tourne seul.' },
        { v: 'infrastructure', t: 'Infrastructure', d: 'Hébergement, sauvegardes, déploiements et supervision.' },
        { v: 'unsure', t: 'Pas encore sûr', d: 'Décrivez le problème, nous proposerons la bonne approche.' },
      ],
      error: 'Choisissez au moins une option pour continuer.',
    },
    s2: {
      h: 'Parlez-nous du projet',
      help: 'Quelques phrases suffisent. Ces questions aident :',
      prompts: ['Que doit-il résoudre ?', 'Qui l’utilisera ?', 'Qu’utilisez-vous aujourd’hui ?'],
      label: 'Votre projet en quelques phrases',
      placeholder:
        'Par exemple : nous avons une entreprise de nettoyage et prenons les réservations par WhatsApp. Nous voulons une application où les clients réservent et paient, et où l’équipe voit le planning du jour.',
      min: 'Écrivez au moins {n} caractères pour que nous comprenions l’essentiel.',
      existsLabel: 'Qu’existe-t-il aujourd’hui ?',
      exists: [
        { v: 'idea', t: 'Juste l’idée' },
        { v: 'design', t: 'Maquettes ou prototype' },
        { v: 'live', t: 'Quelque chose tourne déjà' },
      ],
      whenLabel: 'Quand souhaitez-vous commencer ?',
      when: [
        { v: 'asap', t: 'Dès que possible' },
        { v: 'soon', t: 'Dans 1 à 3 mois' },
        { v: 'flexible', t: 'Sans urgence' },
        { v: 'unsure', t: 'Je ne sais pas' },
      ],
    },
    s3: {
      h: 'Comment vous joindre ?',
      help: 'Nous répondons par e-mail. Ajoutez WhatsApp si vous préférez un échange rapide.',
      name: 'Votre nom',
      email: 'E-mail',
      company: 'Entreprise',
      whatsapp: 'WhatsApp',
      errName: 'Merci d’indiquer votre nom.',
      errEmailEmpty: 'Il nous faut un e-mail pour vous répondre.',
      errEmail: 'Cet e-mail semble incomplet. Il doit ressembler à nom@entreprise.com.',
      errPhone: 'Utilisez des chiffres, des espaces et +, avec l’indicatif, par exemple +41 79 123 45 67.',
    },
    s4: {
      h: 'Relire et envoyer',
      help: 'Vérifiez tout ci-dessous. Vous pouvez modifier chaque partie avant l’envoi.',
      edit: 'Modifier',
      labels: { services: 'Votre besoin', description: 'Le projet', exists: 'Aujourd’hui', when: 'Début', contact: 'Contact' },
      none: 'Non précisé',
      consent: 'J’accepte que SG Tecnologia e Automações utilise ces informations pour répondre à cette demande.',
      consentErr: 'Cochez la case pour que nous puissions vous répondre.',
      privacy: 'Nous utilisons vos informations uniquement pour répondre à cette demande. Nous ne les partageons ni ne les vendons, et les supprimons à votre demande.',
    },
    optional: 'facultatif',
    nav: { back: 'Retour', next: 'Continuer', send: 'Envoyer la demande', sending: 'Envoi…', close: 'Fermer', saved: 'Brouillon enregistré sur cet appareil' },
    done: {
      h: 'Demande reçue.',
      p: 'Merci, {name}. Nous lisons chaque demande nous-mêmes.',
      nextLabel: 'La suite',
      next: ['Nous lisons votre demande et notons nos questions.', 'Nous répondons par e-mail pour fixer un court échange.', 'Après l’échange, vous recevez un plan écrit pour votre projet.'],
      close: 'Retour au site',
    },
    mail: {
      subject: 'Nous avons reçu votre demande de projet',
      title: 'Merci, {name}. Votre demande est bien arrivée.',
      intro: 'Nous lisons chaque demande nous-mêmes. Voici la suite, et une copie de ce que vous nous avez envoyé.',
      summaryLabel: 'Votre demande',
      signoff: 'À très vite,',
      footer: 'Vous recevez ce message car vous avez envoyé une demande sur notre site. Répondez à cet e-mail si quelque chose doit être corrigé.',
    },
    fail: {
      h: 'L’envoi n’a pas abouti depuis cette page.',
      p: 'Rien n’est perdu : envoyez la même demande depuis votre messagerie en un clic.',
      mail: 'Ouvrir ma messagerie avec la demande',
      subject: 'Nouvelle demande de projet',
    },
  },
  de: {
    title: 'Projekt starten',
    intro: 'Vier kurze Schritte, etwa zwei Minuten. Nichts wird gesendet, bevor Sie es geprüft haben.',
    stepOf: 'Schritt {n} von 4',
    steps: ['Ihr Bedarf', 'Das Projekt', 'Kontakt', 'Prüfen und senden'],
    s1: {
      h: 'Was brauchen Sie?',
      help: 'Wählen Sie alles Zutreffende. Noch unsicher? Nehmen Sie die letzte Option, wir klären es gemeinsam.',
      options: [
        { v: 'app', t: 'Mobile App', d: 'Eine App für Android und iPhone, von der Idee bis in die Stores.' },
        { v: 'saas', t: 'SaaS oder Webplattform', d: 'Ein Webprodukt mit Konten, Zahlungen und Adminbereich.' },
        { v: 'automation', t: 'Automatisierung', d: 'Ihre Werkzeuge verbinden, damit Routinearbeit von selbst läuft.' },
        { v: 'infrastructure', t: 'Infrastruktur', d: 'Hosting, Backups, Deployments und Monitoring.' },
        { v: 'unsure', t: 'Noch unsicher', d: 'Schildern Sie das Problem, wir schlagen den passenden Weg vor.' },
      ],
      error: 'Wählen Sie mindestens eine Option, um fortzufahren.',
    },
    s2: {
      h: 'Erzählen Sie uns vom Projekt',
      help: 'Ein paar Sätze genügen. Diese Fragen helfen:',
      prompts: ['Was soll es lösen?', 'Wer wird es nutzen?', 'Was nutzen Sie heute?'],
      label: 'Ihr Projekt in ein paar Sätzen',
      placeholder:
        'Zum Beispiel: Wir haben eine Reinigungsfirma und nehmen Buchungen per WhatsApp an. Wir möchten eine App, in der Kunden buchen und bezahlen und unser Team den Tagesplan sieht.',
      min: 'Schreiben Sie mindestens {n} Zeichen, damit wir das Wesentliche verstehen.',
      existsLabel: 'Was gibt es heute schon?',
      exists: [
        { v: 'idea', t: 'Nur die Idee' },
        { v: 'design', t: 'Entwürfe oder Prototyp' },
        { v: 'live', t: 'Etwas läuft bereits' },
      ],
      whenLabel: 'Wann möchten Sie starten?',
      when: [
        { v: 'asap', t: 'So bald wie möglich' },
        { v: 'soon', t: 'In 1 bis 3 Monaten' },
        { v: 'flexible', t: 'Ohne Eile' },
        { v: 'unsure', t: 'Weiss ich nicht' },
      ],
    },
    s3: {
      h: 'Wie erreichen wir Sie?',
      help: 'Wir antworten per E-Mail. Geben Sie WhatsApp an, wenn Sie ein kurzes Gespräch bevorzugen.',
      name: 'Ihr Name',
      email: 'E-Mail',
      company: 'Firma',
      whatsapp: 'WhatsApp',
      errName: 'Bitte geben Sie Ihren Namen an.',
      errEmailEmpty: 'Wir brauchen eine E-Mail-Adresse für die Antwort.',
      errEmail: 'Diese E-Mail scheint unvollständig. Sie sollte so aussehen: name@firma.ch.',
      errPhone: 'Nutzen Sie Ziffern, Leerzeichen und +, mit Landesvorwahl, zum Beispiel +41 79 123 45 67.',
    },
    s4: {
      h: 'Prüfen und senden',
      help: 'Prüfen Sie alles unten. Sie können jeden Teil vor dem Senden ändern.',
      edit: 'Ändern',
      labels: { services: 'Ihr Bedarf', description: 'Das Projekt', exists: 'Heute', when: 'Start', contact: 'Kontakt' },
      none: 'Nicht angegeben',
      consent: 'Ich bin einverstanden, dass SG Tecnologia e Automações diese Angaben nutzt, um auf diese Anfrage zu antworten.',
      consentErr: 'Bitte setzen Sie das Häkchen, damit wir antworten können.',
      privacy: 'Wir nutzen Ihre Angaben nur, um diese Anfrage zu beantworten. Wir geben sie nicht weiter, verkaufen sie nicht und löschen sie auf Wunsch.',
    },
    optional: 'optional',
    nav: { back: 'Zurück', next: 'Weiter', send: 'Anfrage senden', sending: 'Wird gesendet…', close: 'Schliessen', saved: 'Entwurf auf diesem Gerät gespeichert' },
    done: {
      h: 'Anfrage erhalten.',
      p: 'Danke, {name}. Wir lesen jede Anfrage selbst.',
      nextLabel: 'So geht es weiter',
      next: ['Wir lesen Ihre Anfrage und notieren unsere Fragen.', 'Wir antworten per E-Mail, um ein kurzes Gespräch zu vereinbaren.', 'Nach dem Gespräch erhalten Sie einen schriftlichen Plan für Ihr Projekt.'],
      close: 'Zurück zur Website',
    },
    mail: {
      subject: 'Wir haben Ihre Projektanfrage erhalten',
      title: 'Danke, {name}. Ihre Anfrage ist bei uns.',
      intro: 'Wir lesen jede Anfrage selbst. So geht es weiter, und hier eine Kopie dessen, was Sie uns geschickt haben.',
      summaryLabel: 'Ihre Anfrage',
      signoff: 'Bis bald,',
      footer: 'Sie erhalten diese E-Mail, weil Sie über unsere Website eine Anfrage gesendet haben. Antworten Sie auf diese E-Mail, falls etwas korrigiert werden muss.',
    },
    fail: {
      h: 'Von hier aus konnten wir nicht senden.',
      p: 'Nichts ist verloren: Senden Sie dieselbe Anfrage mit einem Klick aus Ihrem E-Mail-Programm.',
      mail: 'E-Mail mit der Anfrage öffnen',
      subject: 'Neue Projektanfrage',
    },
  },
};
