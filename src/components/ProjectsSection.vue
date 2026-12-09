<script setup>
import { projects } from '../data/profile'
</script>

<template>
  <section id="projects" class="container py-16">
    <h2 class="text-3xl font-bold text-center mb-10 border-b border-accent pb-2 inline-block left-1/2 relative -translate-x-1/2">Projekte</h2>
    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
      <a
        v-for="project in projects"
        :key="project.name"
        :href="project.link"
        target="_blank"
        rel="noopener noreferrer"
        class="rounded-md border-l-4 border-accent bg-darker p-4 shadow-md block hover:shadow-lg hover:border-primary transition"
      >
        <h3 class="text-xl font-semibold mb-2">{{ project.name }}</h3>
        <p class="text-muted mb-3">{{ project.description }}</p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="tech in project.tech"
            :key="tech"
            class="rounded-full px-2 py-0.5 text-xs"
            style="background-color: rgba(90, 154, 204, 0.25); color: var(--accent);"
          >{{ tech }}</span>
        </div>
      </a>
    </div>
  </section>
</template>
