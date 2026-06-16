<script setup lang="ts">
const scrollToContact = () => {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section id="about" class="py-20 lg:py-32 relative">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <p class="text-primary font-mono text-sm mb-2">About Me</p>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-white">Get to Know Me</h2>
        <div class="w-20 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <!-- Image -->
        <div class="relative">
          <div class="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 border border-dark-border">
            <div class="w-full h-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" class="w-48 h-48 text-text-muted/50">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
          </div>
          <!-- Decorative -->
          <div class="absolute -top-4 -left-4 w-28 h-28 border-2 border-primary/20 rounded-2xl -z-10"></div>
          <div class="absolute -bottom-4 -right-4 w-28 h-28 border-2 border-secondary/20 rounded-2xl -z-10"></div>
          <!-- Stats badge -->
          <div class="absolute -bottom-6 -left-6 bg-dark-card border border-dark-border rounded-xl p-4 shadow-xl">
            <p class="text-3xl font-bold text-primary">3+</p>
            <p class="text-text-muted text-sm">Years Experience</p>
          </div>
        </div>

        <!-- Content -->
        <div>
          <h3 class="text-2xl font-bold text-text-white mb-4">
            A passionate developer who loves to code
          </h3>
          <p class="text-text-light leading-relaxed mb-6">
            I'm a full-stack developer based in the Philippines with a passion for building 
            digital products that make a real difference. I specialize in creating modern, 
            responsive web applications using cutting-edge technologies.
          </p>
          <p class="text-text-light leading-relaxed mb-8">
            When I'm not coding, you'll find me exploring new technologies, contributing to 
            open-source projects, or writing technical articles to share what I've learned 
            with the developer community.
          </p>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-6 mb-8">
            <div class="text-center p-4 bg-dark-card rounded-xl border border-dark-border">
              <p class="text-2xl font-bold text-primary">50+</p>
              <p class="text-text-muted text-sm">Projects</p>
            </div>
            <div class="text-center p-4 bg-dark-card rounded-xl border border-dark-border">
              <p class="text-2xl font-bold text-primary">30+</p>
              <p class="text-text-muted text-sm">Happy Clients</p>
            </div>
            <div class="text-center p-4 bg-dark-card rounded-xl border border-dark-border">
              <p class="text-2xl font-bold text-primary">5K+</p>
              <p class="text-text-muted text-sm">Commits</p>
            </div>
          </div>

          <button
            @click="scrollToContact"
            class="px-8 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-full transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/50"
          >
            Let's Talk
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
