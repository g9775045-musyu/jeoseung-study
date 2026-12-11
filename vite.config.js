import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite 빌드 및 개발 서버 설정 파일입니다.
// /api/* 요청(TTS 원어민 음성 및 단어 자동 번역)을 로컬 서버(3001 포트)로 자동 전달합니다.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
    },
  },
});
