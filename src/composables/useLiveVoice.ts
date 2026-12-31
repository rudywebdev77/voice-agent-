import { onUnmounted, ref } from 'vue';
import {
  GoogleGenAI,
  InteractionWebRTCTransport,
  type InteractionWebRTCConnection,
} from '@google/genai';
import { api } from '@/services/api';
import { useVoiceStore } from '@/stores/voiceStore';

export function useLiveVoice() {
  const voiceStore = useVoiceStore();
  const audioElementRef = ref<HTMLAudioElement | null>(null);

  let connection: InteractionWebRTCConnection | null = null;
  let transport: InteractionWebRTCTransport | null = null;
  let localStream: MediaStream | null = null;
  let audioContext: AudioContext | null = null;
  let analyser: AnalyserNode | null = null;
  let animationFrameId: number | null = null;
  let isClosing = false;

  const transcriptRoles = new Map<string, 'user' | 'assistant'>();

  function startWaveformMonitor(stream: MediaStream) {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioContext = new AudioCtx();
      const source = audioContext.createMediaStreamSource(stream);
      analyser = audioContext.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        if (!analyser || isClosing) return;
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;
        voiceStore.audioLevel = voiceStore.isMuted ? 0 : Math.min(1, avg / 90);
        animationFrameId = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      // Non-fatal: waveform visualizer degrades gracefully
    }
  }

  function stopMediaAndAudio() {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
    if (audioContext) {
      audioContext.close().catch(() => {});
      audioContext = null;
      analyser = null;
    }
    if (localStream) {
      for (const track of localStream.getTracks()) {
        track.stop();
      }
      localStream = null;
    }
    if (audioElementRef.value) {
      audioElementRef.value.srcObject = null;
    }
    voiceStore.audioLevel = 0;
  }

  async function persistTranscripts(status: 'active' | 'completed' | 'error') {
    const convId = voiceStore.activeConversationId;
    if (!convId || !voiceStore.consentToSaveTranscript) return;

    const finalEntries = voiceStore.transcripts
      .filter((t) => t.isFinal && t.text.trim().length > 0)
      .map((t) => ({
        role: t.role,
        content: t.text.trim(),
        toolName: t.toolName,
        timestamp: t.timestamp,
      }));

    try {
      await api.appendConversationMessages(convId, finalEntries, status);
    } catch {
      // Do not interrupt user session cleanup if history persistence fails
    }
  }

  function mapMicrophoneError(err: unknown): string {
    if (err instanceof DOMException) {
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        return 'Microphone permission was denied. Please allow microphone access in your browser settings and try again.';
      }
      if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        return 'No microphone was detected on this device. Please connect a microphone and try again.';
      }
      if (err.name === 'NotReadableError') {
        return 'Your microphone is currently in use by another application.';
      }
    }
    return err instanceof Error
      ? err.message
      : 'Unable to access microphone. Please check your browser permissions.';
  }

  async function startSession() {
    if (
      voiceStore.status === 'Connecting' ||
      voiceStore.status === 'Listening' ||
      voiceStore.status === 'Speaking'
    ) {
      return;
    }

    isClosing = false;
    voiceStore.setError(null);
    voiceStore.clearTranscripts();
    voiceStore.setStatus('Connecting');

    // 1. Request explicit microphone permission
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Your browser does not support WebRTC microphone capture.');
      }
      localStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
        video: false,
      });
      startWaveformMonitor(localStream);
    } catch (err) {
      stopMediaAndAudio();
      voiceStore.setError(mapMicrophoneError(err));
      return;
    }

    // 2. Create backend Live Interaction & mint ephemeral token
    let credentials;
    try {
      credentials = await api.createLiveSession({
        languageMode: voiceStore.languageMode,
        voiceGender: voiceStore.voiceGender,
        consentToSaveTranscript: voiceStore.consentToSaveTranscript,
      });
      voiceStore.activeConversationId = credentials.conversationId;
      voiceStore.activeInteractionId = credentials.interactionId;
    } catch (err) {
      stopMediaAndAudio();
      voiceStore.setError(
        err instanceof Error ? err.message : 'Failed to initialize Gemini Live session.',
      );
      return;
    }

    // 3. Connect via InteractionWebRTCTransport
    try {
      transport = new InteractionWebRTCTransport({
        mediaStream: localStream,
        audioElement: audioElementRef.value,
      });

      const clientAi = new GoogleGenAI({
        apiKey: credentials.authToken,
        apiVersion: credentials.apiVersion,
      });

      connection = await clientAi.interactions.connect(
        credentials.interactionId,
        {
          transport,
          api_version: credentials.apiVersion,
        },
        {
          timeout_ms: 30_000,
        },
      );

      voiceStore.setStatus('Listening');
      void consumeServerEvents();
    } catch (err) {
      await cleanupSession('error');
      voiceStore.setError(
        err instanceof Error
          ? `WebRTC connection error: ${err.message}`
          : 'Failed to establish WebRTC voice connection.',
      );
    }
  }

  async function consumeServerEvents() {
    if (!connection) return;

    try {
      for await (const event of connection.receive()) {
        if (isClosing) break;

        switch (event.event_type) {
          case 'interaction.connected':
            voiceStore.setStatus('Listening');
            break;

          case 'interaction.status_update':
            if (event.status === 'in_progress') {
              voiceStore.setStatus('Processing');
            } else if (event.status === 'idle') {
              voiceStore.setStatus('Listening');
            }
            break;

          case 'output.audio.start':
            voiceStore.setStatus('Speaking');
            break;

          case 'output.audio.stop':
          case 'output.interrupted':
            voiceStore.setStatus('Listening');
            break;

          case 'output.transcript.start': {
            const tId = event.transcript_id || `tr-${Date.now()}`;
            const role: 'user' | 'assistant' =
              event.source === 'input' ? 'user' : 'assistant';
            transcriptRoles.set(tId, role);
            voiceStore.upsertTranscript({
              id: tId,
              role,
              text: '',
              timestamp: new Date().toISOString(),
              isFinal: false,
            });
            break;
          }

          case 'output.transcript.delta': {
            const tId = event.transcript_id || 'tr-default';
            const role = transcriptRoles.get(tId) ?? 'assistant';
            if (typeof event.text === 'string') {
              voiceStore.appendTranscriptDelta(tId, role, event.text, false);
            }
            break;
          }

          case 'output.transcript.stop': {
            const tId = event.transcript_id || 'tr-default';
            const role = transcriptRoles.get(tId) ?? 'assistant';
            voiceStore.appendTranscriptDelta(tId, role, '', true);
            break;
          }

          case 'function_call': {
            voiceStore.setStatus('Processing');
            const toolName = event.name ?? '';
            const callId = event.call_id;
            const args = event.arguments ?? {};

            voiceStore.upsertTranscript({
              id: `tool-${callId || Date.now()}`,
              role: 'tool',
              toolName,
              text: 'Checking verified pharmacy reference records...',
              timestamp: new Date().toISOString(),
              isFinal: true,
            });

            try {
              const toolRes = await api.executeLiveTool(toolName, args);
              await connection?.send({
                event_type: 'function_result',
                call_id: callId,
                name: toolName,
                is_error: !toolRes.ok,
                result: toolRes.ok ? toolRes.data : { error: toolRes.error },
              });
            } catch (toolErr) {
              const msg =
                toolErr instanceof Error ? toolErr.message : 'Backend tool execution failed';
              await connection?.send({
                event_type: 'function_result',
                call_id: callId,
                name: toolName,
                is_error: true,
                result: { error: msg },
              });
            }
            break;
          }

          case 'interaction.requires_reconnection':
            voiceStore.setStatus('Reconnecting');
            break;

          case 'interaction.completed':
          case 'interaction.cancelled':
            await cleanupSession('completed');
            return;

          case 'error':
            voiceStore.setError(
              (event as { message?: string }).message ||
                'A live voice session error occurred.',
            );
            await cleanupSession('error');
            return;
        }
      }
    } catch (err) {
      if (!isClosing) {
        const message =
          err instanceof Error ? err.message : 'Connection lost during voice session.';
        voiceStore.setError(message);
        await cleanupSession('error');
      }
    }
  }

  function toggleMute() {
    if (!transport) return;
    const nextMuted = !voiceStore.isMuted;
    transport.setAudioEnabled(!nextMuted);
    voiceStore.isMuted = nextMuted;
  }

  async function sendTextPrompt(text: string) {
    const trimmed = text.trim();
    if (!trimmed || !connection) return;
    voiceStore.upsertTranscript({
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toISOString(),
      isFinal: true,
    });
    voiceStore.setStatus('Processing');
    await connection.send(trimmed);
  }

  async function cleanupSession(finalStatus: 'completed' | 'error' = 'completed') {
    isClosing = true;
    await persistTranscripts(finalStatus);

    try {
      if (connection) {
        await connection.cancel().catch(() => {
          connection?.detach();
        });
      }
    } finally {
      connection = null;
      transport = null;
      stopMediaAndAudio();
      if (finalStatus === 'completed') {
        voiceStore.resetSession();
      }
    }
  }

  async function endSession() {
    await cleanupSession('completed');
  }

  onUnmounted(() => {
    void cleanupSession('completed');
  });

  return {
    audioElementRef,
    startSession,
    endSession,
    toggleMute,
    sendTextPrompt,
  };
}
