export interface Profile {
  name: string
  location: string
  links: Record<string, string>
}

export const profile: Profile = {
  name: 'Pascal Negwer',
  location: 'Bietigheim-Bissingen, Deutschland',
  links: {
    github: 'https://github.com/PascalNegwer',
    linkedin: 'https://www.linkedin.com/in/pascal-negwer'
  }
}
