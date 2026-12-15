import { describe, it, expect } from 'vitest'

import { createApp } from 'vue'

import App from '../App.vue'

import { profile } from '../data/profile'

import { translations } from '../data/i18n'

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

  it('rendert alle Kompetenzbereiche', () => {
    const el = mountApp()
    for (const area of translations.de.skillAreas) {
      expect(el.textContent).toContain(area.title)
    }
  })

  it('rendert die Erfahrungs-Sektion', () => {
    const el = mountApp()
    for (const item of translations.de.experience) {
      expect(el.textContent).toContain(item.role)
    }
  })
})
