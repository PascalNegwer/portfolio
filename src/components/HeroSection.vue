<script setup>
import { profile } from '../data/profile'
import { locale, translations } from '../data/i18n'
</script>

<template>
  <section id="about" class="container pt-28 pb-16 text-center">
    <div class="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-darker border-2 border-accent text-4xl font-bold text-accent">
      {{ profile.name.split(' ').map(p => p[0]).join('') }}
    </div>
    <h1 class="text-4xl font-bold mb-2">{{ profile.name }}</h1>
    <p class="text-xl text-accent mb-4">{{ translations[locale.lang].hero.tagline }} · {{ profile.location }}</p>
    <div class="mb-6">
      <span class="inline-flex items-center gap-2 rounded-full border border-accent px-4 py-1 text-sm text-accent">
        <span class="h-2 w-2 rounded-full bg-green-400"></span>
        {{ translations[locale.lang].hero.available }}
      </span>
    </div>
    <div class="mx-auto max-w-2xl space-y-3 text-muted">
      <p>{{ translations[locale.lang].hero.line }}</p>
      <p v-for="(paragraph, i) in translations[locale.lang].about.slice(1)" :key="i">{{ paragraph }}</p>
    </div>
    <div class="mt-8 flex justify-center gap-4">
      <a
        :href="profile.links.github"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-md bg-accent px-5 py-2 font-semibold text-bg-darker hover:opacity-90 transition-opacity"
      >{{ translations[locale.lang].hero.ctaGithub }}</a>
      <a
        :href="profile.links.linkedin"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-md border border-accent px-5 py-2 font-semibold text-accent hover:bg-accent hover:text-bg-darker transition-colors"
      >{{ translations[locale.lang].hero.ctaLinkedIn }}</a>
      <a
        href="#contact"
        class="rounded-md border border-accent px-5 py-2 font-semibold text-accent hover:bg-accent hover:text-bg-darker transition-colors"
      >{{ translations[locale.lang].hero.ctaContact }}</a>
    </div>
  </section>
</template>
