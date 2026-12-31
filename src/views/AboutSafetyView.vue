<script setup lang="ts">
import { ExternalLink, Lock, ShieldAlert, BookOpen } from 'lucide-vue-next';
import SafetyBanner from '@/components/SafetyBanner.vue';

const sources = [
  {
    name: 'Drug Regulatory Authority of Pakistan (DRAP)',
    url: 'https://www.dra.gov.pk/',
    desc: 'Official regulatory authority for medicine registration and pharmacovigilance in Pakistan.',
  },
  {
    name: 'DailyMed (U.S. National Library of Medicine)',
    url: 'https://dailymed.nlm.nih.gov/',
    desc: 'Official FDA-approved drug labeling, active ingredients, warnings, and interaction data.',
  },
  {
    name: 'MedlinePlus (National Institutes of Health)',
    url: 'https://medlineplus.gov/',
    desc: 'Trusted consumer health and medication guide maintained by the NIH.',
  },
];
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
    <div>
      <h1 class="text-2xl font-bold text-slate-900">About &amp; Medical Safety</h1>
      <p class="mt-1 text-sm text-slate-600">
        Transparency, AI limitations, privacy practices, and verified pharmacy reference sources.
      </p>
    </div>

    <SafetyBanner />
    <SafetyBanner variant="emergency" />

    <div class="grid gap-6 md:grid-cols-2">
      <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
        <div class="flex items-center gap-2.5 text-emerald-700">
          <ShieldAlert class="h-5 w-5" />
          <h2 class="text-base font-bold text-slate-900">AI Limitations</h2>
        </div>
        <ul class="space-y-2 text-sm text-slate-600">
          <li>• MediVoice AI is an educational pharmacy information assistant, not a clinical decision system.</li>
          <li>• It cannot diagnose illnesses, prescribe medicines, or calculate dosages.</li>
          <li>• It never advises stopping prescribed medications or guarantees combination safety.</li>
          <li>• Always consult a qualified doctor or pharmacist for personal medical advice.</li>
        </ul>
      </div>

      <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-3">
        <div class="flex items-center gap-2.5 text-emerald-700">
          <Lock class="h-5 w-5" />
          <h2 class="text-base font-bold text-slate-900">Data Privacy &amp; Security</h2>
        </div>
        <ul class="space-y-2 text-sm text-slate-600">
          <li>• Live voice sessions are ephemeral and not retained by the AI provider.</li>
          <li>• Each voice session uses a temporary, session-scoped authentication token.</li>
          <li>• Microphone audio is captured only after your explicit permission and released when you end the session.</li>
          <li>• Transcripts are saved to History only when you choose to enable saving.</li>
        </ul>
      </div>
    </div>

    <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
      <div class="flex items-center gap-2.5 text-emerald-700">
        <BookOpen class="h-5 w-5" />
        <h2 class="text-base font-bold text-slate-900">Verified Reference Sources</h2>
      </div>
      <div class="grid gap-4 sm:grid-cols-3">
        <a
          v-for="src in sources"
          :key="src.name"
          :href="src.url"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-emerald-300 hover:bg-white"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="text-sm font-bold text-slate-900">{{ src.name }}</span>
            <ExternalLink class="h-4 w-4 shrink-0 text-emerald-600" />
          </div>
          <p class="mt-2 text-xs leading-relaxed text-slate-600">{{ src.desc }}</p>
        </a>
      </div>
    </div>
  </div>
</template>
