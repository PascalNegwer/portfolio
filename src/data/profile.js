export const profile = {
  name: 'Pascal Negwer',
  role: 'Webentwickler',
  location: 'Deutschland',
  about: [
    'Hi, ich bin Pascal und entwickle gerne Webanwendungen mit Vue.js.',
    'Aktuell studiere ich Medieninformatik und sammle dabei praktische Erfahrung in verschiedenen Projekten – von Rezept-Apps bis zu Fitness- und Gesundheitsanwendungen.',
    'Besonders interessieren mich moderne Frontend-Stacks mit Vue 3, Vite und Tailwind CSS.'
  ],
  links: {
    github: 'https://github.com/PascalNegwer',
    linkedin: 'https://www.linkedin.com/in/pascal-negwer'
  }
}

export const skillGroups = [
  {
    title: 'Frontend',
    skills: ['Vue 3', 'JavaScript', 'Tailwind CSS', 'Vite', 'Vue Router', 'Pinia', 'PWA']
  },
  {
    title: 'Backend & Tools',
    skills: ['REST APIs', 'Docker', 'Git', 'GitHub Actions']
  },
  {
    title: 'Sonstiges',
    skills: ['Responsive Design', 'Deutsch', 'Englisch']
  }
]

export const projects = [
  {
    name: 'Rezepte',
    description: 'Rezept-App mit Vue 3, Vite und Tailwind CSS als PWA. Speicherung der Rezepte über die Dropbox-API, inkl. Suche und Bearbeitungsmodus.',
    tech: ['Vue 3', 'Vite', 'Tailwind CSS', 'Pinia', 'PWA', 'Dropbox API'],
    link: 'https://github.com/PascalNegwer/recipe'
  },
  {
    name: 'HealthApp',
    description: 'Gesundheits-App aus dem Studium – Erfassung und Auswertung persönlicher Gesundheitsdaten.',
    tech: ['Vue', 'JavaScript'],
    link: 'https://github.com/PascalNegwer/healthapp'
  },
  {
    name: 'wrkFit',
    description: 'Fitness-App für Workouts und Trainingsplanung.',
    tech: ['Web', 'JavaScript'],
    link: 'https://github.com/PascalNegwer/wrkFit'
  },
  {
    name: 'Crossmedia',
    description: 'Studienprojekt im Rahmen des Moduls Crossmedia (DHBW Mosbach) – crossmediale Webanwendung.',
    tech: ['Web', 'Studium'],
    link: 'https://github.com/PascalNegwer/crossmedia'
  },
  {
    name: 'Index Cards',
    description: 'Lernkarten-App zum Lernen mit digitalen Karteikarten.',
    tech: ['Web'],
    link: 'https://github.com/PascalNegwer/index-cards'
  },
  {
    name: 'Calculation',
    description: 'Modul zur Berechnung von Werten – als eigenständiges Subtree-Repository veröffentlicht.',
    tech: ['JavaScript'],
    link: 'https://github.com/PascalNegwer/calculation'
  }
]

export const navItems = [
  { id: 'about', label: 'Über mich' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projekte' },
  { id: 'contact', label: 'Kontakt' }
]
