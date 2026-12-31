<script setup lang="ts">
import { RouterLink } from 'vue-router';
import {
  ArrowRight,
  CheckCircle2,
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
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-14">
    <!-- Hero Section -->
    <section
      class="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-gradient-to-br from-white via-emerald-50/45 to-teal-50/50 p-8 sm:p-12 lg:p-14 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.08)]"
    >
      <div
        class="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl"
      />
      <div
        class="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl"
      />

      <div class="relative grid gap-10 lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-7">
          <div
            class="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/90 px-4 py-1.5 text-xs font-semibold text-emerald-700 shadow-2xs"
          >
            <Sparkles class="h-3.5 w-3.5 text-emerald-600" />
            <span>Trusted Multilingual Pharmacy Guidance</span>
          </div>

          <h1 class="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.12]">
            Your Intelligent AI
            <span class="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Pharmacy Voice
            </span>
            Assistant
          </h1>

          <p class="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Ask questions about medicines, side effects, storage instructions, and drug interactions
            using your voice in
            <strong class="font-semibold text-slate-900">English</strong>,
            <strong class="font-semibold text-slate-900">Urdu</strong>, or
            <strong class="font-semibold text-slate-900">Roman Urdu</strong>.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-4">
            <RouterLink
              to="/assistant"
              class="inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:from-emerald-700 hover:to-teal-700"
            >
              <Mic class="h-4 w-4" />
              <span>Start Voice Assistant</span>
              <ArrowRight class="h-4 w-4" />
            </RouterLink>

            <RouterLink
              to="/medicines"
              class="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/90 px-5 py-3.5 text-sm font-semibold text-slate-700 shadow-2xs transition hover:border-emerald-200 hover:bg-white"
            >
              <Pill class="h-4 w-4 text-emerald-600" />
              <span>Explore Medicines</span>
            </RouterLink>
          </div>
        </div>

        <!-- Right Visual Preview Card -->
        <div class="lg:col-span-5">
          <div class="premium-card rounded-3xl p-6 space-y-5 bg-white/95">
            <div class="flex items-center justify-between border-b border-slate-100 pb-4">
              <div class="flex items-center gap-3">
                <div
                  class="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm"
                >
                  <Mic class="h-5 w-5" />
                </div>
                <div>
                  <p class="text-sm font-bold text-slate-900">Live Voice Consultation</p>
                  <p class="text-xs text-emerald-700 font-medium">Multilingual · Real-Time</p>
                </div>
              </div>
              <span class="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                Verified
              </span>
            </div>

            <div class="space-y-3 text-xs">
              <div class="rounded-2xl bg-slate-900 px-4 py-3 text-white ml-6">
                "Kya Brufen aur Disprin ek saath le sakte hain?"
              </div>
              <div class="rounded-2xl border border-emerald-100 bg-emerald-50/70 px-4 py-3 text-slate-800 mr-4">
                Combining Ibuprofen (Brufen) and Aspirin (Disprin) carries a
                <span class="font-semibold text-rose-700">major interaction</span> risk for stomach
                irritation and bleeding. Please consult a pharmacist or doctor.
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-medium text-slate-500">
              <span class="inline-flex items-center gap-1">
                <CheckCircle2 class="h-3.5 w-3.5 text-emerald-600" /> DRAP
              </span>
              <span class="inline-flex items-center gap-1">
                <CheckCircle2 class="h-3.5 w-3.5 text-emerald-600" /> DailyMed
              </span>
              <span class="inline-flex items-center gap-1">
                <CheckCircle2 class="h-3.5 w-3.5 text-emerald-600" /> MedlinePlus
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Medical Disclaimer -->
    <section>
      <SafetyBanner />
    </section>

    <!-- Main Features -->
    <section>
      <div class="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <span class="text-xs font-bold uppercase tracking-widest text-emerald-600">
            Capabilities
          </span>
          <h2 class="mt-1 text-2xl font-bold text-slate-900">Built for Clarity &amp; Safety</h2>
        </div>
        <p class="text-sm text-slate-600">
          Verified pharmacy references with strict medical safety guardrails.
        </p>
      </div>

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="item in features"
          :key="item.title"
          class="premium-card premium-card-hover rounded-3xl p-6"
        >
          <div
            class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-100/80 text-emerald-700 ring-1 ring-emerald-200/60"
          >
            <component :is="item.icon" class="h-5 w-5" />
          </div>
          <h3 class="mt-5 text-base font-bold text-slate-900">{{ item.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ item.description }}</p>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="premium-card rounded-[2rem] p-8 sm:p-10 bg-gradient-to-b from-white to-slate-50/70">
      <div class="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <span class="text-xs font-bold uppercase tracking-widest text-emerald-600">
            Workflow
          </span>
          <h2 class="mt-1 text-2xl font-bold text-slate-900">How MediVoice AI Works</h2>
          <p class="mt-1 text-sm text-slate-600">
            Three simple steps from microphone capture to verified pharmacy guidance.
          </p>
        </div>
        <RouterLink
          to="/about"
          class="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 transition"
        >
          <ShieldAlert class="h-4 w-4" />
          <span>Read Safety &amp; Limitations</span>
        </RouterLink>
      </div>

      <div class="grid gap-6 md:grid-cols-3">
        <div
          v-for="item in steps"
          :key="item.step"
          class="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs"
        >
          <span
            class="inline-flex h-7 items-center rounded-full bg-emerald-50 px-3 text-xs font-bold tracking-wider text-emerald-700"
          >
            Step {{ item.step }}
          </span>
          <h3 class="mt-3 text-base font-bold text-slate-900">{{ item.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ item.text }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
