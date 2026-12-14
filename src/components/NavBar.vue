<script setup lang="ts">
import { ref } from 'vue'
import { profile } from '../data/profile'
import { locale, translations, toggleLang } from '../data/i18n'

const open = ref(false)
</script>

<template>
  <header class="fixed z-10 w-full bg-header shadow-md">
    <div class="grid grid-cols-3 pt-4 pb-2 container">
      <div class="self-center font-bold text-accent">{{ profile.name }}</div>
      <nav class="hidden md:flex justify-self-center space-x-6 items-center">
        <a
          v-for="item in translations[locale.lang].nav"
          :key="item.id"
          :href="'#' + item.id"
          class="hover:text-accent transition-colors"
        >{{ item.label }}</a>
      </nav>
      <div class="justify-self-end content-center flex items-center gap-3">
        <button
          @click="toggleLang"
          class="rounded-full border border-accent px-3 py-1 text-sm text-accent hover:bg-accent hover:text-bg-darker transition-colors"
          :aria-label="locale.lang === 'de' ? 'Switch to English' : 'Zu Deutsch wechseln'"
        >{{ locale.lang === 'de' ? 'EN' : 'DE' }}</button>
        <button @click="open = !open" class="p-2 pl-4 md:hidden" aria-label="Menü öffnen">
          <span v-if="open">✕</span>
          <span v-else>☰</span>
        </button>
      </div>
    </div>
    <nav v-if="open" class="container flex flex-col space-y-2 pb-4 md:hidden">
      <a
        v-for="item in translations[locale.lang].nav"
        :key="item.id"
        :href="'#' + item.id"
        @click="open = false"
        class="hover:text-accent transition-colors"
      >{{ item.label }}</a>
    </nav>
  </header>
</template>
