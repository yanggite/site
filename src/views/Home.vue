<template>
  <div>
    <Header />
    <main class="pt-20">
      <section class="relative min-h-[800px] flex flex-col items-center justify-center overflow-hidden px-8">
        <div class="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-6 z-10">
            <span class="inline-block bg-secondary-container text-on-secondary-container px-4 py-2 text-sm font-bold tracking-widest uppercase mb-8">{{ home.hero.badge }}</span>
            <h1 class="font-headline text-4xl md:text-6xl lg:text-7xl font-extrabold text-primary leading-[1.1] tracking-tighter mb-6">{{ home.hero.headline }}<br/>{{ home.hero.subtitle }}</h1>
            <p class="font-body text-lg md:text-xl text-on-surface-variant max-w-xl leading-relaxed mb-8">{{ home.hero.description }}</p>
            <div class="flex flex-col sm:flex-row gap-4">
              <router-link class="group flex items-center gap-3 bg-on-surface text-surface-container-lowest px-8 py-4 rounded-lg hover:opacity-90 transition-all" to="/download">
                <span class="material-symbols-outlined text-2xl">play_apps</span>
                <div class="text-left">
                  <p class="text-[10px] uppercase font-bold tracking-widest opacity-70 leading-none">{{ home.hero.getItOn }}</p>
                  <p class="text-lg font-bold leading-tight">{{ home.hero.googlePlay }}</p>
                </div>
              </router-link>
            </div>
          </div>
          <div class="lg:col-span-6 relative mt-12 lg:mt-0">
            <div class="relative z-10 flex justify-center lg:justify-end">
              <div class="relative w-full max-w-[320px] aspect-[9/19] rounded-[1rem] overflow-hidden shadow-2xl ring-8 ring-on-surface/5">
                <img alt="App Interface" class="w-full h-full object-cover" src="../assets/images/app-mobile.webp" />
              </div>
              <div class="absolute -bottom-12 -right-12 w-64 h-64 bg-secondary-container/20 rounded-full blur-3xl -z-10"></div>
              <div class="absolute -top-12 -left-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-surface-container-low py-32">
        <div class="max-w-7xl mx-auto px-8">
          <div class="text-center mb-20">
            <h2 class="font-headline text-3xl md:text-5xl font-extrabold text-primary mb-4 tracking-tighter">{{ home.features.title }}</h2>
            <p class="font-body text-lg text-on-surface-variant max-w-2xl mx-auto">{{ home.features.subtitle }}</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div class="space-y-4 group" v-for="(item, index) in home.features.items" :key="index">
              <div class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                <span class="material-symbols-outlined text-primary text-4xl group-hover:text-secondary-container transition-colors">{{ item.icon }}</span>
              </div>
              <h3 class="font-headline text-2xl font-bold text-primary">{{ item.title }}</h3>
              <p class="text-on-surface-variant leading-relaxed">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="py-40 bg-surface-container-lowest">
        <div class="max-w-4xl mx-auto px-8 text-center">
          <h2 class="font-headline text-3xl md:text-4xl font-extrabold text-primary mb-6 tracking-tighter">{{ home.contact.title }}</h2>
          <p class="font-body text-lg text-on-surface-variant mb-8">{{ home.contact.subtitle }}</p>
          <a 
            :href="`mailto:${home.contact.email}`" 
            class="inline-flex items-center gap-3 bg-primary text-surface-container-lowest px-8 py-4 rounded-lg hover:bg-on-surface transition-all"
          >
            <span class="material-symbols-outlined text-2xl">email</span>
            <span class="font-body font-semibold text-lg">{{ home.contact.email }}</span>
          </a>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<script>
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import home from '../lang/home'

export default {
  name: 'Home',
  components: {
    Header,
    Footer
  },
  setup() {
    return {
      home
    }
  }
}
</script>
