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
    class="rounded-2xl border border-rose-200 bg-rose-50/90 p-4 text-rose-900 shadow-xs"
  >
    <div class="flex items-start gap-3">
      <AlertTriangle class="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
      <div class="text-sm leading-relaxed">
        <p class="font-semibold">Emergency &amp; Overdose Notice</p>
        <p class="mt-0.5 text-rose-800">
          For suspected poisoning, overdose, severe allergic reaction, chest pain, or trouble
          breathing, seek immediate emergency medical assistance right away.
        </p>
      </div>
    </div>
  </div>

  <div
    v-else
    :class="[
      'rounded-2xl border border-emerald-200 bg-emerald-50/80 text-emerald-950 shadow-xs',
      compact ? 'px-4 py-2.5' : 'p-4',
    ]"
  >
    <div class="flex items-start gap-3">
      <ShieldCheck class="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
      <p class="text-xs sm:text-sm leading-relaxed text-emerald-900">
        <span class="font-semibold">Educational Information Only:</span>
        MediVoice AI provides general pharmacy information from verified references (DRAP, DailyMed,
        MedlinePlus). It does not diagnose, prescribe, or replace a qualified doctor or pharmacist.
      </p>
    </div>
  </div>
</template>
