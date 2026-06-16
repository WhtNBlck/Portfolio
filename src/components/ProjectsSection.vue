<script setup lang="ts">
import { ref } from 'vue'
import { usePortfolioData } from '@/composables/usePortfolioData'

const { projects } = usePortfolioData()
const selectedTag = ref<string | null>(null)

const allTags = [...new Set(projects.value.flatMap(p => p.tags))]

const filteredProjects = ref(projects.value)

const filterByTag = (tag: string | null) => {
  selectedTag.value = tag
  if (!tag) {
    filteredProjects.value = projects.value
  } else {
    filteredProjects.value = projects.value.filter(p => p.tags.includes(tag))
  }
}
</script>

<template>
  <section id="projects" class="py-20 lg:py-32 relative">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <p class="text-primary font-mono text-sm mb-2">My Work</p>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-white">Featured Projects</h2>
        <div class="w-20 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
      </div>

      <!-- Tag Filter -->
      <div class="flex flex-wrap justify-center gap-2 mb-12">
        <button
          @click="filterByTag(null)"
          class="px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300"
          :class="!selectedTag
            ? 'bg-primary text-white'
            : 'bg-dark-card border border-dark-border text-text-light hover:border-primary hover:text-primary'"
        >
          All
        </button>
        <button
          v-for="tag in allTags"
          :key="tag"
          @click="filterByTag(tag)"
          class="px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300"
          :class="selectedTag === tag
            ? 'bg-primary text-white'
            : 'bg-dark-card border border-dark-border text-text-light hover:border-primary hover:text-primary'"
        >
          {{ tag }}
        </button>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="project in filteredProjects"
          :key="project.id"
          class="group bg-dark-card border border-dark-border rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/5"
        >
          <!-- Image -->
          <div class="relative overflow-hidden aspect-video">
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div class="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-2 bg-primary text-white text-sm font-medium rounded-full hover:bg-primary-dark transition-colors"
              >
                Live Demo
              </a>
              <a
                v-if="project.githubUrl"
                :href="project.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="px-4 py-2 border border-white text-white text-sm font-medium rounded-full hover:bg-white/10 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>

          <!-- Content -->
          <div class="p-5">
            <h3 class="font-semibold text-text-white text-lg mb-2 group-hover:text-primary transition-colors">
              {{ project.title }}
            </h3>
            <p class="text-text-light text-sm leading-relaxed mb-4 line-clamp-2">
              {{ project.description }}
            </p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tag in project.tags"
                :key="tag"
                class="px-2.5 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
