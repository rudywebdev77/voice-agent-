<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { Calendar, History, MessageSquare, Trash2 } from 'lucide-vue-next';
import { api } from '@/services/api';
import { usePharmacyStore } from '@/stores/pharmacyStore';
import type { Conversation } from '@/types';

const store = usePharmacyStore();
const activeDetail = ref<Conversation | null>(null);
const loadingDetail = ref(false);

onMounted(() => {
  void store.fetchConversations();
});

async function openConversation(id: string) {
  loadingDetail.value = true;
  try {
    activeDetail.value = await api.getConversationById(id);
  } finally {
    loadingDetail.value = false;
  }
}

async function handleDelete(id: string) {
  await store.deleteConversation(id);
  if (activeDetail.value?.id === id) {
    activeDetail.value = null;
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString();
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-slate-900">Conversation History</h1>
      <p class="mt-1 text-sm text-slate-600">
        Review past voice sessions where transcript saving was enabled, or delete saved sessions.
      </p>
    </div>

    <div
      v-if="store.conversationError"
      class="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"
    >
      {{ store.conversationError }}
    </div>

    <div class="grid gap-6 lg:grid-cols-12">
      <!-- List -->
      <div class="lg:col-span-5 space-y-3">
        <div
          v-if="store.loadingConversations"
          class="rounded-2xl border border-slate-200 p-6 text-sm text-slate-500"
        >
          Loading conversation history...
        </div>

        <div
          v-else-if="store.conversations.length === 0"
          class="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center"
        >
          <History class="mx-auto h-8 w-8 text-slate-400" />
          <p class="mt-3 text-sm font-semibold text-slate-700">No saved conversations yet</p>
          <p class="mt-1 text-xs text-slate-500">
            Start a voice session in the Voice Assistant with transcript saving enabled to see it
            here.
          </p>
        </div>

        <div
          v-for="conv in store.conversations"
          :key="conv.id"
          :class="[
            'rounded-2xl border p-4 transition cursor-pointer',
            activeDetail?.id === conv.id
              ? 'border-emerald-500 bg-emerald-50/40'
              : 'border-slate-200 bg-white hover:border-emerald-200',
          ]"
          @click="openConversation(conv.id)"
        >
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 class="text-sm font-bold text-slate-900">{{ conv.title }}</h3>
              <p class="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar class="h-3.5 w-3.5" />
                <span>{{ formatDate(conv.startedAt) }}</span>
              </p>
            </div>

            <button
              type="button"
              @click.stop="handleDelete(conv.id)"
              class="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
              aria-label="Delete conversation"
            >
              <Trash2 class="h-4 w-4" />
            </button>
          </div>

          <div class="mt-3 flex items-center gap-2 text-[11px] font-medium text-slate-600">
            <span class="rounded-full bg-slate-100 px-2.5 py-0.5">
              {{ conv.languageMode.toUpperCase() }}
            </span>
            <span class="rounded-full bg-slate-100 px-2.5 py-0.5">
              {{ conv.messageCount ?? 0 }} messages
            </span>
            <span
              v-if="!conv.consentToSaveTranscript"
              class="rounded-full bg-amber-50 px-2.5 py-0.5 text-amber-700"
            >
              No transcript saved
            </span>
          </div>
        </div>
      </div>

      <!-- Transcript Detail -->
      <div class="lg:col-span-7">
        <div
          v-if="loadingDetail"
          class="rounded-3xl border border-slate-200 bg-white p-8 text-sm text-slate-500"
        >
          Loading transcript...
        </div>

        <div
          v-else-if="activeDetail"
          class="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
        >
          <div class="border-b border-slate-100 pb-4">
            <h2 class="text-lg font-bold text-slate-900">{{ activeDetail.title }}</h2>
            <p class="text-xs text-slate-500">{{ formatDate(activeDetail.startedAt) }}</p>
          </div>

          <div
            v-if="!activeDetail.consentToSaveTranscript"
            class="rounded-2xl bg-amber-50 p-4 text-xs text-amber-900"
          >
            Transcript storage was disabled by user consent for this session.
          </div>

          <div
            v-else-if="!activeDetail.messages || activeDetail.messages.length === 0"
            class="rounded-2xl bg-slate-50 p-6 text-center text-xs text-slate-500"
          >
            No transcript messages were recorded for this session.
          </div>

          <div v-else class="space-y-3 max-h-[520px] overflow-y-auto pr-1">
            <div
              v-for="msg in activeDetail.messages"
              :key="msg.id"
              :class="[
                'rounded-2xl p-3.5 text-sm',
                msg.role === 'user'
                  ? 'bg-slate-900 text-white ml-8'
                  : msg.role === 'tool'
                    ? 'border border-sky-200 bg-sky-50 text-sky-900 text-xs'
                    : 'border border-slate-200 bg-slate-50 text-slate-800 mr-8',
              ]"
            >
              <div class="mb-1 text-[10px] font-bold uppercase tracking-wider opacity-70">
                {{ msg.role }}
              </div>
              <p class="whitespace-pre-wrap">{{ msg.content }}</p>
            </div>
          </div>
        </div>

        <div
          v-else
          class="rounded-3xl border border-slate-200 bg-slate-50/70 p-10 text-center text-sm text-slate-500"
        >
          <MessageSquare class="mx-auto h-8 w-8 text-slate-400" />
          <p class="mt-2">Select a conversation on the left to view its transcript.</p>
        </div>
      </div>
    </div>
  </div>
</template>
