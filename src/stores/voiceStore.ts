import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { LanguageMode, TranscriptEntry, VoiceConnectionState, VoiceGender } from '@/types';

export const useVoiceStore = defineStore('voice', () => {
  const status = ref<VoiceConnectionState>('Disconnected');
  const isMuted = ref(false);
  const languageMode = ref<LanguageMode>('auto');
  const voiceGender = ref<VoiceGender>('female');
  const consentToSaveTranscript = ref(true);
  const activeConversationId = ref<string | null>(null);
  const activeInteractionId = ref<string | null>(null);
  const errorMessage = ref<string | null>(null);
  const transcripts = ref<TranscriptEntry[]>([]);
  const audioLevel = ref(0);

  function setStatus(next: VoiceConnectionState) {
    status.value = next;
  }

  function setError(message: string | null) {
    errorMessage.value = message;
    if (message) {
      status.value = 'Error';
    }
  }

  function clearTranscripts() {
    transcripts.value = [];
  }

  function upsertTranscript(entry: TranscriptEntry) {
    const idx = transcripts.value.findIndex((t) => t.id === entry.id);
    if (idx === -1) {
      transcripts.value.push(entry);
    } else {
      transcripts.value[idx] = {
        ...transcripts.value[idx],
        ...entry,
      };
    }
  }

  function appendTranscriptDelta(
    id: string,
    role: 'user' | 'assistant',
    delta: string,
    isFinal = false,
  ) {
    const idx = transcripts.value.findIndex((t) => t.id === id);
    if (idx === -1) {
      transcripts.value.push({
        id,
        role,
        text: delta,
        timestamp: new Date().toISOString(),
        isFinal,
      });
    } else {
      transcripts.value[idx].text += delta;
      if (isFinal) {
        transcripts.value[idx].isFinal = true;
      }
    }
  }

  function resetSession() {
    status.value = 'Disconnected';
    isMuted.value = false;
    activeConversationId.value = null;
    activeInteractionId.value = null;
    audioLevel.value = 0;
  }

  return {
    status,
    isMuted,
    languageMode,
    voiceGender,
    consentToSaveTranscript,
    activeConversationId,
    activeInteractionId,
    errorMessage,
    transcripts,
    audioLevel,
    setStatus,
    setError,
    clearTranscripts,
    upsertTranscript,
    appendTranscriptDelta,
    resetSession,
  };
});
