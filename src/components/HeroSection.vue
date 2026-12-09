<script setup>
import { profile } from '../data/profile'
</script>

<template>
  <section id="about" class="container pt-28 pb-16 text-center">
    <div class="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-darker border-2 border-accent text-4xl font-bold text-accent">
      {{ profile.name.split(' ').map(p => p[0]).join('') }}
    </div>
    <h1 class="text-4xl font-bold mb-2">{{ profile.name }}</h1>
    <p class="text-xl text-accent mb-6">{{ profile.role }} · {{ profile.location }}</p>
    <div class="mx-auto max-w-2xl space-y-3 text-muted">
      <p v-for="(paragraph, i) in profile.about" :key="i">{{ paragraph }}</p>
    </div>
  </section>
</template>
