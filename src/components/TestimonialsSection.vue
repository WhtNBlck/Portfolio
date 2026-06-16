<script setup lang="ts">
import { ref } from 'vue'
import { usePortfolioData } from '@/composables/usePortfolioData'

const { testimonials } = usePortfolioData()
const activeIndex = ref(0)

const next = () => {
  activeIndex.value = (activeIndex.value + 1) % testimonials.value.length
}

const prev = () => {
  activeIndex.value = (activeIndex.value - 1 + testimonials.value.length) % testimonials.value.length
}
</script>

<template>
  <section class="py-20 lg:py-32 relative">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <p class="text-primary font-mono text-sm mb-2">Testimonials</p>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-white">What People Say</h2>
        <div class="w-20 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
      </div>

      <!-- Carousel -->
      <div class="max-w-3xl mx-auto">
        <div class="relative overflow-hidden">
          <div
            v-for="(item, index) in testimonials"
            :key="item.id"
            class="transition-all duration-500"
            :class="index === activeIndex ? 'block' : 'hidden'"
          >
            <div class="bg-dark-card border border-dark-border rounded-2xl p-8 md:p-10 text-center">
              <!-- Quote icon -->
              <svg class="w-10 h-10 text-primary/30 mx-auto mb-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C9.591 11.69 11 13.163 11 15c0 2.071-1.679 3.75-3.75 3.75-1.204 0-2.318-.562-2.667-1.429zM15.583 17.321C14.553 16.227 14 15 14 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C20.591 11.69 22 13.163 22 15c0 2.071-1.679 3.75-3.75 3.75-1.204 0-2.318-.562-2.667-1.429z"/>
              </svg>

              <p class="text-text-light text-lg leading-relaxed mb-8 italic">
                "{{ item.content }}"
              </p>

              <!-- Author -->
              <div class="flex items-center justify-center gap-4">
                <img
                  :src="item.avatar"
                  :alt="item.name"
                  class="w-12 h-12 rounded-full object-cover"
                  loading="lazy"
                />
                <div class="text-left">
                  <p class="font-semibold text-text-white">{{ item.name }}</p>
                  <p class="text-text-muted text-sm">{{ item.role }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Navigation -->
        <div class="flex items-center justify-center gap-4 mt-8">
          <button
            @click="prev"
            class="w-10 h-10 flex items-center justify-center rounded-full border border-dark-border text-text-light hover:text-primary hover:border-primary transition-all"
            aria-label="Previous testimonial"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>

          <div class="flex gap-2">
            <button
              v-for="(item, index) in testimonials"
              :key="item.id"
              @click="activeIndex = index"
              class="w-2.5 h-2.5 rounded-full transition-all duration-300"
              :class="index === activeIndex ? 'bg-primary w-6' : 'bg-dark-border hover:bg-text-muted'"
              :aria-label="'Go to testimonial ' + (index + 1)"
            ></button>
          </div>

          <button
            @click="next"
            class="w-10 h-10 flex items-center justify-center rounded-full border border-dark-border text-text-light hover:text-primary hover:border-primary transition-all"
            aria-label="Next testimonial"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
