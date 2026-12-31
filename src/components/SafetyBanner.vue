<script setup lang="ts">
import { AlertTriangle, ShieldCheck } from 'lucide-vue-next';

defineProps<{
  variant?: 'educational' | 'emergency';
  compact?: boolean;
}>();
</script>

<template>
  <div
    v-if="variant === 'emergency'"
    class="rounded-2xl border border-rose-200/90 bg-gradient-to-r from-rose-50 to-orange-50/50 p-4 text-rose-900 shadow-xs"
  >
    <div class="flex items-start gap-3">
      <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
        <AlertTriangle class="h-4 w-4" />
      </div>
      <div class="text-sm leading-relaxed">
        <p class="font-bold text-rose-950">Emergency &amp; Overdose Notice</p>
        <p class="mt-0.5 text-xs sm:text-sm text-rose-800">
          For suspected poisoning, overdose, severe allergic reaction, chest pain, or trouble
          breathing, seek immediate emergency medical assistance right away.
        </p>
      </div>
    </div>
  </div>

  <div
    v-else
    :class="[
      'rounded-2xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50/90 via-teal-50/50 to-white text-emerald-950 shadow-xs',
      compact ? 'px-4 py-3' : 'p-4 sm:p-5',
    ]"
  >
    <div class="flex items-start gap-3">
      <div
        class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-100/90 text-emerald-700"
      >
        <ShieldCheck class="h-4 w-4" />
      </div>
      <p class="text-xs sm:text-sm leading-relaxed text-slate-700">
        <span class="font-bold text-emerald-900">Medical Safety Notice:</span>
        MediVoice AI provides educational pharmacy information from verified references (DRAP,
        DailyMed, MedlinePlus). It does not diagnose, prescribe, or replace a qualified doctor or
        pharmacist.
      </p>
    </div>
  </div>
</template>
