export const profiles = {
  github: 'https://github.com/vincentdecooman',
  linkedin: 'https://www.linkedin.com/in/vdecooman/',
};

export const languages = {
  fr: { locale: 'fr-CA', path: '/', label: 'Français' },
  en: { locale: 'en-CA', path: '/en/', label: 'English' },
};

export type Language = keyof typeof languages;

export const content = {
  fr: {
    title: 'Vincent De Cooman | Développeur full-stack senior à Montréal',
    description:
      'Réalisations et parcours de Vincent De Cooman, développeur full-stack senior chez Altevo à Montréal, spécialisé en React, .NET, Angular et Django.',
    skip: 'Aller au contenu',
    projects: 'Réalisations',
    experience: 'Expérience',
    theme: 'Mode sombre',
    senior: 'Développeur full-stack senior',
    intro: 'Conception d’applications web chez',
    mission: 'de l’analyse des besoins à la mise en production.',
    explore: 'Voir les réalisations',
    project: {
      type: 'Projet client · Site web',
      summary:
        'Conception et développement du site bilingue de FDC Multiservices, de la structure des pages à la mise en ligne.',
      open: 'Découvrir le projet',
      close: 'Fermer',
      label: 'Conception et développement',
      heading: 'Du service à la soumission',
      preview: 'Format de l’aperçu',
      desktop: 'Ordinateur',
      desktopAlt: 'Accueil de FDC Multiservices sur ordinateur',
      mobileAlt: 'Accueil de FDC Multiservices sur mobile',
      details: [
        'Pour faciliter la recherche locale, le site consacre une page à chacun des quatre services d’entretien résidentiel et commercial et à chacune des trois régions desservies.',
        'Le formulaire de soumission reprend automatiquement le service ou la région de la page consultée.',
      ],
    },
    work: 'Expérience professionnelle',
    developer: 'Développeur full-stack',
    teachingAssistant: 'Auxiliaire d’enseignement',
    education: 'Formation',
    studies: {
      degree: 'Baccalauréat ès sciences par cumul',
      status: 'En cours · 2 certificats obtenus',
      certificates: [
        {
          title: 'Certificat en informatique appliquée',
          school: 'Université de Montréal',
          dates: 'Août 2022 – Juil. 2024',
        },
        {
          title: 'Certificat en cybersécurité des réseaux',
          school: 'Polytechnique Montréal',
          dates: 'Août 2020 – Déc. 2021',
        },
        {
          title: 'Certificat en gestion d’entreprise',
          school: 'HEC Montréal',
          dates: 'Début prévu en janvier 2027',
        },
      ],
      diploma: 'DEC en techniques de l’informatique',
    },
    contact: {
      title: 'Contact',
      photo: 'Vincent à son poste de travail',
      punctuation: '.',
      name: 'Nom',
      email: 'Courriel',
      send: 'Envoyer le message',
      sending: 'Envoi en cours…',
      success: 'Merci ! Votre message a bien été envoyé.',
      error: 'Le message n’a pas pu être envoyé. Réessayez ou écrivez à vincent@decooman.ca.',
      required: 'Veuillez remplir ce champ.',
    },
    top: 'Haut de page',
  },
  en: {
    title: 'Vincent De Cooman | Senior full-stack developer in Montréal',
    description:
      'Projects and experience of Vincent De Cooman, a senior full-stack developer at Altevo in Montréal specializing in React, .NET, Angular and Django.',
    skip: 'Skip to content',
    projects: 'Projects',
    experience: 'Experience',
    theme: 'Dark mode',
    senior: 'Senior full-stack developer',
    intro: 'Web application development at',
    mission: 'from the first client meeting to launch.',
    explore: 'View projects',
    project: {
      type: 'Client project · Website',
      summary:
        'Design and development of FDC Multiservices’ bilingual website, from page structure to launch.',
      open: 'View project',
      close: 'Close',
      label: 'Design and development',
      heading: 'From service selection to a quote',
      preview: 'Preview size',
      desktop: 'Desktop',
      desktopAlt: 'FDC Multiservices homepage on desktop',
      mobileAlt: 'FDC Multiservices homepage on mobile',
      details: [
        'To help local customers find FDC Multiservices, the site has dedicated pages for its four residential and commercial maintenance services and the three regions it serves.',
        'The quote form automatically fills in the service or region from the page visited.',
      ],
    },
    work: 'Work experience',
    developer: 'Full-stack developer',
    teachingAssistant: 'Teaching Assistant',
    education: 'Education',
    studies: {
      degree: 'Bachelor of Science (combined certificates)',
      status: 'In progress · 2 certificates earned',
      certificates: [
        {
          title: 'Certificate in Applied Computer Science',
          school: 'Université de Montréal',
          dates: 'Aug 2022 – Jul 2024',
        },
        {
          title: 'Certificate in Network Cybersecurity',
          school: 'Polytechnique Montréal',
          dates: 'Aug 2020 – Dec 2021',
        },
        {
          title: 'Certificate in Business Management',
          school: 'HEC Montréal',
          dates: 'Planned start in January 2027',
        },
      ],
      diploma: 'College Diploma (DEC) in Computer Science',
    },
    contact: {
      title: 'Get in touch',
      photo: 'Vincent at his desk',
      punctuation: '.',
      name: 'Name',
      email: 'Email',
      send: 'Send message',
      sending: 'Sending…',
      success: 'Thank you! Your message has been sent.',
      error: 'Your message could not be sent. Try again or email vincent@decooman.ca.',
      required: 'Please fill out this field.',
    },
    top: 'Back to top',
  },
};

export const jobs = [
  {
    company: 'Altevo',
    role: 'senior',
    fr: {
      dates: 'Sept. 2026 – Aujourd’hui',
      description:
        'Développement d’applications web en React et C#/.NET sur AWS et Azure, avec authentification Microsoft Entra. Le mandat couvre aussi l’analyse des besoins avec les clients, les estimations et les revues de code.',
    },
    en: {
      dates: 'Sep 2026 – Present',
      description:
        'Development of React and C#/.NET web applications on AWS and Azure with Microsoft Entra authentication. The role also covers client requirements, project estimates and code reviews.',
    },
  },
  {
    company: 'Wabtec Inspection Technology',
    role: 'developer',
    fr: {
      dates: 'Mai – Août 2026',
      description:
        'Conception de l’interface Angular et développement de la logique métier en TypeScript pour une application d’inspection non destructive. Des tests de bout en bout valident les principaux parcours d’utilisation.',
    },
    en: {
      dates: 'May – Aug 2026',
      description:
        'Development of the Angular interface and TypeScript business logic for a non-destructive inspection application. End-to-end tests cover key user workflows.',
    },
  },
  {
    company: 'Lucilab',
    role: 'developer',
    fr: {
      dates: 'Juil. 2024 – Avril 2026',
      description:
        'Développement d’une application de prévention en santé avec Angular et Django. Automatisation des tests et mise en place de communications par courriel pour 20 000 utilisateurs. Accompagnement de nouveaux collègues et encadrement d’une stagiaire.',
    },
    en: {
      dates: 'Jul 2024 – Apr 2026',
      description:
        'Development of a preventive health application with Angular and Django, including automated tests and email communications for 20,000 users. The role also involved onboarding new team members and mentoring an intern.',
    },
  },
  {
    company: 'Desjardins',
    role: 'developer',
    fr: {
      dates: 'Mars 2020 – Juil. 2024',
      description:
        'Conception d’interfaces Angular et d’API Java avec Spring Boot pour une plateforme de sensibilisation à la cybersécurité déployée auprès de 56 000 employés. Participation aux revues de code et à la livraison continue.',
    },
    en: {
      dates: 'Mar 2020 – Jul 2024',
      description:
        'Angular interfaces and Java APIs built with Spring Boot supported a cybersecurity awareness platform for 56,000 employees. Responsibilities included code reviews and continuous delivery.',
    },
  },
  {
    company: 'Université de Montréal',
    role: 'teachingAssistant',
    fr: {
      dates: 'Sept. – Déc. 2023',
      description:
        'Soutien aux étudiants, correction des travaux et rétroaction dans le cadre du cours IFT1144 – Introduction à la programmation Internet.',
    },
    en: {
      dates: 'Sep – Dec 2023',
      description:
        'Student support, grading and feedback for IFT1144 – Introduction to Internet Programming.',
    },
  },
] as const;
