<script setup lang="ts">
import { profile } from '../data/profile'
import { locale, translations } from '../data/i18n'
</script>

<template>
  <footer
    id="contact"
    class="border-t border-[var(--card-border)] py-12"
  >
    <div class="container text-center">
      <h2 class="reveal mb-2 text-2xl font-bold">
        {{ translations[locale.lang].contactTitle }}
      </h2>
      <p class="reveal mb-6 text-muted">
        {{ translations[locale.lang].contactText }}
      </p>
      <div class="reveal mb-6 flex justify-center gap-8">
        <a
          :href="profile.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="text-muted transition-colors hover:text-accent"
        >GitHub</a>
        <a
          :href="profile.links.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="text-muted transition-colors hover:text-accent"
        >LinkedIn</a>
      </div>
      <p class="text-sm text-muted">
        {{ translations[locale.lang].footer.replace('{year}', String(new Date().getFullYear())) }}
      </p>
    </div>
  </footer>
</template>
