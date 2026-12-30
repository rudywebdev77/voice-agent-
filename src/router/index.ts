import { createRouter, createWebHistory } from 'vue-router';
import LandingView from '@/views/LandingView.vue';
import VoiceAssistantView from '@/views/VoiceAssistantView.vue';
import MedicineExplorerView from '@/views/MedicineExplorerView.vue';
import InteractionCheckerView from '@/views/InteractionCheckerView.vue';
import HistoryView from '@/views/HistoryView.vue';
import AboutSafetyView from '@/views/AboutSafetyView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: LandingView },
    { path: '/assistant', name: 'assistant', component: VoiceAssistantView },
    { path: '/medicines', name: 'medicines', component: MedicineExplorerView },
    { path: '/interactions', name: 'interactions', component: InteractionCheckerView },
    { path: '/history', name: 'history', component: HistoryView },
    { path: '/about', name: 'about', component: AboutSafetyView },
  ],
  scrollBehavior() {
    return { top: 0 };
  },
});

export default router;
