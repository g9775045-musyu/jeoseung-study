import http from 'node:http';
import { URL } from 'node:url';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

/**
 * server/tts-server.js - 무료 로컬 Microsoft Neural 원어민 음성(TTS) 서버
 * - 어떤 브라우저(Chrome, Edge, Safari 등)에서 접속해도
 *   실제 원어민에 가까운 AI 신경망 음성(MP3)을 스트리밍합니다.
 * - 한 번 생성한 문장은 메모리에 캐시하여 두 번째부터 0.01초 만에 즉시 재생됩니다.
 */

const PORT = 3001;

// 언어별 최고급 Microsoft Neural 원어민 화자 매핑
const VOICE_MAP = {
  'en-US': 'en-US-AriaNeural',       // 미국 영어 원어민
  'ja-JP': 'ja-JP-NanamiNeural',     // 일본어 원어민
  'es-ES': 'es-ES-ElviraNeural',     // 스페인어 원어민
  'zh-CN': 'zh-CN-XiaoxiaoNeural',   // 중국어 표준어 원어민
  'ko-KR': 'ko-KR-SunHiNeural',      // 한국어 원어민
};

// 생성된 MP3 오디오 캐시 (최대 200문장 유지)
const audioCache = new Map();
// 단어 번역 캐시 (같은 단어 재요청 시 0.01초 응답)
const translateCache = new Map();

/** 무료 번역 API(Google GTX / MyMemory 폴백)로 단어를 한국어로 자동 번역합니다. */
async function translateToKorean(text, fromLang = 'en') {
  const clean = String(text || '').trim();
  if (!clean) return '';

  const baseFrom = String(fromLang).toLowerCase().split('-')[0];
  const srcCode = baseFrom === 'jp' ? 'ja' : baseFrom === 'cn' ? 'zh-CN' : baseFrom;
  const cacheKey = `${srcCode}|${clean.toLowerCase()}`;
  if (translateCache.has(cacheKey)) {
    return translateCache.get(cacheKey);
  }

  let translated = '';
  try {
    const gUrl =
      'https://translate.googleapis.com/translate_a/single?client=gtx&dt=t' +
      `&sl=${encodeURIComponent(srcCode)}&tl=ko&q=${encodeURIComponent(clean)}`;
    const res = await fetch(gUrl);
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json?.[0])) {
        translated = json[0].map((part) => part?.[0] || '').join('').trim();
      }
    }
  } catch {
    // 폴백으로 진행
  }

  if (!translated) {
    try {
      const mUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=${encodeURIComponent(srcCode)}|ko`;
      const res = await fetch(mUrl);
      if (res.ok) {
        const json = await res.json();
        translated = (json?.responseData?.translatedText || '').trim();
      }
    } catch {
      // 오프라인 시 빈 문자열 반환
    }
  }

  if (translated) {
    if (translateCache.size >= 500) {
      const firstKey = translateCache.keys().next().value;
      translateCache.delete(firstKey);
    }
    translateCache.set(cacheKey, translated);
  }
  return translated;
}

function pickVoice(lang = 'en-US') {
  if (VOICE_MAP[lang]) return VOICE_MAP[lang];
  const base = String(lang).toLowerCase().split('-')[0];
  if (base === 'ja') return VOICE_MAP['ja-JP'];
  if (base === 'es') return VOICE_MAP['es-ES'];
  if (base === 'zh') return VOICE_MAP['zh-CN'];
  if (base === 'ko') return VOICE_MAP['ko-KR'];
  return VOICE_MAP['en-US'];
}

/** MsEdgeTTS를 사용해 텍스트를 MP3 Buffer로 합성합니다. */
async function synthesizeMp3(text, lang, slow) {
  const voice = pickVoice(lang);
  const rate = slow ? '-30%' : '+0%';
  const cacheKey = `${voice}|${rate}|${text}`;

  if (audioCache.has(cacheKey)) {
    return audioCache.get(cacheKey);
  }

  const tts = new MsEdgeTTS();
  await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);

  const { audioStream } = tts.toStream(text, { rate });
  const chunks = [];

  await new Promise((resolve, reject) => {
    audioStream.on('data', (chunk) => chunks.push(chunk));
    audioStream.on('end', resolve);
    audioStream.on('error', reject);
  });

  const buffer = Buffer.concat(chunks);

  // 캐시 크기가 너무 커지지 않도록 최대 200개 유지
  if (audioCache.size >= 200) {
    const firstKey = audioCache.keys().next().value;
    audioCache.delete(firstKey);
  }
  audioCache.set(cacheKey, buffer);
  return buffer;
}

const server = http.createServer(async (req, res) => {
  // CORS 허용 (개발 환경 안전 연결)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url || '/', `http://localhost:${PORT}`);

  if (parsedUrl.pathname === '/api/tts/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, voices: VOICE_MAP }));
    return;
  }

  if (parsedUrl.pathname === '/api/translate') {
    const text = (parsedUrl.searchParams.get('text') || '').trim();
    const from = parsedUrl.searchParams.get('from') || 'en';
    if (!text || text.length > 200) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: '유효한 단어가 필요합니다.' }));
      return;
    }
    const ko = await translateToKorean(text, from);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ text, ko }));
    return;
  }

  if (parsedUrl.pathname === '/api/tts') {
    const text = (parsedUrl.searchParams.get('text') || '').trim();
    const lang = parsedUrl.searchParams.get('lang') || 'en-US';
    const slow = parsedUrl.searchParams.get('slow') === '1';

    if (!text || text.length > 400) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: '유효한 문장(1~400자)이 필요합니다.' }));
      return;
    }

    try {
      const mp3Buffer = await synthesizeMp3(text, lang, slow);
      res.writeHead(200, {
        'Content-Type': 'audio/mpeg',
        'Content-Length': mp3Buffer.length,
        'Cache-Control': 'public, max-age=86400',
      });
      res.end(mp3Buffer);
    } catch (err) {
      console.error('[TTS 오류]', err?.message || err);
      res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: '음성 생성 중 오류가 발생했습니다.' }));
    }
    return;
  }

  res.writeHead(404);
  res.end('Not Found');
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`🎙️ Microsoft Neural 원어민 TTS 서버 실행 중: http://127.0.0.1:${PORT}/api/tts`);
});
