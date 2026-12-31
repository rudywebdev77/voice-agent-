export type VoiceConnectionState =
  | 'Disconnected'
  | 'Connecting'
  | 'Listening'
  | 'Processing'
  | 'Speaking'
  | 'Reconnecting'
  | 'Error';

export type LanguageMode = 'auto' | 'en' | 'ur' | 'roman-ur' | 'mixed';

export type VoiceGender = 'female' | 'male';

export interface TranscriptEntry {
  id: string;
  role: 'user' | 'assistant' | 'tool' | 'system';
  text: string;
  toolName?: string;
  timestamp: string;
  isFinal: boolean;
}

export interface Medicine {
  id: string;
  brandName: string;
  genericName: string;
  activeIngredients: string[];
  category: string;
  formulations: string[];
  description: string;
  generalUses: string[];
  sideEffects: {
    common: string[];
    serious: string[];
    allergicReactions: string[];
  };
  warnings: string[];
  contraindications: string[];
  interactions: string[];
  storageInstructions: string;
  sourceName: string;
  sourceUrl: string;
  lastVerifiedAt: string;
  verificationStatus: 'verified' | 'pending' | 'unverified';
}

export interface InteractionPair {
  medicineA: string;
  medicineB: string;
  normalizedA: string;
  normalizedB: string;
  found: boolean;
  severity: 'major' | 'moderate' | 'minor' | 'unknown';
  summary: string;
  risks: string[];
  recommendation: string;
  sourceName?: string;
  sourceUrl?: string;
  verificationStatus: 'verified' | 'unverified';
}

export interface InteractionCheckResult {
  checkedMedicines: string[];
  pairs: InteractionPair[];
  hasKnownInteractions: boolean;
  hasUnverifiedPairs: boolean;
  safetyDisclaimer: string;
}

export interface ConversationMessage {
  id: string;
  role: 'user' | 'assistant' | 'system' | 'tool';
  content: string;
  toolName?: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  interactionId?: string;
  title: string;
  languageMode: LanguageMode;
  consentToSaveTranscript: boolean;
  status: 'active' | 'completed' | 'error';
  startedAt: string;
  endedAt?: string;
  messageCount?: number;
  messages?: ConversationMessage[];
}

export interface LiveSessionCredentials {
  interactionId: string;
  authToken: string;
  expiresAt?: string;
  conversationId: string;
  model: string;
  apiVersion: 'v1beta';
}
