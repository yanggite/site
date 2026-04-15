<template>
  <nav class="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl">
    <div class="flex justify-between items-center max-w-7xl mx-auto px-8 h-20">
      <div class="text-2xl font-black text-[#1A337E] dark:text-white tracking-tighter font-headline">{{ common.appInfo.name }}</div>
      <div class="hidden md:flex items-center gap-8">
        <router-link 
          v-for="item in navItems" 
          :key="item.path" 
          :to="item.path" 
          :class="isActive(item.path) 
            ? 'text-[#1A337E] dark:text-white border-b-2 border-[#FDD241] pb-1 font-headline font-bold tracking-tight' 
            : 'text-slate-500 dark:text-slate-400 hover:text-[#1A337E] transition-colors font-headline font-bold tracking-tight border-b-2 border-transparent pb-1'"
          class="font-headline font-bold tracking-tight"
        >
          {{ item.label }}
        </router-link>
      </div>
      <div class="flex items-center gap-4">
        <button class="md:hidden" @click="open = !open">
          <span class="material-symbols-outlined text-2xl">menu</span>
        </button>
      </div>
    </div>
    <div v-if="open" class="md:hidden bg-white dark:bg-slate-900 border-t dark:border-slate-800">
      <div class="flex flex-col py-4 px-8 gap-4">
        <router-link 
          v-for="item in navItems" 
          :key="item.path" 
          :to="item.path" 
          :class="isActive(item.path) 
            ? 'text-[#1A337E] dark:text-white font-headline font-bold' 
            : 'text-slate-600 dark:text-slate-300 font-headline font-bold'"
          class="font-headline font-bold"
        >
          {{ item.label }}
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import common from '../lang/common'

export default {
  name: 'Header',
  setup() {
    const route = useRoute()
    const open = ref(false)

    const navItems = computed(() => [
      { path: '/', label: common.header.home },
      { path: '/faq', label: common.header.faq },
      { path: '/download', label: common.header.download }
    ])

    const isActive = (path) => {
      return route.path === path
    }

    return {
      open,
      navItems,
      isActive,
      common
    }
  }
}
</script>
