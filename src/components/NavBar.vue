<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { usePortfolioData } from '@/composables/usePortfolioData'

const { navLinks } = usePortfolioData()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))

const scrollTo = (href: string) => {
  isMobileMenuOpen.value = false
  const id = href.replace('#', '')
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="isScrolled ? 'bg-dark/95 backdrop-blur-md shadow-lg shadow-black/10' : 'bg-transparent'"
  >
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-20">
        <!-- Logo -->
        <a
          href="#home"
          @click.prevent="scrollTo('#home')"
          class="text-xl lg:text-2xl font-bold text-text-white hover:text-primary transition-colors"
        >
          <span class="text-primary">{{ '<' }}</span>Portfolio<span class="text-primary">{{ '/>' }}</span>
        </a>

        <!-- Desktop Nav -->
        <div class="hidden lg:flex items-center gap-8">
          <a
            v-for="link in navLinks"
            :key="link.label"
            :href="link.href"
            @click.prevent="scrollTo(link.href)"
            class="text-sm font-medium text-text-light hover:text-primary transition-colors relative group"
          >
            {{ link.label }}
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <button
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="lg:hidden text-text-light hover:text-primary transition-colors p-2"
          aria-label="Toggle menu"
        >
          <svg v-if="!isMobileMenuOpen" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div
      v-show="isMobileMenuOpen"
      class="lg:hidden bg-dark-alt/95 backdrop-blur-md border-t border-dark-border"
    >
      <div class="max-w-6xl mx-auto px-4 py-4 space-y-2">
        <a
          v-for="link in navLinks"
          :key="link.label"
          :href="link.href"
          @click.prevent="scrollTo(link.href)"
          class="block px-4 py-3 text-text-light hover:text-primary hover:bg-dark-card rounded-lg transition-all text-sm font-medium"
        >
          {{ link.label }}
        </a>
      </div>
    </div>
  </nav>
</template>