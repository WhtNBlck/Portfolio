<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePortfolioData } from '@/composables/usePortfolioData'

const { skills } = usePortfolioData()
const activeCategory = ref<string>('all')

const categories = [
  { key: 'all', label: 'All' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'tools', label: 'Tools' },
  { key: 'design', label: 'Design' }
]

const filteredSkills = computed(() => {
  if (activeCategory.value === 'all') return skills.value
  return skills.value.filter(s => s.category === activeCategory.value)
})
</script>

<template>
  <section id="skills" class="py-20 lg:py-32 bg-dark-alt/50 relative">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <p class="text-primary font-mono text-sm mb-2">Skills & Expertise</p>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-white">My Skills</h2>
        <div class="w-20 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
      </div>

      <!-- Category Filter -->
      <div class="flex flex-wrap justify-center gap-3 mb-12">
        <button
          v-for="cat in categories"
          :key="cat.key"
          @click="activeCategory = cat.key"
          class="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300"
          :class="activeCategory === cat.key
            ? 'bg-primary text-white shadow-lg shadow-primary/25'
            : 'bg-dark-card border border-dark-border text-text-light hover:border-primary hover:text-primary'"
        >
          {{ cat.label }}
        </button>
      </div>

      <!-- Skills Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="skill in filteredSkills"
          :key="skill.name"
          class="group bg-dark-card border border-dark-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
        >
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-semibold text-text-white group-hover:text-primary transition-colors">
              {{ skill.name }}
            </h3>
            <span class="text-sm font-mono text-primary">{{ skill.level }}%</span>
          </div>
          <!-- Progress Bar -->
          <div class="w-full h-2 bg-dark rounded-full overflow-hidden">
            <div
              class="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 ease-out"
              :style="{ width: skill.level + '%' }"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
