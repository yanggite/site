<template>
  <div>
    <Header />
    <main class="pt-20">
      <section class="py-20 px-8 bg-gradient-to-b from-primary to-primary-container">
        <div class="max-w-4xl mx-auto text-center">
          <h1 class="font-headline text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tighter">{{ download.hero.headline }}</h1>
          <p class="font-body text-lg text-white/90 max-w-2xl mx-auto">{{ download.hero.subtitle }}</p>
        </div>
      </section>

      <section class="py-20 px-8">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-16">
            <h2 class="font-headline text-3xl md:text-4xl font-extrabold text-primary mb-6 tracking-tighter">{{ download.androidSection.title }}</h2>
            <p class="font-body text-lg text-on-surface-variant max-w-2xl mx-auto">{{ download.androidSection.subtitle }}</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a href="#" class="group bg-on-surface text-surface-container-lowest rounded-xl p-8 text-center hover:shadow-lg transition-all">
              <div class="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span class="material-symbols-outlined text-4xl">play_apps</span>
              </div>
              <div class="font-headline font-bold text-2xl mb-2">{{ download.androidSection.googlePlay.title }}</div>
              <div class="text-base opacity-70 mb-6">{{ download.androidSection.googlePlay.description }}</div>
              <div class="inline-flex items-center gap-2 text-sm font-bold opacity-80 group-hover:gap-4 transition-all">{{ download.androidSection.googlePlay.action }} <span class="material-symbols-outlined">arrow_forward</span></div>
            </a>
            <a href="#" class="group bg-surface-container-lowest border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center hover:border-primary transition-all">
              <div class="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span class="material-symbols-outlined text-4xl">download</span>
              </div>
              <div class="font-headline font-bold text-2xl mb-2">{{ download.androidSection.directDownload.title }}</div>
              <div class="text-base opacity-70 mb-6">{{ download.androidSection.directDownload.description }}</div>
              <div class="inline-flex items-center gap-2 text-sm font-bold opacity-80 group-hover:gap-4 transition-all">{{ download.androidSection.directDownload.action }} <span class="material-symbols-outlined">arrow_forward</span></div>
            </a>
          </div>
        </div>
      </section>

      <section class="py-20 px-8 bg-surface-container-low">
        <div class="max-w-5xl mx-auto">
          <div class="text-center mb-16">
            <h2 class="font-headline text-3xl md:text-4xl font-extrabold text-primary mb-4 tracking-tighter">{{ download.iosGuide.title }}</h2>
            <p class="font-body text-lg text-on-surface-variant max-w-2xl mx-auto">{{ download.iosGuide.subtitle }}</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-sm border border-slate-200 dark:border-slate-800 text-center" v-for="(step, index) in download.iosGuide.steps" :key="index">
              <div class="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span class="material-symbols-outlined text-3xl text-blue-600 dark:text-blue-400">{{ step.icon }}</span>
              </div>
              <h3 class="font-headline text-xl font-bold text-primary mb-4">{{ step.title }}</h3>
              <p class="font-body text-sm text-on-surface-variant">{{ step.description }}</p>
            </div>
          </div>

          <div class="mt-12 text-center">
            <div class="inline-block bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 max-w-2xl mx-auto">
              <p class="font-body text-sm text-on-surface-variant"><span class="font-semibold text-blue-600 dark:text-blue-400">提示：</span>{{ download.iosGuide.tip }}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="py-20 px-8">
        <div class="max-w-4xl mx-auto">
          <div class="bg-gradient-to-r from-primary to-primary-container rounded-3xl p-8 md:p-12 text-center">
            <h2 class="font-headline text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tighter">{{ download.cta.headline }}</h2>
            <p class="font-body text-xl text-white/90 mb-12 max-w-2xl mx-auto">{{ download.cta.subtitle }}</p>
            <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="#" class="bg-white text-primary px-10 py-4 rounded-lg font-headline font-extrabold text-lg hover:shadow-lg transition-all uppercase tracking-widest">{{ download.cta.googlePlay }}</a>
              <a href="#" class="bg-[#FDD241] text-primary px-10 py-4 rounded-lg font-headline font-extrabold text-lg hover:shadow-lg transition-all uppercase tracking-widest">{{ download.cta.directDownload }}</a>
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
import download from '../lang/download'

export default {
  name: 'Download',
  components: {
    Header,
    Footer
  },
  setup() {
    return {
      download
    }
  }
}
</script>
