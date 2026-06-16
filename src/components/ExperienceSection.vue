<script setup lang="ts">
import { usePortfolioData } from '@/composables/usePortfolioData'

const { experiences } = usePortfolioData()
</script>

<template>
  <section id="experience" class="py-20 lg:py-32 bg-dark-alt/50 relative">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <p class="text-primary font-mono text-sm mb-2">Career Path</p>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-white">Work Experience</h2>
        <div class="w-20 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
      </div>

      <!-- Timeline -->
      <div class="relative max-w-3xl mx-auto">
        <!-- Timeline line -->
        <div class="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-dark-border -translate-x-1/2"></div>

        <div class="space-y-12">
          <div
            v-for="(exp, index) in experiences"
            :key="exp.id"
            class="relative"
            :class="index % 2 === 0 ? 'md:text-right md:pr-12 md:ml-auto md:w-1/2' : 'md:pl-12 md:mr-auto md:w-1/2 md:ml-0'"
          >
            <!-- Timeline dot -->
            <div
              class="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-dark -translate-x-1/2 mt-1.5 z-10"
              :class="index % 2 === 0 ? 'md:-translate-x-1/2' : 'md:-translate-x-1/2'"
            ></div>

            <!-- Content -->
            <div class="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 ml-6 md:ml-0">
              <span class="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full mb-3">
                {{ exp.period }}
              </span>
              <h3 class="text-lg font-bold text-text-white mb-1">{{ exp.role }}</h3>
              <p class="text-primary text-sm font-medium mb-3">{{ exp.company }}</p>
              <p class="text-text-light text-sm leading-relaxed mb-4">{{ exp.description }}</p>
              <div class="flex flex-wrap gap-2" :class="index % 2 === 0 ? 'md:justify-end' : ''">
                <span
                  v-for="tech in exp.technologies"
                  :key="tech"
                  class="px-2.5 py-1 bg-dark text-text-light text-xs rounded-full border border-dark-border"
                >
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
