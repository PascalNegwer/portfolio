import { describe, it, expect } from 'vitest'

import { profile } from '../data/profile'

import { translations } from '../data/i18n'

describe('profile', () => {
  it('hat Name und Ort', () => {
    expect(profile.name).toBeTruthy()
    expect(profile.location).toBeTruthy()
  })

  it('hat nur HTTPS-Links', () => {
    for (const url of Object.values(profile.links)) {
      expect(url).toMatch(/^https:\/\//)
    }
  })
})

describe('translations', () => {
  it('hat beide Sprachen (de/en) mit allen Sektionen', () => {
    for (const lang of ['de', 'en'] as const) {
      const t = translations[lang]
      expect(t.nav.length).toBeGreaterThan(0)
      expect(t.hero.tagline).toBeTruthy()
      expect(t.skillAreas.length).toBeGreaterThan(0)
      expect(t.experience.length).toBeGreaterThan(0)
      expect(t.contactTitle).toBeTruthy()
      expect(t.footer).toContain('{year}')
    }
  })

  it('jede Kompetenzfläche hat Titel, Text und Tags', () => {
    for (const lang of ['de', 'en'] as const) {
      for (const area of translations[lang].skillAreas) {
        expect(area.title).toBeTruthy()
        expect(area.blurb).toBeTruthy()
        expect(area.tags.length).toBeGreaterThan(0)
      }
    }
  })

  it('jede Erfahrung hat Zeitraum, Rolle und Organisation', () => {
    for (const lang of ['de', 'en'] as const) {
      for (const item of translations[lang].experience) {
        expect(item.period).toBeTruthy()
        expect(item.role).toBeTruthy()
        expect(item.org).toBeTruthy()
      }
    }
  })
})
