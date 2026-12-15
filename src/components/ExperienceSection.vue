<script setup lang="ts">
import { locale, translations } from '../data/i18n'
</script>

<template>
  <section
    id="experience"
    class="container py-20"
  >
    <h2 class="reveal mb-2 text-4xl font-bold">
      {{ translations[locale.lang].experienceTitle }}
    </h2>
    <p class="reveal mb-12 text-muted">
      {{ translations[locale.lang].experienceSubtitle }}
    </p>
    <div class="relative mx-auto max-w-2xl">
      <div
        class="absolute top-0 bottom-0 left-[7px] w-0.5"
        style="background: linear-gradient(var(--accent), transparent);"
      ></div>
      <div
        v-for="(item, i) in translations[locale.lang].experience"
        :key="item.role"
        class="reveal relative pb-8 pl-10 last:pb-0"
      >
        <div
          class="absolute left-0 top-1 h-4 w-4 rounded-full border-[3px] border-accent bg-[var(--bg)]"
          :class="{ '!bg-accent': i === 0 }"
          :style="i === 0 ? 'box-shadow: 0 0 12px var(--accent-glow);' : ''"
        ></div>
        <div class="card p-5">
          <span class="float-right text-xs text-muted">{{ item.period }}</span>
          <h3 class="text-lg font-semibold">{{ item.role }}</h3>
          <p class="mb-1 text-sm text-accent">{{ item.org }}</p>
          <p v-if="item.text" class="mt-1 text-sm leading-relaxed text-muted">
            {{ item.text }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
