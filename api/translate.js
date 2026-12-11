/**
 * api/translate.js - Vercel 무료 배포용 단어 자동 한국어 해석 서버리스 함수
 */
export default async function handler(req, res) {
  const text = String(req.query?.text || '').trim();
  const from = String(req.query?.from || 'en').toLowerCase().split('-')[0];
  const srcCode = from === 'jp' ? 'ja' : from === 'cn' ? 'zh-CN' : from;

  if (!text || text.length > 200) {
    return res.status(400).json({ error: '유효한 단어가 필요합니다.' });
  }

  let ko = '';
  try {
    const gUrl =
      'https://translate.googleapis.com/translate_a/single?client=gtx&dt=t' +
      `&sl=${encodeURIComponent(srcCode)}&tl=ko&q=${encodeURIComponent(text)}`;
    const response = await fetch(gUrl);
    if (response.ok) {
      const json = await response.json();
      if (Array.isArray(json?.[0])) {
        ko = json[0].map((part) => part?.[0] || '').join('').trim();
      }
    }
  } catch {
    // 폴백으로 진행
  }

  if (!ko) {
    try {
      const mUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(srcCode)}|ko`;
      const response = await fetch(mUrl);
      if (response.ok) {
        const json = await response.json();
        ko = (json?.responseData?.translatedText || '').trim();
      }
    } catch {
      ko = '';
    }
  }

  res.setHeader('Cache-Control', 'public, s-maxage=86400, max-age=86400');
  return res.status(200).json({ text, ko });
}
