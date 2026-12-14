import { describe, it, expect } from 'vitest'
import { profile, skillGroups, projects } from '../data/profile'

describe('profile', () => {
  it('hat Name, Rolle und Ort', () => {
    expect(profile.name).toBeTruthy()
    expect(profile.role).toBeTruthy()
    expect(profile.location).toBeTruthy()
  })

  it('hat mindestens einen About-Absatz', () => {
    expect(Array.isArray(profile.about)).toBe(true)
    expect(profile.about.length).toBeGreaterThan(0)
  })

  it('hat nur HTTPS-Links', () => {
    for (const url of Object.values(profile.links)) {
      expect(url).toMatch(/^https:\/\//)
    }
  })
})

describe('skillGroups', () => {
  it('ist nicht leer und jede Gruppe hat Skills', () => {
    expect(skillGroups.length).toBeGreaterThan(0)
    for (const group of skillGroups) {
      expect(group.title).toBeTruthy()
      expect(group.skills.length).toBeGreaterThan(0)
    }
  })
})

describe('projects', () => {
  it('ist nicht leer und jedes Projekt hat Name, Beschreibung und HTTPS-Link', () => {
    expect(projects.length).toBeGreaterThan(0)
    for (const project of projects) {
      expect(project.name).toBeTruthy()
      expect(project.description).toBeTruthy()
      expect(project.link).toMatch(/^https:\/\//)
      expect(project.tech.length).toBeGreaterThan(0)
    }
  })
})
