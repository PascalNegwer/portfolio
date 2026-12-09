<script setup>
import { ref } from 'vue'
import { profile, navItems } from '../data/profile'

const open = ref(false)
</script>

<template>
  <header class="fixed z-10 w-full bg-header shadow-md">
    <div class="grid grid-cols-3 pt-4 pb-2 container">
      <div class="self-center font-bold text-accent">{{ profile.name }}</div>
      <nav class="hidden md:flex justify-self-center space-x-6">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="'#' + item.id"
          class="hover:text-accent transition-colors"
        >{{ item.label }}</a>
      </nav>
      <div class="justify-self-end content-center md:hidden">
        <button @click="open = !open" class="p-2 pl-4" aria-label="Menü öffnen">
          <span v-if="open">✕</span>
          <span v-else>☰</span>
        </button>
      </div>
    </div>
    <nav v-if="open" class="container flex flex-col space-y-2 pb-4 md:hidden">
      <a
        v-for="item in navItems"
        :key="item.id"
        :href="'#' + item.id"
        @click="open = false"
        class="hover:text-accent transition-colors"
      >{{ item.label }}</a>
    </nav>
  </header>
</template>
