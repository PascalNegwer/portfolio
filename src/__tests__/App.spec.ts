import { describe, it, expect } from 'vitest'
import { createApp } from 'vue'
import App from '../App.vue'
import { profile, projects, skillGroups } from '../data/profile'

function mountApp() {
  const el = document.createElement('div')
  document.body.appendChild(el)
  createApp(App).mount(el)
  return el
}

describe('App', () => {
  it('rendert den Namen aus dem Profil', () => {
    const el = mountApp()
    expect(el.textContent).toContain(profile.name)
  })

  it('rendert alle Skill-Gruppen', () => {
    const el = mountApp()
    for (const group of skillGroups) {
      expect(el.textContent).toContain(group.title)
    }
  })

  it('rendert alle Projekte', () => {
    const el = mountApp()
    for (const project of projects) {
      expect(el.textContent).toContain(project.name)
    }
  })
})
