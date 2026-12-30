<script setup lang="ts">
import { computed } from 'vue';
import {
  Activity,
  Loader2,
  Mic,
  MicOff,
  RefreshCw,
  Volume2,
  AlertCircle,
} from 'lucide-vue-next';
import type { VoiceConnectionState } from '@/types';

const props = defineProps<{
  status: VoiceConnectionState;
  audioLevel: number;
  isMuted: boolean;
}>();

const emit = defineEmits<{
  (e: 'toggle-session'): void;
}>();

const isActive = computed(
  () =>
    props.status === 'Listening' ||
    props.status === 'Processing' ||
    props.status === 'Speaking' ||
    props.status === 'Reconnecting',
);

const statusMeta = computed(() => {
  switch (props.status) {
    case 'Connecting':
      return {
        badge: 'bg-amber-50 text-amber-700 border-amber-200',
        dot: 'bg-amber-500',
        label: 'Connecting to Gemini Live...',
      };
    case 'Listening':
      return {
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        dot: 'bg-emerald-500 animate-pulse',
        label: props.isMuted ? 'Connected (Microphone Muted)' : 'Listening — Speak naturally',
      };
    case 'Processing':
      return {
        badge: 'bg-sky-50 text-sky-700 border-sky-200',
        dot: 'bg-sky-500 animate-ping',
        label: 'Consulting verified pharmacy knowledge...',
      };
    case 'Speaking':
      return {
        badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
        dot: 'bg-emerald-600 animate-pulse',
        label: 'MediVoice Assistant Speaking',
      };
    case 'Reconnecting':
      return {
        badge: 'bg-amber-50 text-amber-700 border-amber-200',
        dot: 'bg-amber-500 animate-spin',
        label: 'Reconnecting voice session...',
      };
    case 'Error':
      return {
        badge: 'bg-rose-50 text-rose-700 border-rose-200',
        dot: 'bg-rose-500',
        label: 'Connection or Microphone Error',
      };
    default:
      return {
        badge: 'bg-slate-100 text-slate-600 border-slate-200',
        dot: 'bg-slate-400',
        label: 'Disconnected — Tap microphone to start',
      };
  }
});

const waveformBars = computed(() => {
  const count = 16;
  const level = props.status === 'Speaking' ? 0.65 : props.audioLevel;
  return Array.from({ length: count }, (_, idx) => {
    const centerWeight = 1 - Math.abs(idx - (count - 1) / 2) / (count / 2);
    const wave =
      props.status === 'Disconnected' || props.status === 'Error' || props.isMuted
        ? 0.14
        : Math.max(0.18, Math.min(1, 0.2 + level * (0.55 + centerWeight * 0.65)));
    return Math.round(wave * 100);
  });
});
</script>

<template>
  <div class="flex flex-col items-center justify-center py-4">
    <!-- Status Pill -->
    <div
      :class="[
        'mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors',
        statusMeta.badge,
      ]"
    >
      <span :class="['h-2 w-2 rounded-full', statusMeta.dot]" />
      <span>{{ statusMeta.label }}</span>
    </div>

    <!-- Animated Microphone Orb -->
    <div class="relative flex h-44 w-44 items-center justify-center">
      <!-- Outer Halo -->
      <div
        v-if="isActive && !isMuted"
        class="animate-orb-pulse absolute inset-0 rounded-full bg-emerald-400/25"
        :style="{ transform: `scale(${1 + audioLevel * 0.22})` }"
      />
      <div
        v-if="status === 'Speaking'"
        class="absolute inset-3 rounded-full border-2 border-emerald-400/50 animate-ping"
      />

      <!-- Core Button -->
      <button
        type="button"
        @click="emit('toggle-session')"
        :disabled="status === 'Connecting'"
        :aria-label="isActive ? 'Stop voice assistant' : 'Start voice assistant'"
        :class="[
          'relative z-10 flex h-32 w-32 cursor-pointer flex-col items-center justify-center rounded-full shadow-lg transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-200 disabled:cursor-wait',
          status === 'Error'
            ? 'bg-rose-600 text-white hover:bg-rose-700'
            : isActive
              ? 'bg-emerald-600 text-white shadow-emerald-600/30 hover:bg-emerald-700'
              : 'bg-slate-900 text-white hover:bg-emerald-600',
        ]"
      >
        <Loader2 v-if="status === 'Connecting'" class="h-10 w-10 animate-spin" />
        <RefreshCw v-else-if="status === 'Reconnecting'" class="h-10 w-10 animate-spin" />
        <Volume2 v-else-if="status === 'Speaking'" class="h-10 w-10 animate-pulse" />
        <Activity v-else-if="status === 'Processing'" class="h-10 w-10 animate-pulse" />
        <AlertCircle v-else-if="status === 'Error'" class="h-10 w-10" />
        <MicOff v-else-if="isActive && isMuted" class="h-10 w-10" />
        <Mic v-else class="h-10 w-10" />

        <span class="mt-1.5 text-[11px] font-semibold uppercase tracking-wider opacity-90">
          {{ isActive ? 'Active' : status === 'Connecting' ? 'Wait' : 'Start' }}
        </span>
      </button>
    </div>

    <!-- Audio Waveform -->
    <div class="mt-6 flex h-10 items-center justify-center gap-1.5" aria-hidden="true">
      <div
        v-for="(heightPct, index) in waveformBars"
        :key="index"
        class="w-1.5 rounded-full transition-all duration-150"
        :class="
          status === 'Error'
            ? 'bg-rose-300'
            : isActive && !isMuted
              ? 'bg-emerald-500'
              : 'bg-slate-200'
        "
        :style="{ height: `${heightPct}%` }"
      />
    </div>
  </div>
</template>
