<script setup lang="ts">
import { ref } from 'vue';
import {
  AlertTriangle,
  ExternalLink,
  GitCompare,
  Plus,
  ShieldAlert,
  Trash2,
} from 'lucide-vue-next';
import SafetyBanner from '@/components/SafetyBanner.vue';
import { usePharmacyStore } from '@/stores/pharmacyStore';

const store = usePharmacyStore();
const medicineInputs = ref<string[]>(['Ibuprofen', 'Aspirin']);
const newMedicine = ref('');

const quickPicks = ['Panadol', 'Brufen', 'Disprin', 'Warfarin', 'Risek', 'Clopidogrel', 'Flagyl'];

function addMedicine(name?: string) {
  const value = (name ?? newMedicine.value).trim();
  if (!value) return;
  if (!medicineInputs.value.some((m) => m.toLowerCase() === value.toLowerCase())) {
    medicineInputs.value.push(value);
  }
  if (!name) {
    newMedicine.value = '';
  }
}

function removeMedicine(index: number) {
  medicineInputs.value.splice(index, 1);
}

async function handleCheck() {
  const cleaned = medicineInputs.value.map((m) => m.trim()).filter(Boolean);
  if (cleaned.length < 2) return;
  await store.checkInteractions(cleaned);
}

function severityBadgeClass(severity: string) {
  switch (severity) {
    case 'major':
      return 'bg-rose-100 text-rose-800 border-rose-200';
    case 'moderate':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'minor':
      return 'bg-sky-100 text-sky-800 border-sky-200';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200';
  }
}
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-slate-900">Drug Interaction Checker</h1>
      <p class="mt-1 text-sm text-slate-600">
        Add two or more medicines to check verified interaction records, severity, and safety
        recommendations.
      </p>
    </div>

    <SafetyBanner />

    <!-- Input Card -->
    <div class="premium-card rounded-3xl p-6 space-y-5">
      <form @submit.prevent="addMedicine()" class="flex flex-col sm:flex-row gap-3">
        <input
          v-model="newMedicine"
          type="text"
          placeholder="Add a medicine name (e.g., Panadol, Warfarin, Ibuprofen)..."
          class="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
        />
        <button
          type="submit"
          class="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Plus class="h-4 w-4 text-emerald-600" />
          <span>Add Medicine</span>
        </button>
      </form>

      <!-- Quick Picks -->
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-xs font-medium text-slate-500">Quick add:</span>
        <button
          v-for="item in quickPicks"
          :key="item"
          type="button"
          @click="addMedicine(item)"
          class="cursor-pointer rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
        >
          + {{ item }}
        </button>
      </div>

      <!-- Selected Medicines -->
      <div class="flex flex-wrap gap-2">
        <div
          v-for="(med, idx) in medicineInputs"
          :key="`${med}-${idx}`"
          class="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-1.5 text-sm font-semibold text-emerald-900"
        >
          <span>{{ med }}</span>
          <button
            type="button"
            @click="removeMedicine(idx)"
            class="cursor-pointer text-emerald-700 hover:text-rose-600"
            aria-label="Remove medicine"
          >
            <Trash2 class="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div class="pt-2">
        <button
          type="button"
          @click="handleCheck"
          :disabled="medicineInputs.length < 2 || store.checkingInteractions"
          class="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50"
        >
          <GitCompare class="h-4 w-4" />
          <span>{{ store.checkingInteractions ? 'Checking...' : 'Check Interactions' }}</span>
        </button>
      </div>
    </div>

    <!-- Error -->
    <div
      v-if="store.interactionError"
      class="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"
    >
      {{ store.interactionError }}
    </div>

    <!-- Results -->
    <div v-if="store.interactionResult" class="space-y-4">
      <div
        v-for="pair in store.interactionResult.pairs"
        :key="`${pair.medicineA}-${pair.medicineB}`"
        class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-3"
      >
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-base font-bold text-slate-900">
            {{ pair.medicineA }} + {{ pair.medicineB }}
          </h2>
          <span
            :class="[
              'rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider',
              severityBadgeClass(pair.severity),
            ]"
          >
            {{ pair.found ? `${pair.severity} Interaction` : 'Unverified / Unknown' }}
          </span>
        </div>

        <p class="text-sm leading-relaxed text-slate-700">{{ pair.summary }}</p>

        <div v-if="pair.risks.length > 0" class="rounded-2xl bg-slate-50 p-4">
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500">
            Potential Risks
          </h3>
          <ul class="mt-1.5 space-y-1 text-xs text-slate-700">
            <li v-for="risk in pair.risks" :key="risk">• {{ risk }}</li>
          </ul>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p class="text-xs font-medium text-emerald-800 flex items-center gap-1.5">
            <ShieldAlert class="h-4 w-4 shrink-0 text-emerald-600" />
            <span>{{ pair.recommendation }}</span>
          </p>

          <a
            v-if="pair.sourceUrl"
            :href="pair.sourceUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-emerald-600"
          >
            <span>{{ pair.sourceName }}</span>
            <ExternalLink class="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div class="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 flex items-start gap-2.5">
        <AlertTriangle class="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
        <span>{{ store.interactionResult.safetyDisclaimer }}</span>
      </div>
    </div>
  </div>
</template>
