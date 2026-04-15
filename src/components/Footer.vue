<template>
  <footer class="w-full pt-28 pb-12 bg-slate-50 dark:bg-slate-950">
    <div class="max-w-7xl mx-auto px-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        <div>
          <div class="text-lg font-bold text-[#1A337E] dark:text-white font-headline mb-6">{{ common.appInfo.name }}</div>
          <p class="font-body text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{{ common.footer.subtitle }}</p>
        </div>
        <div>
          <h4 class="font-headline font-bold text-primary mb-6">{{ common.footer.quickLinks }}</h4>
          <div class="flex flex-col gap-3">
            <router-link to="/" class="font-body text-sm text-slate-500 dark:text-slate-400 hover:text-[#1A337E] transition-colors">{{ common.header.home }}</router-link>
            <router-link to="/faq" class="font-body text-sm text-slate-500 dark:text-slate-400 hover:text-[#1A337E] transition-colors">{{ common.header.faq }}</router-link>
            <router-link to="/download" class="font-body text-sm text-slate-500 dark:text-slate-400 hover:text-[#1A337E] transition-colors">{{ common.header.download }}</router-link>
          </div>
        </div>
        <div>
          <h4 class="font-headline font-bold text-primary mb-6">{{ common.footer.contactUs }}</h4>
          <div class="font-body text-sm text-slate-500 dark:text-slate-400 space-y-3">
            <p><span class="font-semibold">{{ common.footer.address }}</span>中国香港</p>
            <p><span class="font-semibold">{{ common.footer.phone }}</span>12345634</p>
            <p><span class="font-semibold">{{ common.footer.email }}</span>support@teyoufinance.com</p>
          </div>
        </div>
      </div>
      <div class="border-t border-slate-200 dark:border-slate-800 pt-8">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <div class="font-body text-sm text-slate-500 dark:text-slate-400">{{ common.footer.allRightsReserved }}</div>
          <div class="flex gap-8 font-body text-sm uppercase tracking-widest">
            <a href="#" class="text-slate-500 dark:text-slate-400 hover:text-[#1A337E] transition-colors">{{ common.footer.privacyPolicy }}</a>
            <a href="#" class="text-slate-500 dark:text-slate-400 hover:text-[#1A337E] transition-colors">{{ common.footer.termsOfService }}</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
import common from '../lang/common'

export default {
  name: 'Footer',
  setup() {
    return {
      common
    }
  }
}
</script>
