import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  build: {
    rollupOptions: {
      input: {
        index: 'index.html',
        home: 'redesign-home-preview.html',
        workouts: 'redesign-workouts-preview.html',
        workoutDetail: 'redesign-workout-detail-preview.html',
        workoutPlayer: 'redesign-workout-player-preview.html',
        workoutCompletion: 'redesign-workout-completion-preview.html',
        onboarding: 'redesign-onboarding-preview.html',
        pairing: 'redesign-pairing-preview.html',
        history: 'redesign-history-preview.html',
        settings: 'redesign-settings-preview.html',
      },
    },
  },
});
