<script setup lang="ts">
import { usePortfolioData } from '@/composables/usePortfolioData'

const { socialLinks } = usePortfolioData()
</script>

<template>
  <section id="home" class="min-h-screen flex items-center relative overflow-hidden pt-16 lg:pt-20">
    <!-- Background gradient -->
    <div class="absolute inset-0 bg-gradient-to-br from-primary/5 via-dark to-dark-alt pointer-events-none"></div>
    <div class="absolute top-1/3 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
    <div class="absolute bottom-1/4 -right-32 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
      <div class="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <!-- Text Content -->
        <div class="flex-1 text-center lg:text-left">
          <p class="text-primary font-mono text-sm lg:text-base mb-4 tracking-wider animate-fade-in">
            Hi, my name is
          </p>
          <h1 class="text-4xl sm:text-5xl lg:text-7xl font-bold text-text-white leading-tight mb-4">
            John Developer
          </h1>
          <h2 class="text-2xl sm:text-3xl lg:text-5xl font-bold text-text-light leading-tight mb-6">
            I build <span class="text-primary">amazing</span> web experiences
          </h2>
          <p class="text-text-light text-base lg:text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
            Full-stack developer passionate about crafting clean, user-friendly applications 
            with modern web technologies. Turning complex problems into elegant solutions.
          </p>

          <!-- CTA Buttons -->
          <div class="flex flex-wrap gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              @click.prevent="document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })"
              class="px-8 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-full transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/50 hover:-translate-y-0.5"
            >
              View My Work
            </a>
            <a
              href="#contact"
              @click.prevent="document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })"
              class="px-8 py-3 border border-dark-border hover:border-primary text-text-light hover:text-primary font-semibold rounded-full transition-all duration-300 hover:-translate-y-0.5"
            >
              Get In Touch
            </a>
          </div>

          <!-- Social Links -->
          <div class="flex gap-4 mt-10 justify-center lg:justify-start">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 flex items-center justify-center rounded-full border border-dark-border text-text-light hover:text-primary hover:border-primary hover:-translate-y-1 transition-all duration-300"
              v-html="social.icon"
              :aria-label="social.name"
            ></a>
          </div>
        </div>

        <!-- Avatar / Image -->
        <div class="flex-shrink-0">
          <div class="relative">
            <div class="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-primary to-secondary p-1">
              <div class="w-full h-full rounded-full bg-dark flex items-center justify-center overflow-hidden">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" class="w-40 h-40 text-text-muted">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
            </div>
            <!-- Decorative dots -->
            <div class="absolute -top-4 -right-4 w-24 h-24 border-2 border-primary/30 rounded-full"></div>
            <div class="absolute -bottom-2 -left-2 w-16 h-16 border-2 border-secondary/30 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes fade-in {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fade-in 0.6s ease-out forwards;
}
</style>
