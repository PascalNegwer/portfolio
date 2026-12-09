export const profile = {
  name: 'Pascal Negwer',
  role: 'PHP-Entwickler & Software-Architekt',
  location: 'Deutschland',
  about: [
    'Hi, ich bin Pascal und entwickle seit über 10 Jahren Software im E-Commerce – aktuell bei koempf24.de als PHP-Entwickler und Software-Architekt.',
    'Durch KI arbeite ich heute hauptsächlich agentisch: KI-Agenten unterstützen mich bei Entwicklung, Architektur und Automatisierung.',
    'Mein duales Studium der Onlinemedien an der DHBW Mosbach habe ich abgeschlossen. Daneben baue ich gerne Webanwendungen mit modernen Frontend-Stacks wie Vue 3, Vite und Tailwind CSS.'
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
    skills: ['PHP', 'Software-Architektur', 'REST APIs', 'E-Commerce', 'Docker', 'Git', 'GitHub Actions']
  },
  {
    title: 'Sonstiges',
    skills: ['Agentische KI-Entwicklung', 'Responsive Design', 'Deutsch', 'Englisch']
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
