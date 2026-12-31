<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import {
  Activity,
  GitCompare,
  History,
  Info,
  Menu,
  Mic,
  Pill,
  X,
} from 'lucide-vue-next';

const route = useRoute();
const mobileMenuOpen = ref(false);

const navItems = [
  { name: 'Home', to: '/', icon: Activity },
  { name: 'Voice Assistant', to: '/assistant', icon: Mic },
  { name: 'Medicine Explorer', to: '/medicines', icon: Pill },
  { name: 'Interaction Checker', to: '/interactions', icon: GitCompare },
  { name: 'History', to: '/history', icon: History },
  { name: 'About & Safety', to: '/about', icon: Info },
];
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-slate-900">
    <!-- Top Header -->
    <header class="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <RouterLink to="/" class="flex items-center gap-2.5 group">
          <div
            class="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm transition-transform group-hover:scale-105"
          >
            <Activity class="h-5 w-5" />
          </div>
          <div>
            <span class="text-lg font-bold tracking-tight text-slate-900">
              MediVoice <span class="text-emerald-600">AI</span>
            </span>
            <span class="hidden sm:block text-[11px] font-medium text-slate-500 -mt-1">
              AI Pharmacy Assistant
            </span>
          </div>
        </RouterLink>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-1">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors"
            :class="
              route.path === item.to
                ? 'bg-emerald-50 text-emerald-700'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            "
          >
            <component :is="item.icon" class="h-4 w-4" />
            <span>{{ item.name }}</span>
          </RouterLink>
        </nav>

        <!-- Mobile Menu Toggle -->
        <button
          type="button"
          class="md:hidden rounded-xl p-2 text-slate-600 hover:bg-slate-100"
          @click="mobileMenuOpen = !mobileMenuOpen"
          aria-label="Toggle navigation menu"
        >
          <X v-if="mobileMenuOpen" class="h-6 w-6" />
          <Menu v-else class="h-6 w-6" />
        </button>
      </div>

      <!-- Mobile Navigation Drawer -->
      <div v-if="mobileMenuOpen" class="md:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-1">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          @click="mobileMenuOpen = false"
          class="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium"
          :class="
            route.path === item.to
              ? 'bg-emerald-50 text-emerald-700'
              : 'text-slate-700 hover:bg-slate-50'
          "
        >
          <component :is="item.icon" class="h-4 w-4" />
          <span>{{ item.name }}</span>
        </RouterLink>
      </div>
    </header>

    <!-- Main Page Content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="border-t border-slate-200 bg-slate-50/70 py-8 mt-12">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>
          <span class="font-semibold text-slate-700">MediVoice AI</span> — Trusted Pharmacy
          Information &amp; Guidance. For educational purposes only; always consult a licensed
          doctor or pharmacist.
        </p>
        <div class="flex items-center gap-4">
          <a href="https://www.dra.gov.pk/" target="_blank" rel="noopener noreferrer" class="hover:text-emerald-600">
            DRAP
          </a>
          <a href="https://dailymed.nlm.nih.gov/" target="_blank" rel="noopener noreferrer" class="hover:text-emerald-600">
            DailyMed
          </a>
          <a href="https://medlineplus.gov/" target="_blank" rel="noopener noreferrer" class="hover:text-emerald-600">
            MedlinePlus
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>
