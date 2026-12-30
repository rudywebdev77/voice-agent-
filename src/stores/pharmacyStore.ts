import { defineStore } from 'pinia';
import { ref } from 'vue';
import { api } from '@/services/api';
import type { Conversation, InteractionCheckResult, Medicine } from '@/types';

export const usePharmacyStore = defineStore('pharmacy', () => {
  const medicines = ref<Medicine[]>([]);
  const categories = ref<string[]>([]);
  const selectedMedicine = ref<Medicine | null>(null);
  const loadingMedicines = ref(false);
  const medicineError = ref<string | null>(null);

  const interactionResult = ref<InteractionCheckResult | null>(null);
  const checkingInteractions = ref(false);
  const interactionError = ref<string | null>(null);

  const conversations = ref<Conversation[]>([]);
  const loadingConversations = ref(false);
  const conversationError = ref<string | null>(null);

  async function fetchMedicines(category?: string) {
    loadingMedicines.value = true;
    medicineError.value = null;
    try {
      const res = await api.getMedicines(category);
      medicines.value = res.medicines;
      categories.value = res.categories;
    } catch (err) {
      medicineError.value = err instanceof Error ? err.message : 'Failed to load medicines.';
    } finally {
      loadingMedicines.value = false;
    }
  }

  async function searchMedicines(query: string, category?: string) {
    loadingMedicines.value = true;
    medicineError.value = null;
    try {
      const res = await api.searchMedicines(query, category);
      medicines.value = res.medicines;
    } catch (err) {
      medicineError.value = err instanceof Error ? err.message : 'Failed to search medicines.';
    } finally {
      loadingMedicines.value = false;
    }
  }

  async function checkInteractions(names: string[]) {
    checkingInteractions.value = true;
    interactionError.value = null;
    try {
      interactionResult.value = await api.checkInteractions(names);
    } catch (err) {
      interactionError.value =
        err instanceof Error ? err.message : 'Failed to check drug interactions.';
    } finally {
      checkingInteractions.value = false;
    }
  }

  async function fetchConversations() {
    loadingConversations.value = true;
    conversationError.value = null;
    try {
      conversations.value = await api.getConversations();
    } catch (err) {
      conversationError.value =
        err instanceof Error ? err.message : 'Failed to load conversation history.';
    } finally {
      loadingConversations.value = false;
    }
  }

  async function deleteConversation(id: string) {
    try {
      await api.deleteConversation(id);
      conversations.value = conversations.value.filter((c) => c.id !== id);
    } catch (err) {
      conversationError.value =
        err instanceof Error ? err.message : 'Failed to delete conversation.';
    }
  }

  return {
    medicines,
    categories,
    selectedMedicine,
    loadingMedicines,
    medicineError,
    interactionResult,
    checkingInteractions,
    interactionError,
    conversations,
    loadingConversations,
    conversationError,
    fetchMedicines,
    searchMedicines,
    checkInteractions,
    fetchConversations,
    deleteConversation,
  };
});
