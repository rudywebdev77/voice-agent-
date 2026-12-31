import type {
  Conversation,
  InteractionCheckResult,
  LanguageMode,
  LiveSessionCredentials,
  Medicine,
  VoiceGender,
} from '@/types';

const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

export class ApiError extends Error {
  public readonly status: number;
  public readonly code: string;

  constructor(message: string, status = 500, code = 'API_ERROR') {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE}${path}`;
  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers ?? {}),
      },
    });
  } catch {
    throw new ApiError(
      'Unable to reach the MediVoice backend server. Please ensure the server is running.',
      0,
      'NETWORK_ERROR',
    );
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok || !payload?.success) {
    const message =
      payload?.error?.message || `Request failed with status ${response.status}`;
    const code = payload?.error?.code || 'REQUEST_FAILED';
    throw new ApiError(message, response.status, code);
  }

  return payload.data as T;
}

export const api = {
  getHealth() {
    return request<{
      service: string;
      status: string;
      database: string;
      geminiConfigured: boolean;
      liveModel: string;
      apiVersion: string;
    }>('/api/health');
  },

  createLiveSession(body: {
    languageMode: LanguageMode;
    voiceGender?: VoiceGender;
    consentToSaveTranscript: boolean;
    title?: string;
  }) {
    return request<LiveSessionCredentials>('/api/live/session', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },

  executeLiveTool(name: string, args: Record<string, unknown>) {
    return request<{ ok: boolean; data: unknown; error?: string }>('/api/live/tool', {
      method: 'POST',
      body: JSON.stringify({ name, arguments: args }),
    });
  },

  getMedicines(category?: string) {
    const qs = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
    return request<{ medicines: Medicine[]; categories: string[]; total: number }>(
      `/api/medicines${qs}`,
    );
  },

  getMedicineById(id: string) {
    return request<Medicine>(`/api/medicines/${encodeURIComponent(id)}`);
  },

  searchMedicines(query: string, category?: string) {
    return request<{ query: string; medicines: Medicine[]; total: number; verifiedOnly: boolean }>(
      '/api/medicines/search',
      {
        method: 'POST',
        body: JSON.stringify({
          query,
          category: category && category !== 'All' ? category : undefined,
        }),
      },
    );
  },

  checkInteractions(medicines: string[]) {
    return request<InteractionCheckResult>('/api/interactions/check', {
      method: 'POST',
      body: JSON.stringify({ medicines }),
    });
  },

  getConversations() {
    return request<Conversation[]>('/api/conversations');
  },

  getConversationById(id: string) {
    return request<Conversation>(`/api/conversations/${encodeURIComponent(id)}`);
  },

  appendConversationMessages(
    id: string,
    messages: Array<{
      role: 'user' | 'assistant' | 'system' | 'tool';
      content: string;
      toolName?: string;
      timestamp?: string;
    }>,
    status?: 'active' | 'completed' | 'error',
  ) {
    return request<{ updated: boolean }>(`/api/conversations/${encodeURIComponent(id)}/messages`, {
      method: 'POST',
      body: JSON.stringify({ messages, status }),
    });
  },

  deleteConversation(id: string) {
    return request<{ deleted: boolean }>(`/api/conversations/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },
};
