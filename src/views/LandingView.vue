<script setup lang="ts">
import { RouterLink } from 'vue-router';
import {
  ArrowRight,
  GitCompare,
  Globe,
  Mic,
  Pill,
  ShieldAlert,
  Sparkles,
} from 'lucide-vue-next';
import SafetyBanner from '@/components/SafetyBanner.vue';

const features = [
  {
    icon: Mic,
    title: 'Real-Time Voice Consultation',
    description:
      'Speak naturally and receive clear, instant voice responses with a live written transcript.',
  },
  {
    icon: Globe,
    title: 'English, Urdu & Roman Urdu',
    description:
      'Seamless support for English, Pakistani Urdu, Roman Urdu, and mixed bilingual pharmacy conversations.',
  },
  {
    icon: Pill,
    title: 'Verified Medicine Explorer',
    description:
      'Browse brand and generic names, active ingredients, uses, side effects, warnings, and storage guidance.',
  },
  {
    icon: GitCompare,
    title: 'Drug Interaction Checker',
    description:
      'Check two or more medicines against curated interaction records with severity badges and pharmacist referrals.',
  },
];

const steps = [
  {
    step: '01',
    title: 'Allow Microphone Access',
    text: 'Click Start Voice Assistant and allow microphone access in your browser to begin a private audio session.',
  },
  {
    step: '02',
    title: 'Ask in Your Language',
    text: 'Ask about any medicine, side effect, storage instruction, or interaction in English, Urdu, or Roman Urdu.',
  },
  {
    step: '03',
    title: 'Verified Pharmacy Guidance',
    text: 'MediVoice retrieves information strictly from verified pharmacy reference records and highlights safety precautions.',
  },
];
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <!-- Hero Section -->
    <section
      class="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-emerald-50/40 to-slate-50 p-8 sm:p-12 lg:p-16 shadow-sm"
    >
      <div class="max-w-3xl">
        <div
          class="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700"
        >
          <Sparkles class="h-3.5 w-3.5" />
          <span>Trusted Multilingual Pharmacy Guidance</span>
        </div>

        <h1 class="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Your Multilingual AI
          <span class="text-emerald-600">Pharmacy Voice</span> Assistant
        </h1>

        <p class="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          MediVoice AI is an educational pharmacy information assistant. Ask questions about
          medicines, side effects, storage, and drug interactions using your voice in
          <strong class="font-semibold text-slate-800">English</strong>,
          <strong class="font-semibold text-slate-800">Urdu</strong>, or
          <strong class="font-semibold text-slate-800">Roman Urdu</strong>.
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-4">
          <RouterLink
            to="/assistant"
            class="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700"
          >
            <Mic class="h-4 w-4" />
            <span>Start Voice Assistant</span>
            <ArrowRight class="h-4 w-4" />
          </RouterLink>

          <RouterLink
            to="/medicines"
            class="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Pill class="h-4 w-4 text-emerald-600" />
            <span>Explore Medicines</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Medical Disclaimer -->
    <section class="mt-8">
      <SafetyBanner />
    </section>

    <!-- Main Features -->
    <section class="mt-14">
      <div class="mb-8">
        <h2 class="text-2xl font-bold text-slate-900">Core Capabilities</h2>
        <p class="mt-1 text-sm text-slate-600">
          Built with medical safety guardrails and verified pharmacy reference sources.
        </p>
      </div>

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in features"
          :key="item.title"
          class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-emerald-200 hover:shadow-md"
        >
          <div
            class="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"
          >
            <component :is="item.icon" class="h-5 w-5" />
          </div>
          <h3 class="mt-4 text-base font-bold text-slate-900">{{ item.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ item.description }}</p>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="mt-14 rounded-3xl border border-slate-200 bg-slate-50/70 p-8 sm:p-10">
      <div class="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 class="text-2xl font-bold text-slate-900">How MediVoice AI Works</h2>
          <p class="mt-1 text-sm text-slate-600">
            Three simple steps from microphone capture to verified pharmacy guidance.
          </p>
        </div>
        <RouterLink
          to="/about"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
        >
          <ShieldAlert class="h-4 w-4" />
          <span>Read Safety &amp; Limitations</span>
        </RouterLink>
      </div>

      <div class="grid gap-6 md:grid-cols-3">
        <div
          v-for="item in steps"
          :key="item.step"
          class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
        >
          <span class="text-xs font-bold uppercase tracking-widest text-emerald-600">
            Step {{ item.step }}
          </span>
          <h3 class="mt-2 text-base font-bold text-slate-900">{{ item.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ item.text }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
