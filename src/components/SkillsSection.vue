<script setup lang="ts">
import { locale, translations } from '../data/i18n'
</script>

<template>
  <section
    id="skills"
    class="container py-20"
  >
    <h2 class="reveal mb-2 text-4xl font-bold">
      {{ translations[locale.lang].skillsTitle }}
    </h2>
    <p class="reveal mb-12 text-muted">
      {{ translations[locale.lang].skillsSubtitle }}
    </p>
    <div class="grid gap-5 md:grid-cols-3">
      <div
        v-for="(area, i) in translations[locale.lang].skillAreas"
        :key="area.title"
        class="card reveal p-6"
        :class="{ 'card-highlight md:col-span-3': i === 3 }"
      >
        <h3 class="mb-2 text-lg font-semibold text-accent">
          {{ area.title }}
        </h3>
        <p class="mb-4 text-sm leading-relaxed text-muted">
          {{ area.blurb }}
        </p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="tag in area.tags"
            :key="tag"
            class="tag"
          >{{ tag }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
