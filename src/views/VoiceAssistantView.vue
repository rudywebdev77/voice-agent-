<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  Bot,
  Database,
  Mic,
  MicOff,
  PhoneOff,
  Send,
  User,
  AlertTriangle,
} from 'lucide-vue-next';
import SafetyBanner from '@/components/SafetyBanner.vue';
import VoiceOrb from '@/components/VoiceOrb.vue';
import { useLiveVoice } from '@/composables/useLiveVoice';
import { useVoiceStore } from '@/stores/voiceStore';
import type { LanguageMode } from '@/types';

const voiceStore = useVoiceStore();
const { audioElementRef, startSession, endSession, toggleMute, sendTextPrompt } = useLiveVoice();

const textInput = ref('');

const isSessionActive = computed(
  () =>
    voiceStore.status === 'Listening' ||
    voiceStore.status === 'Processing' ||
    voiceStore.status === 'Speaking' ||
    voiceStore.status === 'Reconnecting',
);

const languageOptions: Array<{ value: LanguageMode; label: string }> = [
  { value: 'auto', label: 'Auto (EN / UR / Roman)' },
  { value: 'en', label: 'English' },
  { value: 'ur', label: 'Urdu (اردو)' },
  { value: 'roman-ur', label: 'Roman Urdu' },
  { value: 'mixed', label: 'Mixed Bilingual' },
];

const suggestedQuestions = [
  {
    lang: 'English',
    text: 'What is Panadol used for and what are its side effects?',
  },
  {
    lang: 'Roman Urdu',
    text: 'Kya Brufen aur Disprin ek saath le sakte hain?',
  },
  {
    lang: 'Urdu',
    text: 'آگمینٹن (Augmentin) کو کیسے محفوظ رکھا جائے؟',
  },
  {
    lang: 'Mixed',
    text: 'Calpol syrup bachon ke liye use karte waqt kya precautions zaroori hain?',
  },
];

function handleOrbClick() {
  if (isSessionActive.value) {
    void endSession();
  } else {
    void startSession();
  }
}

async function handleSendText() {
  if (!textInput.value.trim() || !isSessionActive.value) return;
  const msg = textInput.value;
  textInput.value = '';
  await sendTextPrompt(msg);
}

async function handleSuggestionClick(question: string) {
  if (!isSessionActive.value) {
    await startSession();
  }
  if (isSessionActive.value) {
    await sendTextPrompt(question);
  }
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <!-- Hidden audio element for remote AI voice playback -->
    <audio ref="audioElementRef" autoplay playsinline class="hidden" />

    <div class="grid gap-8 lg:grid-cols-12">
      <!-- Left Column: Voice Assistant Control Center -->
      <div class="lg:col-span-5 space-y-6">
        <div class="premium-card rounded-[2rem] p-6 sm:p-7">
          <div class="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div class="flex items-center gap-3">
              <div
                class="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm"
              >
                <Bot class="h-5 w-5" />
              </div>
              <div>
                <h1 class="text-base font-bold text-slate-900">MediVoice Pharmacy Assistant</h1>
                <p class="text-xs text-slate-500">Live Voice Consultation · English, Urdu &amp; Roman Urdu</p>
              </div>
            </div>
          </div>

          <!-- Voice Orb + Waveform -->
          <VoiceOrb
            :status="voiceStore.status"
            :audio-level="voiceStore.audioLevel"
            :is-muted="voiceStore.isMuted"
            @toggle-session="handleOrbClick"
          />

          <!-- Primary Controls -->
          <div class="mt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              v-if="!isSessionActive"
              type="button"
              @click="startSession"
              :disabled="voiceStore.status === 'Connecting'"
              class="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:from-emerald-700 hover:to-teal-700 disabled:opacity-60"
            >
              <Mic class="h-4 w-4" />
              <span>{{ voiceStore.status === 'Connecting' ? 'Connecting...' : 'Start Conversation' }}</span>
            </button>

            <template v-else>
              <button
                type="button"
                @click="toggleMute"
                :class="[
                  'inline-flex cursor-pointer items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-semibold transition',
                  voiceStore.isMuted
                    ? 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100',
                ]"
              >
                <MicOff v-if="voiceStore.isMuted" class="h-4 w-4" />
                <Mic v-else class="h-4 w-4 text-emerald-600" />
                <span>{{ voiceStore.isMuted ? 'Unmute Mic' : 'Mute Mic' }}</span>
              </button>

              <button
                type="button"
                @click="endSession"
                class="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700"
              >
                <PhoneOff class="h-4 w-4" />
                <span>End Session</span>
              </button>
            </template>
          </div>

          <!-- Error Banner -->
          <div
            v-if="voiceStore.errorMessage"
            class="mt-5 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-800 flex items-start gap-2.5"
          >
            <AlertTriangle class="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
            <span>{{ voiceStore.errorMessage }}</span>
          </div>

          <!-- Language, Voice & Consent Settings -->
          <div class="mt-6 space-y-4 border-t border-slate-100 pt-5">
            <div>
              <label class="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Assistant Voice
              </label>
              <div class="mt-1.5 grid grid-cols-2 gap-2 rounded-xl bg-slate-100/90 p-1 border border-slate-200/70">
                <button
                  type="button"
                  :disabled="isSessionActive"
                  @click="voiceStore.voiceGender = 'female'"
                  :class="[
                    'cursor-pointer rounded-lg py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60',
                    voiceStore.voiceGender === 'female'
                      ? 'bg-white text-emerald-700 shadow-xs ring-1 ring-slate-200/80'
                      : 'text-slate-600 hover:text-slate-900',
                  ]"
                >
                  Woman (Warm)
                </button>
                <button
                  type="button"
                  :disabled="isSessionActive"
                  @click="voiceStore.voiceGender = 'male'"
                  :class="[
                    'cursor-pointer rounded-lg py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60',
                    voiceStore.voiceGender === 'male'
                      ? 'bg-white text-emerald-700 shadow-xs ring-1 ring-slate-200/80'
                      : 'text-slate-600 hover:text-slate-900',
                  ]"
                >
                  Man (Calm)
                </button>
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Preferred Language Mode
              </label>
              <select
                v-model="voiceStore.languageMode"
                :disabled="isSessionActive"
                class="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none disabled:opacity-60"
              >
                <option v-for="opt in languageOptions" :key="opt.value" :value="opt.value">
                  {{ opt.label }}
                </option>
              </select>
            </div>

            <label class="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
              <input
                v-model="voiceStore.consentToSaveTranscript"
                type="checkbox"
                :disabled="isSessionActive"
                class="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span>
                Save conversation transcript to History (you can delete saved sessions anytime).
              </span>
            </label>
          </div>
        </div>

        <SafetyBanner compact />
      </div>

      <!-- Right Column: Live Transcript & Suggested Questions -->
      <div class="lg:col-span-7 flex flex-col gap-6">
        <div
          class="premium-card flex flex-1 flex-col rounded-[2rem] min-h-[480px] max-h-[640px]"
        >
          <div class="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <div>
              <h2 class="text-base font-bold text-slate-900">Conversation Transcript</h2>
              <p class="text-xs text-slate-500">
                Your questions and assistant responses appear here in real time.
              </p>
            </div>
            <button
              v-if="voiceStore.transcripts.length > 0 && !isSessionActive"
              type="button"
              @click="voiceStore.clearTranscripts()"
              class="rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            >
              Clear
            </button>
          </div>

          <!-- Transcript Feed -->
          <div class="flex-1 overflow-y-auto p-6 space-y-4">
            <div
              v-if="voiceStore.transcripts.length === 0"
              class="flex h-full flex-col items-center justify-center py-10 text-center"
            >
              <div
                class="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-600 ring-1 ring-emerald-200/70"
              >
                <Mic class="h-7 w-7" />
              </div>
              <p class="mt-4 text-sm font-bold text-slate-800">
                How can I help with your medicine questions today?
              </p>
              <p class="mt-1.5 max-w-md text-xs leading-relaxed text-slate-500">
                Click "Start Conversation" to speak in English, Urdu, or Roman Urdu, or select a
                sample question below.
              </p>
            </div>

            <div
              v-for="entry in voiceStore.transcripts"
              :key="entry.id"
              :class="[
                'flex gap-3',
                entry.role === 'user' ? 'justify-end' : 'justify-start',
              ]"
            >
              <div
                v-if="entry.role !== 'user'"
                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                :class="
                  entry.role === 'tool'
                    ? 'bg-teal-50 text-teal-600 ring-1 ring-teal-200/60'
                    : 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/60'
                "
              >
                <Database v-if="entry.role === 'tool'" class="h-4 w-4" />
                <Bot v-else class="h-4 w-4" />
              </div>

              <div
                :class="[
                  'max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-2xs',
                  entry.role === 'user'
                    ? 'bg-gradient-to-br from-slate-800 to-slate-900 text-white'
                    : entry.role === 'tool'
                      ? 'border border-teal-200/80 bg-teal-50/60 text-teal-900 text-xs font-medium'
                      : 'border border-slate-200/80 bg-slate-50/90 text-slate-800',
                ]"
              >
                <p class="whitespace-pre-wrap">{{ entry.text }}</p>
              </div>

              <div
                v-if="entry.role === 'user'"
                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-700"
              >
                <User class="h-4 w-4" />
              </div>
            </div>
          </div>

          <!-- Optional Text Prompt Bar while session is active -->
          <form
            @submit.prevent="handleSendText"
            class="border-t border-slate-100 p-4 flex items-center gap-2.5"
          >
            <input
              v-model="textInput"
              type="text"
              :disabled="!isSessionActive"
              placeholder="Type a follow-up question during an active voice session..."
              class="flex-1 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 text-sm text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              :disabled="!isSessionActive || !textInput.trim()"
              class="inline-flex cursor-pointer items-center justify-center rounded-xl bg-emerald-600 p-2.5 text-white shadow-xs transition hover:bg-emerald-700 disabled:opacity-40"
              aria-label="Send text prompt"
            >
              <Send class="h-4 w-4" />
            </button>
          </form>
        </div>

        <!-- Suggested Questions -->
        <div class="premium-card rounded-[2rem] p-5 sm:p-6">
          <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500">
            Sample Questions You Can Ask
          </h3>
          <div class="mt-3 grid gap-3 sm:grid-cols-2">
            <button
              v-for="q in suggestedQuestions"
              :key="q.text"
              type="button"
              @click="handleSuggestionClick(q.text)"
              class="cursor-pointer rounded-2xl border border-slate-200/80 bg-slate-50/60 p-3.5 text-left transition hover:border-emerald-300 hover:bg-white hover:shadow-xs"
            >
              <span
                class="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700"
              >
                {{ q.lang }}
              </span>
              <p class="mt-1.5 text-xs font-semibold text-slate-800 leading-relaxed">
                {{ q.text }}
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
