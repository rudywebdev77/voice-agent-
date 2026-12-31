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
        badge: 'bg-amber-50 text-amber-800 border-amber-200/80',
        dot: 'bg-amber-500',
        label: 'Connecting voice assistant...',
      };
    case 'Listening':
      return {
        badge: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
        dot: 'bg-emerald-500 animate-pulse',
        label: props.isMuted ? 'Microphone muted' : 'Listening — Speak naturally',
      };
    case 'Processing':
      return {
        badge: 'bg-teal-50 text-teal-800 border-teal-200/80',
        dot: 'bg-teal-500 animate-ping',
        label: 'Checking verified medicine records...',
      };
    case 'Speaking':
      return {
        badge: 'bg-emerald-100/90 text-emerald-900 border-emerald-300',
        dot: 'bg-emerald-600 animate-pulse',
        label: 'MediVoice Assistant is speaking',
      };
    case 'Reconnecting':
      return {
        badge: 'bg-amber-50 text-amber-800 border-amber-200/80',
        dot: 'bg-amber-500 animate-spin',
        label: 'Reconnecting voice session...',
      };
    case 'Error':
      return {
        badge: 'bg-rose-50 text-rose-800 border-rose-200/80',
        dot: 'bg-rose-500',
        label: 'Connection or Microphone Error',
      };
    default:
      return {
        badge: 'bg-slate-100/90 text-slate-700 border-slate-200',
        dot: 'bg-slate-400',
        label: 'Ready — Tap microphone to begin',
      };
  }
});

const waveformBars = computed(() => {
  const count = 20;
  const level = props.status === 'Speaking' ? 0.68 : props.audioLevel;
  return Array.from({ length: count }, (_, idx) => {
    const centerWeight = 1 - Math.abs(idx - (count - 1) / 2) / (count / 2);
    const wave =
      props.status === 'Disconnected' || props.status === 'Error' || props.isMuted
        ? 0.14
        : Math.max(0.18, Math.min(1, 0.22 + level * (0.55 + centerWeight * 0.65)));
    return Math.round(wave * 100);
  });
});
</script>

<template>
  <div class="flex flex-col items-center justify-center py-4">
    <!-- Status Pill -->
    <div
      :class="[
        'mb-7 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide shadow-2xs transition-colors',
        statusMeta.badge,
      ]"
    >
      <span :class="['h-2 w-2 rounded-full', statusMeta.dot]" />
      <span>{{ statusMeta.label }}</span>
    </div>

    <!-- Animated Microphone Orb -->
    <div class="relative flex h-48 w-48 items-center justify-center">
      <!-- Ambient Outer Rings -->
      <div
        class="absolute inset-0 rounded-full border border-emerald-500/15 bg-gradient-to-tr from-emerald-500/5 to-teal-500/5"
      />
      <div
        v-if="isActive && !isMuted"
        class="animate-orb-pulse absolute inset-1 rounded-full bg-gradient-to-tr from-emerald-400/25 to-teal-400/25"
        :style="{ transform: `scale(${1 + audioLevel * 0.24})` }"
      />
      <div
        v-if="status === 'Speaking'"
        class="absolute inset-3 rounded-full border-2 border-emerald-400/40 animate-ping"
      />

      <!-- Core Interactive Button -->
      <button
        type="button"
        @click="emit('toggle-session')"
        :disabled="status === 'Connecting'"
        :aria-label="isActive ? 'Stop voice assistant' : 'Start voice assistant'"
        :class="[
          'relative z-10 flex h-34 w-34 cursor-pointer flex-col items-center justify-center rounded-full shadow-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-200 disabled:cursor-wait',
          status === 'Error'
            ? 'bg-gradient-to-br from-rose-500 to-rose-700 text-white shadow-rose-600/30 hover:from-rose-600 hover:to-rose-800'
            : isActive
              ? 'bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 text-white shadow-emerald-600/35 hover:scale-[1.03]'
              : 'bg-gradient-to-br from-slate-800 to-slate-950 text-white shadow-slate-900/25 hover:from-emerald-600 hover:to-teal-700 hover:shadow-emerald-600/30',
        ]"
      >
        <Loader2 v-if="status === 'Connecting'" class="h-10 w-10 animate-spin" />
        <RefreshCw v-else-if="status === 'Reconnecting'" class="h-10 w-10 animate-spin" />
        <Volume2 v-else-if="status === 'Speaking'" class="h-10 w-10 animate-pulse" />
        <Activity v-else-if="status === 'Processing'" class="h-10 w-10 animate-pulse" />
        <AlertCircle v-else-if="status === 'Error'" class="h-10 w-10" />
        <MicOff v-else-if="isActive && isMuted" class="h-10 w-10" />
        <Mic v-else class="h-10 w-10" />

        <span class="mt-2 text-[11px] font-bold uppercase tracking-widest opacity-90">
          {{ isActive ? 'Active' : status === 'Connecting' ? 'Wait' : 'Start' }}
        </span>
      </button>
    </div>

    <!-- Audio Waveform -->
    <div class="mt-7 flex h-11 items-center justify-center gap-1.5" aria-hidden="true">
      <div
        v-for="(heightPct, index) in waveformBars"
        :key="index"
        class="w-1.5 rounded-full transition-all duration-150"
        :class="
          status === 'Error'
            ? 'bg-rose-300'
            : isActive && !isMuted
              ? 'bg-gradient-to-t from-emerald-600 to-teal-400'
              : 'bg-slate-200'
        "
        :style="{ height: `${heightPct}%` }"
      />
    </div>
  </div>
</template>
