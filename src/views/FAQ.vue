<template>
  <div>
    <Header />
    <main class="pt-20">
      <section class="py-20 px-8 bg-gradient-to-b from-primary to-primary-container">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="font-headline text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tighter">{{ faq.hero.headline }}</h1>
          <p class="font-body text-lg text-white/90 max-w-2xl mx-auto">{{ faq.hero.subtitle }}</p>
        </div>
      </section>

      <section class="py-20 px-8">
        <div class="max-w-4xl mx-auto">
          <div class="space-y-4">
            <div 
              v-for="(item, idx) in faq.items" 
              :key="idx"
              class="faq-item bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden"
              :class="{ active: openIndex === idx }"
            >
              <button 
                class="faq-question w-full px-8 py-6 text-left flex justify-between items-center focus:outline-none" 
                @click="toggle(idx)"
              >
                <span class="font-headline text-xl font-bold text-primary">{{ item.q }}</span>
                <span class="material-symbols-outlined text-primary">expand_more</span>
              </button>
              <div v-show="openIndex === idx" class="faq-answer px-8 pb-6 text-on-surface-variant">
                <p class="leading-relaxed">{{ item.a }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<script>
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import { ref } from 'vue'
import faq from '../lang/faq'

export default {
  name: 'FAQ',
  components: {
    Header,
    Footer
  },
  setup() {
    const openIndex = ref(-1)

    const toggle = (index) => {
      openIndex.value = openIndex.value === index ? -1 : index
    }

    return {
      faq,
      openIndex,
      toggle
    }
  }
}
</script>
