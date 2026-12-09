<script setup>
import { profile } from '../data/profile'
</script>

<template>
  <footer id="contact" class="bg-footer mt-16">
    <div class="container py-10 text-center">
      <h2 class="text-2xl font-bold mb-4">Kontakt</h2>
      <div class="flex justify-center space-x-6">
        <a
          :href="profile.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-accent transition-colors"
        >GitHub</a>
        <a
          :href="profile.links.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-accent transition-colors"
        >LinkedIn</a>
      </div>
      <p class="text-muted text-sm mt-6">© {{ new Date().getFullYear() }} {{ profile.name }}</p>
    </div>
  </footer>
</template>
