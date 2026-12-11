/**
 * helpers.js - 4개 언어 6섹션·12유닛 커리큘럼을 깔끔하게 생성하는 공용 도우미
 */

export const THEMES = {
  green: { main: '#58cc02', shadow: '#58a700', light: '#d7ffb8' },
  purple: { main: '#ce82ff', shadow: '#a568cc', light: '#f3e5ff' },
  blue: { main: '#1cb0f6', shadow: '#1899d6', light: '#ddf4ff' },
  orange: { main: '#ff9600', shadow: '#e07b00', light: '#fff3d6' },
};

/** 유닛 안의 지그재그 레슨 칸 4개를 생성합니다. */
export function buildUnitNodes(unitId, title, firstStatus = 'active') {
  return [
    {
      id: `${unitId}-n1`,
      type: 'lesson',
      status: firstStatus === 'completed' ? 'completed' : 'active',
      title: `${title} · 핵심 대화`,
      lessonProgress: firstStatus === 'completed' ? '레슨 4 / 4' : '레슨 1 / 4',
      xp: 15,
    },
    {
      id: `${unitId}-n2`,
      type: 'lesson',
      status: firstStatus === 'completed' ? 'active' : 'locked',
      title: `${title} · 실전 응용`,
      lessonProgress: '레슨 2 / 4',
      xp: 15,
    },
    {
      id: `${unitId}-n3`,
      type: 'practice',
      status: 'locked',
      title: `${title} · 말하기 집중`,
      lessonProgress: '레슨 0 / 2',
      xp: 15,
    },
    {
      id: `${unitId}-n4`,
      type: 'trophy',
      status: 'locked',
      title: `${title} 마스터`,
      lessonProgress: '최종 점검',
      xp: 25,
    },
  ];
}

/**
 * 실전 대화 3문장으로부터 번역(단어 배열) + 말하기 + 듣고 쓰기 4~5문제를 자동 구성합니다.
 * @param {string} unitId - 유닛 고유 ID
 * @param {Array} dialogues - [{ target, ko, words, distractors, accepted }]
 */
export function buildRealLifeQuestions(unitId, dialogues) {
  const questions = [];

  dialogues.forEach((d, idx) => {
    // 1) 문장 번역 (단어 조각 배열)
    if (d.words && d.words.length >= 2) {
      const bank = [...d.words, ...(d.distractors || [])].sort(() => Math.random() - 0.5);
      questions.push({
        id: `${unitId}-tr-${idx}`,
        type: 'translate',
        prompt: '실전 대화 문장을 순서대로 완성하세요',
        character: 'owl',
        sourceText: d.ko,
        speakLang: 'ko-KR',
        answerWords: d.words,
        wordBank: bank,
        meaning: `${d.target} (${d.ko})`,
      });
    }

    // 2) 말하기 문제 (첫 번째·세 번째 문장)
    if (idx === 0 || idx === 2) {
      questions.push({
        id: `${unitId}-sp-${idx}`,
        type: 'speak',
        prompt: '원어민처럼 자연스럽게 말해 보세요',
        character: 'owl',
        targetText: d.target,
        meaning: d.ko,
      });
    }

    // 3) 듣고 쓰기 문제 (두 번째 문장)
    if (idx === 1) {
      const baseAccept = d.target.toLowerCase();
      const noPunct = baseAccept.replace(/[.,!?¿¡。？]/g, '').trim();
      questions.push({
        id: `${unitId}-lt-${idx}`,
        type: 'listen_type',
        prompt: '원어민 발음을 듣고 그대로 입력하세요',
        audioText: d.target,
        acceptedAnswers: Array.from(new Set([baseAccept, noPunct, ...(d.accepted || [])])),
        displayAnswer: d.target,
        meaning: d.ko,
      });
    }
  });

  return questions;
}
