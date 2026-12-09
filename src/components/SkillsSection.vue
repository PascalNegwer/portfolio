<script setup>
import { skillGroups } from '../data/profile'
</script>

<template>
  <section id="skills" class="container py-16">
    <h2 class="text-3xl font-bold text-center mb-10 border-b border-accent pb-2 inline-block left-1/2 relative -translate-x-1/2">Skills</h2>
    <div class="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
      <div
        v-for="group in skillGroups"
        :key="group.title"
        class="rounded-md border-l-4 border-accent bg-darker p-4 shadow-md"
      >
        <h3 class="text-xl font-semibold mb-3 text-accent">{{ group.title }}</h3>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="skill in group.skills"
            :key="skill"
            class="rounded-full px-3 py-1 text-sm"
            style="background-color: rgba(124, 185, 232, 0.15); color: var(--text-light);"
          >{{ skill }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
