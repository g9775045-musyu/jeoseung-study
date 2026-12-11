/**
 * sound.js - 효과음 · 진동 · 고품질 원어민 음성(TTS) 유틸리티
 * - 브라우저 내장 음성 중 가장 자연스러운 원어민 목소리
 *   (Microsoft Natural Neural > Google > 지역 일치 원어민 음성)를 자동으로 찾아 지정합니다.
 */

let audioCtx = null;
let cachedVoices = [];

/** 브라우저에 설치된 음성 목록을 비동기로 미리 불러옵니다. */
function refreshVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices();
  if (voices && voices.length > 0) {
    cachedVoices = voices;
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.onvoiceschanged = refreshVoices;
}

/**
 * 요청한 언어(예: 'en-US', 'ja-JP', 'es-ES', 'zh-CN')에 대해
 * 가장 원어민에 가까운 고품질 음성을 점수제로 자동 선택합니다.
 */
function pickBestNativeVoice(targetLang) {
  const voices = refreshVoices();
  if (!voices.length) return null;

  const normalizedTarget = targetLang.toLowerCase();
  const baseLang = normalizedTarget.split('-')[0]; // 'en', 'ja', 'es', 'zh', 'ko'

  // 해당 언어(예: 'en')에 맞는 음성만 먼저 걸러냅니다 (한국어 음성이 영어를 읽는 문제 원천 차단!)
  const candidates = voices.filter((v) => {
    const vLang = (v.lang || '').toLowerCase().replace('_', '-');
    return vLang === normalizedTarget || vLang.startsWith(`${baseLang}-`) || vLang === baseLang;
  });

  if (!candidates.length) return null;

  let best = candidates[0];
  let bestScore = -1;

  for (const voice of candidates) {
    const name = (voice.name || '').toLowerCase();
    const vLang = (voice.lang || '').toLowerCase().replace('_', '-');
    let score = 0;

    // 1순위: Microsoft Edge / Windows 최신 신경망(Natural/Neural) AI 음성
    if (name.includes('natural') || name.includes('neural')) score += 120;
    // 2순위: Chrome 고품질 Google 원어민 음성
    if (name.includes('google')) score += 90;
    // 3순위: 온라인 고품질 음성
    if (name.includes('online')) score += 45;
    // 4순위: 정확한 지역 코드 일치 (예: en-US, ja-JP, zh-CN)
    if (vLang === normalizedTarget) score += 30;
    // 5순위: 선호되는 자연스러운 대표 원어민 화자 가산점
    if (
      name.includes('aria') ||
      name.includes('jenny') ||
      name.includes('guy') ||
      name.includes('nanami') ||
      name.includes('xiaoxiao') ||
      name.includes('elvira')
    ) {
      score += 25;
    }

    if (score > bestScore) {
      bestScore = score;
      best = voice;
    }
  }

  return best;
}

/** 현재 언어에 자동 선택된 원어민 음성 이름을 반환합니다 (진단/표시용). */
export function getBestVoiceName(lang = 'en-US') {
  const voice = pickBestNativeVoice(lang);
  return voice ? `${voice.name} (${voice.lang})` : '기본 시스템 음성';
}

/** AudioContext를 안전하게 초기화하고 반환합니다. */
function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;

  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, startOffset, duration, type = 'sine', volume = 0.16) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function triggerHaptic(pattern = 10) {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch {
      // 무시
    }
  }
}

export function playTapSound() {
  playTone(520, 0, 0.055, 'triangle', 0.09);
  triggerHaptic(8);
}

export function playCorrectSound() {
  playTone(587.33, 0, 0.14, 'triangle', 0.16);
  playTone(880.0, 0.09, 0.28, 'triangle', 0.18);
  triggerHaptic([15, 30, 20]);
}

export function playWrongSound() {
  playTone(260, 0, 0.14, 'sawtooth', 0.09);
  playTone(196, 0.11, 0.26, 'sawtooth', 0.09);
  triggerHaptic([40, 30, 40]);
}

export function playCompleteSound() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(freq, idx * 0.09, 0.3, 'triangle', 0.17);
  });
  triggerHaptic([20, 40, 20, 40, 60]);
}

/** 저승사자 호통 효과음 (묵직한 저음 북소리) */
export function playReaperAngrySound() {
  playTone(135, 0, 0.18, 'sawtooth', 0.14);
  playTone(98, 0.12, 0.32, 'triangle', 0.18);
  triggerHaptic([60, 30, 60]);
}

/** 저승사자 부드러운 인도 효과음 (맑은 풍경 종소리) */
export function playReaperGentleSound() {
  playTone(659.25, 0, 0.22, 'sine', 0.11);
  playTone(783.99, 0.12, 0.32, 'sine', 0.12);
}

let currentTtsAudio = null;
const clientBlobCache = new Map();

/** 브라우저 내장 speechSynthesis 폴백 재생 (오프라인 또는 TTS 서버 미실행 시 자동 사용) */
function speakWithBrowserFallback(text, { lang = 'en-US', slow = false } = {}) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const bestVoice = pickBestNativeVoice(lang);

    if (bestVoice) {
      utterance.voice = bestVoice;
      utterance.lang = bestVoice.lang;
    } else {
      utterance.lang = lang;
    }

    utterance.rate = slow ? 0.68 : 0.95;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  } catch {
    // 무시
  }
}

/**
 * 문장 속 실제 문자를 보고 명백히 다른 언어(일본어·중국어·한국어·스페인어)로 적혀 있으면
 * 올바른 음성 언어 코드로 자동 교정합니다.
 */
export function detectSpeechLang(text, preferredLang = 'en-US') {
  const s = String(text || '');
  // 1) 히라가나 또는 가타카나가 포함되면 무조건 일본어
  if (/[\u3040-\u30ff]/.test(s)) return 'ja-JP';
  // 2) 한글이 포함되면 한국어
  if (/[\uac00-\ud7a3]/.test(s)) return 'ko-KR';
  // 3) 한자가 포함되고 히라가나가 없으면 중국어 (단, 사용자가 일본어로 명시한 경우는 유지)
  if (/[\u4e00-\u9fff]/.test(s)) {
    return preferredLang === 'ja-JP' ? 'ja-JP' : 'zh-CN';
  }
  // 4) 스페인어 고유 특수문자(¿ ¡ ñ)가 있으면 스페인어
  if (/[¿¡ñÑ]/.test(s)) return 'es-ES';
  return preferredLang;
}

/**
 * 원어민 AI 음성(Microsoft Neural TTS 서버)으로 문장을 읽어줍니다.
 * - 1순위: 로컬 Neural TTS 서버(/api/tts)에서 실제 원어민 MP3 오디오를 받아 재생 (메모리 캐시 지원)
 * - 2순위: 서버가 꺼져 있거나 네트워크 오류 시 브라우저 내장 원어민 음성으로 자동 폴백
 */
export async function speakText(text, { lang = 'en-US', slow = false } = {}) {
  if (typeof window === 'undefined' || !text) return;

  // 문장 내용과 설정 언어가 어긋나지 않도록 자동 교정
  const effectiveLang = detectSpeechLang(text, lang);

  // 이전 재생 중인 음성 즉시 정지
  if (currentTtsAudio) {
    try {
      currentTtsAudio.pause();
      currentTtsAudio.currentTime = 0;
    } catch {
      // 무시
    }
    currentTtsAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  const cacheKey = `${effectiveLang}|${slow ? '1' : '0'}|${text}`;

  try {
    let audioUrl = clientBlobCache.get(cacheKey);

    if (!audioUrl) {
      const query = new URLSearchParams({
        text,
        lang: effectiveLang,
        slow: slow ? '1' : '0',
      });
      const response = await fetch(`/api/tts?${query.toString()}`);
      if (!response.ok) {
        throw new Error(`TTS HTTP ${response.status}`);
      }
      const blob = await response.blob();
      if (!blob || blob.size < 100) {
        throw new Error('빈 오디오 응답');
      }
      audioUrl = URL.createObjectURL(blob);
      clientBlobCache.set(cacheKey, audioUrl);
    }

    const audio = new Audio(audioUrl);
    currentTtsAudio = audio;
    await audio.play();
  } catch {
    // TTS 서버가 꺼져 있거나 오프라인일 때 자동으로 브라우저 음성으로 자연스럽게 폴백
    speakWithBrowserFallback(text, { lang: effectiveLang, slow });
  }
}
