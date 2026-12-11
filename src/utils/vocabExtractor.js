/**
 * vocabExtractor.js - 독해문 · 대화문 자동 핵심 단어 추출 & 4개 언어 실생활 핵심 단어장
 * - 불용어(관사·전치사·조사 등)를 걸러내고 의미 있는 핵심 단어와 원래 예문을 함께 추출합니다.
 * - 내장 사전에서 즉시 한국어 해석을 찾고, 사전에 없는 단어는 로컬 번역 API(/api/translate)로 자동 채웁니다.
 */

const EN_STOPWORDS = new Set([
  'the', 'a', 'an', 'is', 'am', 'are', 'was', 'were', 'be', 'been', 'being',
  'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them',
  'my', 'your', 'his', 'its', 'our', 'their', 'this', 'that', 'these', 'those',
  'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'as', 'about',
  'and', 'or', 'but', 'if', 'so', 'not', 'no', 'yes', 'do', 'does', 'did',
  'can', 'will', 'would', 'could', 'should', 'have', 'has', 'had', 'all', 'just',
  'don', 'dont', 'im', 'its', 'thats', 'youre', 'there', 'here', 'what', 'how',
]);

const ES_STOPWORDS = new Set([
  'el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'de', 'del', 'a', 'al',
  'en', 'y', 'o', 'pero', 'que', 'es', 'son', 'me', 'te', 'se', 'por', 'para',
  'con', 'sin', 'mi', 'tu', 'su', 'no', 'si', 'sí', 'muy', 'más', 'lo', 'le',
]);

// 빠른 즉시 매칭용 내장 미니 사전 (영어 주요 단어)
const MINI_KO_DICT = {
  learning: '학습, 배우기',
  language: '언어',
  takes: '걸리다, 필요하다',
  little: '조금, 작은',
  time: '시간',
  every: '매, 모든',
  day: '날, 하루',
  even: '심지어, ~조차',
  ten: '열, 10',
  minutes: '분(시간)',
  reading: '독해, 읽기',
  aloud: '소리 내어',
  helps: '도움을 주다',
  brain: '뇌, 두뇌',
  remember: '기억하다',
  natural: '자연스러운',
  expressions: '표현들',
  afraid: '두려워하는',
  making: '만드는 것',
  mistakes: '실수들',
  mistake: '실수',
  because: '~때문에',
  stronger: '더 강한',
  morning: '아침',
  hot: '뜨거운',
  americano: '아메리카노',
  sure: '물론이죠, 확실한',
  anything: '무엇이든',
  else: '그 밖에, 다른',
  thanks: '감사합니다',
  coffee: '커피',
  latte: '라떼',
  reservation: '예약',
  passport: '여권',
  station: '역, 정거장',
  meeting: '회의',
  reschedule: '일정을 변경하다',
  agree: '동의하다',
  sense: '이치, 감각',
  hola: '안녕하세요',
  café: '커피',
  leche: '우유',
  cuenta: '계산서',
  favor: '부탁',
  gracias: '감사합니다',
  aprender: '배우다',
  español: '스페인어',
  divertido: '재미있는',
  pronunciación: '발음',
  errores: '실수들',
};

// 4개 언어별 기본 실생활 핵심 단어장 (복습 탭 '단어 연습 모드'용)
export const BUILTIN_VOCAB_BY_LANG = {
  en: [
    { word: 'reservation', meaning: '예약', example: 'I have a reservation under Kim.' },
    { word: 'reschedule', meaning: '일정을 변경하다', example: 'Could we reschedule the meeting?' },
    { word: 'receipt', meaning: '영수증', example: 'Could I get a receipt, please?' },
    { word: 'sightseeing', meaning: '관광, 구경', example: "I'm here for sightseeing." },
    { word: 'perspective', meaning: '관점, 시각', example: 'From my perspective, it makes sense.' },
    { word: 'sore throat', meaning: '목 아픔, 인후통', example: 'I have a sore throat and a mild fever.' },
    { word: 'checkout', meaning: '체크아웃, 퇴실', example: 'What time is checkout?' },
    { word: 'totally', meaning: '전적으로, 완전히', example: 'I totally agree with you.' },
  ],
  jp: [
    { word: 'おすすめ', meaning: '추천 (메뉴)', example: 'おすすめは何ですか。' },
    { word: 'お会計', meaning: '계산, 결제', example: 'お会計お願いします。' },
    { word: '持ち帰り', meaning: '포장, 테이크아웃', example: '持ち帰りでお願いします。' },
    { word: '袋', meaning: '봉투', example: '袋はいりません。' },
    { word: '駅', meaning: '역 (전철역)', example: '駅はどこですか。' },
    { word: 'もう一度', meaning: '한 번 더', example: 'もう一度お願いします。' },
    { word: '発音', meaning: '발음', example: '自然な発音が身につきます。' },
  ],
  es: [
    { word: 'cuenta', meaning: '계산서', example: 'La cuenta, por favor.' },
    { word: 'estación', meaning: '역, 정거장', example: '¿Dónde está la estación?' },
    { word: 'acuerdo', meaning: '동의, 합의', example: 'Estoy totalmente de acuerdo.' },
    { word: 'tarde', meaning: '나중에, 오후', example: '¿Podemos hablar más tarde?' },
    { word: 'pronunciación', meaning: '발음', example: 'Leer en voz alta mejora tu pronunciación.' },
    { word: 'divertido', meaning: '재미있는', example: 'Aprender español es muy divertido.' },
  ],
  cn: [
    { word: '咖啡', meaning: '커피', example: '我要一杯热美式咖啡。' },
    { word: '买单', meaning: '계산하기', example: '不用了，买单，谢谢！' },
    { word: '多少钱', meaning: '얼마예요?', example: '这个多少钱？' },
    { word: '地铁站', meaning: '지하철역', example: '地铁站在哪里？' },
    { word: '道理', meaning: '이치, 일리', example: '我觉得很有道理。' },
    { word: '坚持', meaning: '꾸준히 하다, 견지하다', example: '坚持就会进步。' },
  ],
};

/**
 * 독해문/대화문에서 핵심 단어와 해당 예문을 추출합니다.
 * 반환: [{ word, meaning, example }]
 */
export function extractRawWordsFromDeck(deck) {
  const lang = deck.langCode || 'en';
  const items = deck.items || [];
  const seen = new Set();
  const extracted = [];

  for (const item of items) {
    const sentence = String(item.text || '').trim();
    if (!sentence) continue;

    let tokens = [];

    if (lang === 'en' || lang === 'es') {
      const stopwords = lang === 'es' ? ES_STOPWORDS : EN_STOPWORDS;
      tokens = sentence
        .replace(/[^a-zA-ZáéíóúüñÁÉÍÓÚÜÑ'\s-]/g, ' ')
        .split(/\s+/)
        .map((w) => w.replace(/^['-]+|['-]+$/g, ''))
        .filter((w) => w.length >= 3 && !stopwords.has(w.toLowerCase()));
    } else if (lang === 'jp') {
      // 일본어: 문장부호와 흔한 조사(は, を, が, に, で, の, と, も, や, か) 기준으로 어휘 덩어리 분리
      tokens = sentence
        .replace(/[。、！？「」『』（）.,!?\s]+/g, '|')
        .split(/[|はをがにでのともやか]+/)
        .map((w) => w.trim())
        .filter((w) => w.length >= 2 && w.length <= 10);
    } else if (lang === 'cn') {
      // 중국어: 문장부호와 흔한 허사(的, 了, 吗, 呢, 吧, 在, 是, 和, 我, 你, 他) 기준으로 핵심 어구 분리
      tokens = sentence
        .replace(/[。，！？、；：“”‘’（）.,!?\s]+/g, '|')
        .split(/[|的了吗呢吧和]+/)
        .map((w) => w.trim())
        .filter((w) => w.length >= 2 && w.length <= 8);
    }

    for (const token of tokens) {
      const key = token.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);

      extracted.push({
        word: token,
        meaning: MINI_KO_DICT[key] || '',
        example: sentence,
      });

      if (extracted.length >= 14) break;
    }
    if (extracted.length >= 14) break;
  }

  return extracted;
}

/**
 * 추출된 단어 중 한국어 뜻이 비어 있는 단어들을 로컬 번역 API(/api/translate)로 자동 채웁니다.
 */
export async function enrichMeaningsWithTranslate(wordList, langCode = 'en') {
  const results = await Promise.all(
    wordList.map(async (entry) => {
      if (entry.meaning) return entry;
      try {
        const q = new URLSearchParams({ text: entry.word, from: langCode });
        const res = await fetch(`/api/translate?${q.toString()}`);
        if (res.ok) {
          const data = await res.json();
          if (data?.ko) {
            return { ...entry, meaning: data.ko };
          }
        }
      } catch {
        // 오프라인/실패 시 빈 뜻 유지 (사용자가 직접 입력 가능)
      }
      return entry;
    })
  );
  return results;
}
