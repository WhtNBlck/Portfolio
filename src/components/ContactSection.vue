<script setup lang="ts">
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)
const isSubmitted = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500))
  isSubmitting.value = false
  isSubmitted.value = true
  form.value = { name: '', email: '', subject: '', message: '' }
  setTimeout(() => {
    isSubmitted.value = false
  }, 3000)
}
</script>

<template>
  <section id="contact" class="py-20 lg:py-32 bg-dark-alt/50 relative">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <p class="text-primary font-mono text-sm mb-2">Contact</p>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-white">Get In Touch</h2>
        <div class="w-20 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
        <p class="text-text-light mt-4 max-w-xl mx-auto">
          Have a project in mind? Let's work together to bring your ideas to life.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
        <!-- Contact Info -->
        <div class="lg:col-span-2 space-y-6">
          <div class="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-primary">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </div>
              <div>
                <p class="text-text-muted text-sm">Email</p>
                <p class="text-text-white font-medium">hello@example.com</p>
              </div>
            </div>
          </div>

          <div class="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-primary">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <p class="text-text-muted text-sm">Location</p>
                <p class="text-text-white font-medium">Metro Manila, Philippines</p>
              </div>
            </div>
          </div>

          <div class="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-primary">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <p class="text-text-muted text-sm">Phone</p>
                <p class="text-text-white font-medium">+63 (912) 345-6789</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="lg:col-span-3 bg-dark-card border border-dark-border rounded-xl p-6 md:p-8">
          <form @submit.prevent="handleSubmit" class="space-y-5">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label for="name" class="block text-sm font-medium text-text-light mb-2">Your Name</label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  required
                  class="w-full px-4 py-3 bg-dark border border-dark-border rounded-lg text-text-white placeholder-text-muted focus:outline-none focus:border-primary transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label for="email" class="block text-sm font-medium text-text-light mb-2">Your Email</label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  required
                  class="w-full px-4 py-3 bg-dark border border-dark-border rounded-lg text-text-white placeholder-text-muted focus:outline-none focus:border-primary transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div>
              <label for="subject" class="block text-sm font-medium text-text-light mb-2">Subject</label>
              <input
                id="subject"
                v-model="form.subject"
                type="text"
                required
                class="w-full px-4 py-3 bg-dark border border-dark-border rounded-lg text-text-white placeholder-text-muted focus:outline-none focus:border-primary transition-colors"
                placeholder="Project Collaboration"
              />
            </div>
            <div>
              <label for="message" class="block text-sm font-medium text-text-light mb-2">Message</label>
              <textarea
                id="message"
                v-model="form.message"
                required
                rows="5"
                class="w-full px-4 py-3 bg-dark border border-dark-border rounded-lg text-text-white placeholder-text-muted focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>
            <button
              type="submit"
              disabled="isSubmitting"
              class="w-full px-8 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-full transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <svg v-if="isSubmitting" class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
              </svg>
              <span v-if="isSubmitting">Sending...</span>
              <span v-else-if="isSubmitted">Message Sent!</span>
              <span v-else>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
