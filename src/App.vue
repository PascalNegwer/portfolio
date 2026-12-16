<script setup lang="ts">
import { nextTick, onMounted, watch } from 'vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import FooterSection from './components/FooterSection.vue'
import { locale } from './data/i18n'

let observer: IntersectionObserver | undefined

function observeReveals(): void {
  if (typeof IntersectionObserver === 'undefined') return
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
  }
  document
    .querySelectorAll('.reveal:not(.visible)')
    .forEach((el) => observer!.observe(el))
}

onMounted(observeReveals)

watch(
  () => locale.lang,
  async () => {
    await nextTick()
    observeReveals()
  }
)
</script>

<template>
  <div class="bg-glow"></div>
  <NavBar />
  <main class="relative z-10">
    <HeroSection />
    <SkillsSection />
    <ExperienceSection />
  </main>
  <FooterSection />
</template>
