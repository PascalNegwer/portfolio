<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '../data/profile'
import { locale, translations } from '../data/i18n'

const tilted = ref(true)
</script>

<template>
  <section
    id="about"
    class="container flex min-h-screen items-center pt-24 pb-16"
  >
    <div class="grid w-full items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
      <div class="reveal visible">
        <div class="mb-6 inline-block rounded-full border border-accent bg-[rgba(139,92,246,0.1)] px-4 py-1.5 text-sm text-accent">
          {{ translations[locale.lang].hero.badge }}
        </div>
        <h1 class="mb-2 text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
          {{ profile.name.split(' ')[0] }}<br>
          <span class="gradient-text">{{ profile.name.split(' ')[1] }}</span>
        </h1>
        <p class="mb-4 text-xl text-accent sm:text-2xl">
          {{ translations[locale.lang].hero.tagline }}
        </p>
        <p class="mb-8 max-w-lg text-lg leading-relaxed text-muted">
          {{ translations[locale.lang].hero.line }}
          <span class="mt-1 block text-base">{{ profile.location }}</span>
        </p>
        <div class="flex flex-wrap gap-4">
          <a
            :href="profile.links.github"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary"
          >{{ translations[locale.lang].hero.ctaGithub }}</a>
          <a
            :href="profile.links.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-outline"
          >{{ translations[locale.lang].hero.ctaLinkedIn }}</a>
          <a
            href="#contact"
            class="btn-outline"
          >{{ translations[locale.lang].hero.ctaContact }}</a>
        </div>
      </div>

      <div class="reveal visible hidden lg:block">
        <div
          class="overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--bg-soft)] shadow-2xl transition-transform duration-500"
          :style="tilted ? 'transform: perspective(1000px) rotateY(-5deg);' : 'transform: perspective(1000px) rotateY(0deg);'"
          @mouseenter="tilted = false"
          @mouseleave="tilted = true"
        >
          <div class="flex gap-1.5 border-b border-[var(--card-border)] bg-[rgba(255,255,255,0.03)] px-4 py-3">
            <div class="h-3 w-3 rounded-full bg-[#ff5f57]"></div>
            <div class="h-3 w-3 rounded-full bg-[#febc2e]"></div>
            <div class="h-3 w-3 rounded-full bg-[#28c840]"></div>
          </div>
          <div class="p-5 font-mono text-[0.82rem] leading-7">
            <div>
              <span class="text-accent">➜</span>
              <span class="text-[var(--text)]"> {{ translations[locale.lang].hero.terminal.introCmd }}</span>
            </div>
            <div class="pb-2"></div>
            <div
              v-for="row in translations[locale.lang].hero.terminal.rows"
              :key="row.key"
            >
              <span class="text-accent">▸ {{ row.key }}:</span>
              <span class="text-[var(--text)]"> {{ row.value }}</span>
            </div>
            <div class="pb-2"></div>
            <div>
              <span class="text-accent">➜</span>
              <span class="text-[var(--text)]"> {{ translations[locale.lang].hero.terminal.runCmd }}</span>
            </div>
            <div
              v-for="step in translations[locale.lang].hero.terminal.steps"
              :key="step.label"
              class="text-[#555]"
            >
              ▷ {{ step.label }}... <span class="text-accent">{{ step.done }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
