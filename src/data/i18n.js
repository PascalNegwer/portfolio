import { reactive, watch } from 'vue'

export const locale = reactive({
  lang: localStorage.getItem('portfolio-lang') || 'de'
})

watch(
  () => locale.lang,
  (l) => {
    localStorage.setItem('portfolio-lang', l)
    document.documentElement.lang = l
  },
  { immediate: true }
)

export function toggleLang() {
  locale.lang = locale.lang === 'de' ? 'en' : 'de'
}

export const translations = {
  de: {
    nav: [
      { id: 'about', label: 'Über mich' },
      { id: 'skills', label: 'Kompetenzen' },
      { id: 'experience', label: 'Erfahrung' },
      { id: 'contact', label: 'Kontakt' }
    ],
    hero: {
      tagline: 'PHP-Entwickler & Software-Architekt',
      available: 'Offen für neue Möglichkeiten',
      line: 'Über 10 Jahre Software-Entwicklung im E-Commerce bei den Kömpf Onlineshops (koempf24.de) — heute vor allem agentische KI-Entwicklung.',
      ctaGithub: 'GitHub',
      ctaLinkedIn: 'LinkedIn',
      ctaContact: 'Kontakt'
    },
    about: [
      'Hi, ich bin Pascal. Seit über 10 Jahren entwickle ich Software im E-Commerce — aktuell bei koempf24.de als PHP-Entwickler und Software-Architekt.',
      'Durch KI arbeite ich heute hauptsächlich agentisch: KI-Agenten unterstützen mich bei Entwicklung, Architektur und Automatisierung.',
      'Mein duales Studium der Onlinemedien an der DHBW Mosbach habe ich abgeschlossen. Daneben baue ich gerne Webanwendungen mit modernen Frontend-Stacks wie Vue 3, Vite und Tailwind CSS.'
    ],
    skillsTitle: 'Kompetenzen',
    skillAreas: [
      {
        title: 'Softwarearchitektur',
        blurb: 'Design und Betrieb skalierbarer E-Commerce-Systeme — von der API bis zur Infrastruktur.',
        tags: ['PHP', 'Go', 'Docker', 'REST APIs', 'Microservices', 'Systemdesign']
      },
      {
        title: 'Projektmanagement',
        blurb: 'Agile Teams führen und Projekte zuverlässig ans Ziel bringen.',
        tags: ['Scrum', 'Kanban', 'Agile', 'Teamführung', 'Lieferverantwortung']
      },
      {
        title: 'Data Science',
        blurb: 'Daten analysieren und Machine-Learning-Ergebnisse in produktive Systeme überführen.',
        tags: ['Python', 'SQL', 'Datenanalyse', 'Machine Learning']
      },
      {
        title: 'Agentic AI Development',
        blurb: 'Autonome KI-Agenten, die planen, Tools nutzen und reproduzierbare Ergebnisse liefern.',
        tags: ['Claude', 'Mistral', 'Tool Use', 'Multi-Agent', 'RAG', 'Evaluierung']
      }
    ],
    experienceTitle: 'Erfahrung',
    experience: [
      {
        period: '10+ Jahre',
        role: 'PHP-Entwickler & Software-Architekt',
        org: 'Kömpf Onlineshops (koempf24.de)',
        text: 'Entwicklung und Architektur der Kömpf Onlineshops im E-Commerce — von der Programmierung bis zur agentischen KI-Entwicklung.'
      },
      {
        period: 'Abgeschlossen',
        role: 'Duales Studium Onlinemedien',
        org: 'DHBW Mosbach',
        text: 'Studium der Onlinemedien mit Praxisphasen in der Software-Entwicklung.'
      }
    ],
    contactTitle: 'Kontakt',
    contactText: 'Am besten erreichst du mich über LinkedIn oder GitHub.',
    footer: '© {year} Pascal Negwer'
  },
  en: {
    nav: [
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'experience', label: 'Experience' },
      { id: 'contact', label: 'Contact' }
    ],
    hero: {
      tagline: 'PHP Developer & Software Architect',
      available: 'Open to new opportunities',
      line: '10+ years of software development in e-commerce at the Kömpf online shops (koempf24.de) — nowadays focused on agentic AI development.',
      ctaGithub: 'GitHub',
      ctaLinkedIn: 'LinkedIn',
      ctaContact: 'Contact'
    },
    about: [
      'Hi, I\'m Pascal. For over 10 years I\'ve been building software in e-commerce — currently at koempf24.de as a PHP developer and software architect.',
      'With AI, I now work primarily agentically: AI agents support me in development, architecture and automation.',
      'I completed my dual studies in Online Media at DHBW Mosbach. Alongside that, I enjoy building web apps with modern frontend stacks like Vue 3, Vite and Tailwind CSS.'
    ],
    skillsTitle: 'Skills',
    skillAreas: [
      {
        title: 'Software Architecture',
        blurb: 'Designing and running scalable e-commerce systems — from APIs to infrastructure.',
        tags: ['PHP', 'Go', 'Docker', 'REST APIs', 'Microservices', 'System Design']
      },
      {
        title: 'Project Management',
        blurb: 'Leading agile teams and reliably shipping projects.',
        tags: ['Scrum', 'Kanban', 'Agile', 'Team Leadership', 'Delivery Ownership']
      },
      {
        title: 'Data Science',
        blurb: 'Analyzing data and turning machine-learning results into production systems.',
        tags: ['Python', 'SQL', 'Data Analysis', 'Machine Learning']
      },
      {
        title: 'Agentic AI Development',
        blurb: 'Autonomous AI agents that plan, use tools and deliver reproducible results.',
        tags: ['Claude', 'Mistral', 'Tool Use', 'Multi-Agent', 'RAG', 'Evaluation']
      }
    ],
    experienceTitle: 'Experience',
    experience: [
      {
        period: '10+ years',
        role: 'PHP Developer & Software Architect',
        org: 'Kömpf Online Shops (koempf24.de)',
        text: 'Development and architecture of the Kömpf online shops in e-commerce — from programming to agentic AI development.'
      },
      {
        period: 'Completed',
        role: 'Dual Studies in Online Media',
        org: 'DHBW Mosbach',
        text: 'Studied Online Media with practical phases in software development.'
      }
    ],
    contactTitle: 'Contact',
    contactText: 'Best way to reach me is via LinkedIn or GitHub.',
    footer: '© {year} Pascal Negwer'
  }
}
