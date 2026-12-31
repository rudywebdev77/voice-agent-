<script setup lang="ts">
import { onMounted, ref } from 'vue';
import {
  AlertCircle,
  ExternalLink,
  Pill,
  Search,
  ShieldCheck,
  Thermometer,
} from 'lucide-vue-next';
import SafetyBanner from '@/components/SafetyBanner.vue';
import { usePharmacyStore } from '@/stores/pharmacyStore';
import type { Medicine } from '@/types';

const store = usePharmacyStore();
const searchQuery = ref('');
const selectedCategory = ref('All');

onMounted(async () => {
  await store.fetchMedicines();
  if (store.medicines.length > 0 && !store.selectedMedicine) {
    store.selectedMedicine = store.medicines[0];
  }
});

async function handleSearch() {
  if (!searchQuery.value.trim()) {
    await store.fetchMedicines(selectedCategory.value);
  } else {
    await store.searchMedicines(searchQuery.value, selectedCategory.value);
  }
  store.selectedMedicine = store.medicines[0] ?? null;
}

async function selectCategory(cat: string) {
  selectedCategory.value = cat;
  await handleSearch();
}

function selectMedicine(med: Medicine) {
  store.selectedMedicine = med;
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-slate-900">Medicine Explorer</h1>
        <p class="mt-1 text-sm text-slate-600">
          Search verified brand and generic medicines, formulations, side effects, and storage
          instructions.
        </p>
      </div>
    </div>

    <SafetyBanner compact />

    <!-- Search & Category Filters -->
    <div class="premium-card rounded-3xl p-5 sm:p-6 space-y-4">
      <form @submit.prevent="handleSearch" class="flex flex-col sm:flex-row gap-3">
        <div class="relative flex-1">
          <Search class="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search by brand (Panadol, Nims, Augmentin) or generic name (Paracetamol, Pregabalin)..."
            class="w-full rounded-xl border border-slate-200 bg-slate-50/80 py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>
        <button
          type="submit"
          class="cursor-pointer rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-emerald-700 hover:to-teal-700"
        >
          Search
        </button>
      </form>

      <div class="flex flex-wrap gap-2">
        <button
          type="button"
          @click="selectCategory('All')"
          :class="[
            'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition',
            selectedCategory === 'All'
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200',
          ]"
        >
          All Categories
        </button>
        <button
          v-for="cat in store.categories"
          :key="cat"
          type="button"
          @click="selectCategory(cat)"
          :class="[
            'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition',
            selectedCategory === cat
              ? 'bg-emerald-600 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200',
          ]"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <div
      v-if="store.medicineError"
      class="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 flex items-center gap-2"
    >
      <AlertCircle class="h-4 w-4 shrink-0" />
      <span>{{ store.medicineError }}</span>
    </div>

    <!-- Results Grid + Detail Panel -->
    <div class="grid gap-6 lg:grid-cols-12">
      <!-- List -->
      <div class="lg:col-span-5 space-y-3">
        <div v-if="store.loadingMedicines" class="rounded-2xl border border-slate-200 p-6 text-sm text-slate-500">
          Loading verified medicine records...
        </div>

        <div
          v-else-if="store.medicines.length === 0"
          class="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600"
        >
          No verified medicine records matched your search. MediVoice AI only displays verified
          entries.
        </div>

        <button
          v-for="med in store.medicines"
          :key="med.id"
          type="button"
          @click="selectMedicine(med)"
          :class="[
            'w-full cursor-pointer rounded-2xl border p-4 text-left transition',
            store.selectedMedicine?.id === med.id
              ? 'border-emerald-500 bg-emerald-50/40 shadow-sm'
              : 'border-slate-200 bg-white hover:border-emerald-200',
          ]"
        >
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 class="text-base font-bold text-slate-900">{{ med.brandName }}</h3>
              <p class="text-xs font-medium text-emerald-700">{{ med.genericName }}</p>
            </div>
            <span class="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
              {{ med.category }}
            </span>
          </div>
          <p class="mt-2 line-clamp-2 text-xs text-slate-600">{{ med.description }}</p>
        </button>
      </div>

      <!-- Detail View -->
      <div class="lg:col-span-7">
        <div
          v-if="store.selectedMedicine"
          class="premium-card rounded-3xl p-6 sm:p-8 space-y-6"
        >
          <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <div class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <ShieldCheck class="h-3.5 w-3.5" />
                <span>Verified Record · {{ store.selectedMedicine.sourceName }}</span>
              </div>
              <h2 class="mt-2 text-2xl font-bold text-slate-900">
                {{ store.selectedMedicine.brandName }}
              </h2>
              <p class="text-sm font-medium text-slate-600">
                Generic: {{ store.selectedMedicine.genericName }}
              </p>
            </div>

            <a
              :href="store.selectedMedicine.sourceUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <span>Reference Source</span>
              <ExternalLink class="h-3.5 w-3.5" />
            </a>
          </div>

          <p class="text-sm leading-relaxed text-slate-700">
            {{ store.selectedMedicine.description }}
          </p>

          <div class="grid gap-4 sm:grid-cols-2">
            <div class="rounded-2xl bg-slate-50 p-4">
              <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500">
                Active Ingredients
              </h3>
              <ul class="mt-2 space-y-1 text-sm text-slate-800">
                <li v-for="ing in store.selectedMedicine.activeIngredients" :key="ing">
                  • {{ ing }}
                </li>
              </ul>
            </div>

            <div class="rounded-2xl bg-slate-50 p-4">
              <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500">
                Available Formulations
              </h3>
              <div class="mt-2 flex flex-wrap gap-1.5">
                <span
                  v-for="form in store.selectedMedicine.formulations"
                  :key="form"
                  class="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-slate-700 border border-slate-200"
                >
                  <Pill class="h-3 w-3 text-emerald-600" />
                  {{ form }}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-sm font-bold text-slate-900">General Educational Uses</h3>
            <ul class="mt-2 space-y-1 text-sm text-slate-700">
              <li v-for="use in store.selectedMedicine.generalUses" :key="use">• {{ use }}</li>
            </ul>
          </div>

          <div class="grid gap-4 sm:grid-cols-2">
            <div class="rounded-2xl border border-slate-200 p-4">
              <h3 class="text-sm font-bold text-slate-900">Common Side Effects</h3>
              <ul class="mt-2 space-y-1 text-xs text-slate-600">
                <li v-for="se in store.selectedMedicine.sideEffects.common" :key="se">• {{ se }}</li>
              </ul>
            </div>

            <div class="rounded-2xl border border-rose-200 bg-rose-50/50 p-4">
              <h3 class="text-sm font-bold text-rose-900">Serious Warnings &amp; Allergies</h3>
              <ul class="mt-2 space-y-1 text-xs text-rose-800">
                <li v-for="se in store.selectedMedicine.sideEffects.serious" :key="se">• {{ se }}</li>
                <li v-for="al in store.selectedMedicine.sideEffects.allergicReactions" :key="al">
                  • Allergy: {{ al }}
                </li>
              </ul>
            </div>
          </div>

          <div class="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
            <h3 class="text-sm font-bold text-amber-950">Precautions &amp; Warnings</h3>
            <ul class="mt-2 space-y-1 text-xs text-amber-900">
              <li v-for="w in store.selectedMedicine.warnings" :key="w">• {{ w }}</li>
            </ul>
          </div>

          <div class="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
            <Thermometer class="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <h3 class="text-sm font-bold text-slate-900">Storage Instructions</h3>
              <p class="mt-1 text-xs text-slate-600">
                {{ store.selectedMedicine.storageInstructions }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
