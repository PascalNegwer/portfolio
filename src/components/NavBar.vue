<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '../data/profile'
import { locale, translations, toggleLang } from '../data/i18n'

const open = ref(false)
</script>

<template>
  <header class="glass fixed z-50 w-full">
    <div class="container flex items-center justify-between py-4">
      <div class="gradient-text text-lg font-bold">
        {{ profile.name }}
      </div>
      <nav class="hidden md:flex items-center gap-8">
        <a
          v-for="item in translations[locale.lang].nav"
          :key="item.id"
          :href="'#' + item.id"
          class="nav-link text-sm"
        >{{ item.label }}</a>
      </nav>
      <div class="flex items-center gap-3">
        <button
          class="rounded-full border border-accent px-3 py-1 text-sm text-accent hover:bg-accent hover:text-white transition-colors"
          :aria-label="locale.lang === 'de' ? 'Switch to English' : 'Zu Deutsch wechseln'"
          @click="toggleLang"
        >
          {{ locale.lang === 'de' ? 'EN' : 'DE' }}
        </button>
        <button
          class="p-2 md:hidden"
          aria-label="Menü öffnen"
          @click="open = !open"
        >
          <span v-if="open">✕</span>
          <span v-else>☰</span>
        </button>
      </div>
    </div>
    <nav
      v-if="open"
      class="container flex flex-col gap-3 pb-4 md:hidden"
    >
      <a
        v-for="item in translations[locale.lang].nav"
        :key="item.id"
        :href="'#' + item.id"
        class="nav-link text-sm"
        @click="open = false"
      >{{ item.label }}</a>
    </nav>
  </header>
</template>
