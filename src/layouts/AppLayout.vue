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
  ShieldCheck,
  X,
} from 'lucide-vue-next';

const route = useRoute();
const mobileMenuOpen = ref(false);

const navItems = [
  { name: 'Home', to: '/', icon: Activity },
  { name: 'Voice Assistant', to: '/assistant', icon: Mic },
  { name: 'Medicines', to: '/medicines', icon: Pill },
  { name: 'Interactions', to: '/interactions', icon: GitCompare },
  { name: 'History', to: '/history', icon: History },
  { name: 'Safety', to: '/about', icon: Info },
];
</script>

<template>
  <div class="min-h-screen flex flex-col text-slate-900">
    <!-- Top Header -->
    <header
      class="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl shadow-[0_1px_12px_rgba(15,23,42,0.03)]"
    >
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <RouterLink to="/" class="flex items-center gap-3 group">
          <div
            class="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-md shadow-emerald-600/20 transition-transform duration-200 group-hover:scale-105"
          >
            <Activity class="h-5 w-5" />
          </div>
          <div>
            <span class="text-lg font-extrabold tracking-tight text-slate-900">
              MediVoice
              <span class="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                AI
              </span>
            </span>
            <span class="hidden sm:block text-[11px] font-medium text-slate-500 -mt-1">
              Clinical Pharmacy Voice Assistant
            </span>
          </div>
        </RouterLink>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-1 rounded-2xl bg-slate-100/80 p-1 border border-slate-200/60">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all duration-150"
            :class="
              route.path === item.to
                ? 'bg-white text-emerald-700 shadow-xs ring-1 ring-slate-200/70'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            "
          >
            <component :is="item.icon" class="h-3.5 w-3.5" />
            <span>{{ item.name }}</span>
          </RouterLink>
        </nav>

        <div class="hidden lg:flex items-center gap-2">
          <RouterLink
            to="/assistant"
            class="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-emerald-600/20 transition hover:from-emerald-700 hover:to-teal-700"
          >
            <Mic class="h-3.5 w-3.5" />
            <span>Start Consultation</span>
          </RouterLink>
        </div>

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
      <div
        v-if="mobileMenuOpen"
        class="md:hidden border-t border-slate-100 bg-white/95 backdrop-blur-lg px-4 py-3 space-y-1"
      >
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          @click="mobileMenuOpen = false"
          class="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold"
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
    <footer class="border-t border-slate-200/80 bg-white/80 backdrop-blur-sm py-8 mt-16">
      <div
        class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500"
      >
        <div class="flex items-center gap-2">
          <ShieldCheck class="h-4 w-4 text-emerald-600 shrink-0" />
          <p>
            <span class="font-semibold text-slate-800">MediVoice AI</span> — Verified Pharmacy
            Information &amp; Guidance. Educational use only; consult a licensed doctor or
            pharmacist.
          </p>
        </div>
        <div class="flex items-center gap-5 font-medium">
          <a
            href="https://www.dra.gov.pk/"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-emerald-600 transition-colors"
          >
            DRAP
          </a>
          <a
            href="https://dailymed.nlm.nih.gov/"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-emerald-600 transition-colors"
          >
            DailyMed
          </a>
          <a
            href="https://medlineplus.gov/"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-emerald-600 transition-colors"
          >
            MedlinePlus
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>
