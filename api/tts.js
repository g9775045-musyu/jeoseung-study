import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

/**
 * api/tts.js - Vercel 무료 배포용 Microsoft Neural 원어민 음성(TTS) 서버리스 함수
 * - GitHub → Vercel 배포 시 다른 사람도 스마트폰/PC에서 원어민 AI 음성을 그대로 들을 수 있습니다.
 */

const VOICE_MAP = {
  'en-US': 'en-US-AriaNeural',
  'ja-JP': 'ja-JP-NanamiNeural',
  'es-ES': 'es-ES-ElviraNeural',
  'zh-CN': 'zh-CN-XiaoxiaoNeural',
  'ko-KR': 'ko-KR-SunHiNeural',
};

function pickVoice(lang = 'en-US') {
  if (VOICE_MAP[lang]) return VOICE_MAP[lang];
  const base = String(lang).toLowerCase().split('-')[0];
  if (base === 'ja') return VOICE_MAP['ja-JP'];
  if (base === 'es') return VOICE_MAP['es-ES'];
  if (base === 'zh') return VOICE_MAP['zh-CN'];
  if (base === 'ko') return VOICE_MAP['ko-KR'];
  return VOICE_MAP['en-US'];
}

export default async function handler(req, res) {
  const text = String(req.query?.text || '').trim();
  const lang = String(req.query?.lang || 'en-US');
  const slow = req.query?.slow === '1';

  if (!text || text.length > 400) {
    return res.status(400).json({ error: '유효한 문장(1~400자)이 필요합니다.' });
  }

  try {
    const voice = pickVoice(lang);
    const rate = slow ? '-30%' : '+0%';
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
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, s-maxage=86400, max-age=86400');
    return res.status(200).send(buffer);
  } catch (err) {
    return res.status(502).json({ error: err?.message || 'TTS 생성 실패' });
  }
}
