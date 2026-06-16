<script setup lang="ts">
import { usePortfolioData } from '@/composables/usePortfolioData'

const { socialLinks } = usePortfolioData()

function scrollToTop() {
  document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <footer class="bg-dark border-t border-dark-border py-12">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row items-center justify-between gap-6">
        <!-- Logo -->
        <button
          @click="scrollToTop"
          class="text-xl font-bold text-text-white hover:text-primary transition-colors"
        >
          <span class="text-primary">{{ '<' }}</span>Portfolio<span class="text-primary">{{ '/>' }}</span>
        </button>

        <!-- Social Links -->
        <div class="flex gap-4">
          <a
            v-for="social in socialLinks"
            :key="social.name"
            :href="social.url"
            target="_blank"
            rel="noopener noreferrer"
            class="w-9 h-9 flex items-center justify-center rounded-full border border-dark-border text-text-light hover:text-primary hover:border-primary transition-all"
            v-html="social.icon"
            :aria-label="social.name"
          ></a>
        </div>
      </div>

      <div class="mt-8 pt-8 border-t border-dark-border text-center">
        <p class="text-text-muted text-sm">
          &copy; {{ new Date().getFullYear() }} John Developer. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</template>
