<<<<<<< HEAD
<script setup>
import { locale, translations } from '../data/i18n'
=======
<script setup lang="ts">
import { skillGroups } from '../data/profile'
>>>>>>> 74d8b22 (Umstieg auf TypeScript)
</script>

<template>
  <section id="skills" class="container py-16">
    <h2 class="text-3xl font-bold text-center mb-10 border-b border-accent pb-2 inline-block left-1/2 relative -translate-x-1/2">
      {{ translations[locale.lang].skillsTitle }}
    </h2>
    <div class="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
      <div
        v-for="area in translations[locale.lang].skillAreas"
        :key="area.title"
        class="rounded-md border-l-4 border-accent bg-darker p-5 shadow-md"
      >
        <h3 class="text-xl font-semibold mb-2 text-accent">{{ area.title }}</h3>
        <p class="text-muted mb-4">{{ area.blurb }}</p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="tag in area.tags"
            :key="tag"
            class="rounded-full px-3 py-1 text-sm"
            style="background-color: rgba(124, 185, 232, 0.15); color: var(--text-light);"
          >{{ tag }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
