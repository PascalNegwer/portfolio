import { reactive, watch } from 'vue'

export type Lang = 'de' | 'en'

export interface NavItem {
  id: string
  label: string
}

export interface HeroContent {
  badge: string
  tagline: string
  line: string
  ctaGithub: string
  ctaLinkedIn: string
  ctaContact: string
  terminal: {
    introCmd: string
    runCmd: string
    rows: { key: string; value: string }[]
    steps: { label: string; done: string }[]
  }
}

export interface SkillArea {
  title: string
  blurb: string
  tags: string[]
}

export interface ExperienceItem {
  period: string
  role: string
  org: string
  text: string
}

export interface Translation {
  nav: NavItem[]
  hero: HeroContent
  skillsTitle: string
  skillsSubtitle: string
  skillAreas: SkillArea[]
  experienceTitle: string
  experienceSubtitle: string
  experience: ExperienceItem[]
  contactTitle: string
  contactText: string
  footer: string
}

export const locale = reactive({
  lang: (localStorage.getItem('portfolio-lang') || 'de') as Lang
})

watch(
  () => locale.lang,
  (l) => {
    localStorage.setItem('portfolio-lang', l)
    document.documentElement.lang = l
  },
  { immediate: true }
)

export function toggleLang(): void {
  locale.lang = locale.lang === 'de' ? 'en' : 'de'
}

export const translations: Record<Lang, Translation> = {
  de: {
    nav: [
      { id: 'about', label: 'Über mich' },
      { id: 'skills', label: 'Kompetenzen' },
      { id: 'experience', label: 'Erfahrung' },
      { id: 'contact', label: 'Kontakt' }
    ],
    hero: {
      badge: '● Verfügbar für spannende Projekte',
      tagline: 'PHP-Entwickler & Software-Architekt',
      line: 'Über 10 Jahre Software-Entwicklung im E-Commerce bei den Kömpf Onlineshops (koempf24.de) — heute vor allem agentische KI-Entwicklung.',
      ctaGithub: 'GitHub →',
      ctaLinkedIn: 'LinkedIn',
      ctaContact: 'Kontakt',
      terminal: {
        introCmd: 'pascal --introduce',
        runCmd: 'agent run --task "build portfolio"',
        rows: [
          { key: 'role', value: 'Software Architect' },
          { key: 'stack', value: 'PHP · Go · Docker · K8s' },
          { key: 'focus', value: 'Agentic AI Development' },
          { key: 'current', value: 'Multi-Agent Workflows' },
          { key: 'experience', value: '10+ years E-Commerce' }
        ],
        steps: [
          { label: 'Planning', done: 'done' },
          { label: 'Designing', done: 'done' },
          { label: 'Shipping', done: 'live ✓' }
        ]
      }
    },
    skillsTitle: 'Kompetenzen',
    skillsSubtitle: 'Vier Bereiche, in denen ich arbeite — von Architektur bis KI.',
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
    experienceSubtitle: 'Von der Ausbildung zum Software-Architekten.',
    experience: [
      {
        period: 'seit Okt. 2018',
        role: 'PHP-Entwickler & Software-Architekt',
        org: 'Kömpf Onlineshop GmbH (koempf24.de)',
        text: 'Entwicklung und Architektur der Kömpf Onlineshops im E-Commerce — heute vor allem agentische KI-Entwicklung.'
      },
      {
        period: 'Okt. 2015 – Sep. 2018',
        role: 'Dualer Student Onlinemedien',
        org: 'Kömpf Onlineshop GmbH · DHBW Mosbach',
        text: 'Duales Studium der Onlinemedien mit Praxisphasen in der Software-Entwicklung.'
      },
      {
        period: 'Sep. 2015',
        role: 'Praktikum PHP-Entwickler',
        org: 'Kömpf Onlineshop GmbH',
        text: 'Einmonatiges Praktikum im E-Commerce-Umfeld.'
      },
      {
        period: 'Feb. 2015 – Aug. 2015',
        role: 'Koch (Entremetier)',
        org: 'RIVA – Das Hotel am Bodensee, Konstanz',
        text: 'Küchenstation im Hotelrestaurant am Bodensee.'
      },
      {
        period: 'Aug. 2012 – Jan. 2015',
        role: 'Ausbildung zum Koch',
        org: 'Hotel Kloster Hirsau',
        text: 'Zweieinhalbjährige Ausbildung in der Hotelküche.'
      },
      {
        period: '2012',
        role: 'Abitur',
        org: 'HHG Calw',
        text: ''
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
      badge: '● Available for exciting projects',
      tagline: 'PHP Developer & Software Architect',
      line: '10+ years of software development in e-commerce at the Kömpf online shops (koempf24.de) — nowadays focused on agentic AI development.',
      ctaGithub: 'GitHub →',
      ctaLinkedIn: 'LinkedIn',
      ctaContact: 'Contact',
      terminal: {
        introCmd: 'pascal --introduce',
        runCmd: 'agent run --task "build portfolio"',
        rows: [
          { key: 'role', value: 'Software Architect' },
          { key: 'stack', value: 'PHP · Go · Docker · K8s' },
          { key: 'focus', value: 'Agentic AI Development' },
          { key: 'current', value: 'Multi-Agent Workflows' },
          { key: 'experience', value: '10+ years E-Commerce' }
        ],
        steps: [
          { label: 'Planning', done: 'done' },
          { label: 'Designing', done: 'done' },
          { label: 'Shipping', done: 'live ✓' }
        ]
      }
    },
    skillsTitle: 'Skills',
    skillsSubtitle: 'Four areas I work in — from architecture to AI.',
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
    experienceSubtitle: 'From apprenticeship to software architect.',
    experience: [
      {
        period: 'since Oct 2018',
        role: 'PHP Developer & Software Architect',
        org: 'Kömpf Onlineshop GmbH (koempf24.de)',
        text: 'Development and architecture of the Kömpf online shops in e-commerce — nowadays focused on agentic AI development.'
      },
      {
        period: 'Oct 2015 – Sep 2018',
        role: 'Dual Student Online Media',
        org: 'Kömpf Onlineshop GmbH · DHBW Mosbach',
        text: 'Dual studies in Online Media with practical phases in software development.'
      },
      {
        period: 'Sep 2015',
        role: 'Internship PHP Developer',
        org: 'Kömpf Onlineshop GmbH',
        text: 'One-month internship in the e-commerce environment.'
      },
      {
        period: 'Feb 2015 – Aug 2015',
        role: 'Chef de Partie (Entremetier)',
        org: 'RIVA – Das Hotel am Bodensee, Konstanz',
        text: 'Kitchen station in the hotel restaurant on Lake Constance.'
      },
      {
        period: 'Aug 2012 – Jan 2015',
        role: 'Apprenticeship as Chef',
        org: 'Hotel Kloster Hirsau',
        text: 'Two-and-a-half-year apprenticeship in a hotel kitchen.'
      },
      {
        period: '2012',
        role: 'Abitur',
        org: 'HHG Calw',
        text: ''
      }
    ],
    contactTitle: 'Contact',
    contactText: 'Best way to reach me is via LinkedIn or GitHub.',
    footer: '© {year} Pascal Negwer'
  }
}
