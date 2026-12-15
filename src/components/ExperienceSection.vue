<script setup lang="ts">
import { locale, translations } from '../data/i18n'
</script>

<template>
  <section
    id="experience"
    class="container py-16"
  >
    <h2 class="text-3xl font-bold text-center mb-10 border-b border-accent pb-2 inline-block left-1/2 relative -translate-x-1/2">
      {{ translations[locale.lang].experienceTitle }}
    </h2>
    <div class="max-w-3xl mx-auto space-y-6">
      <div
        v-for="item in translations[locale.lang].experience"
        :key="item.role"
        class="rounded-md border-l-4 border-accent bg-darker p-5 shadow-md"
      >
        <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
          <h3 class="text-xl font-semibold text-accent">
            {{ item.role }}
          </h3>
          <span class="text-sm text-muted">{{ item.period }}</span>
        </div>
        <p class="font-medium mb-2">
          {{ item.org }}
        </p>
        <p class="text-muted">
          {{ item.text }}
        </p>
      </div>
    </div>
  </section>
</template>
