/**
 * lessonData.js
 * - 7~11단계 요구사항에 맞춘 10문제 구성입니다.
 * - 4가지 문제 유형:
 *   1) 'image_choice' : 그림 고르기 (2×2 카드)
 *   2) 'translate'    : 문장 번역 (캐릭터 + 말풍선 + 단어 조각 8개)
 *   3) 'speak'        : 말하기 (점선 영어 문장 + 5개 파형 막대)
 *   4) 'listen_type'  : 듣고 쓰기 (스피커 + 거북이 느리게 + 입력 칸)
 */

export const LESSON_QUESTIONS = [
  {
    id: 'q1',
    type: 'image_choice',
    prompt: '다음 중 어느 것이 "유리컵"인가요?',
    meaning: 'glass = 유리컵',
    correctId: 'glass',
    options: [
      { id: 'glass', label: '유리컵', en: 'glass', emoji: '🥛' },
      { id: 'coffee', label: '커피', en: 'coffee', emoji: '☕' },
      { id: 'tea', label: '차', en: 'tea', emoji: '🍵' },
      { id: 'bread', label: '빵', en: 'bread', emoji: '🥐' },
    ],
  },
  {
    id: 'q2',
    type: 'translate',
    prompt: '다음 문장을 번역하세요',
    character: 'owl',
    sourceText: '나는 샐러드를 원해요',
    speakLang: 'ko-KR',
    answerWords: ['I', 'want', 'a', 'salad'],
    wordBank: ['I', 'coffee', 'want', 'you', 'a', 'tea', 'salad', 'please'],
    meaning: '나는 샐러드를 원해요',
  },
  {
    id: 'q3',
    type: 'speak',
    prompt: '다음 문장을 말해보세요',
    character: 'bear',
    targetText: 'Hello!',
    meaning: '안녕하세요!',
  },
  {
    id: 'q4',
    type: 'listen_type',
    prompt: '들리는 내용을 입력하세요',
    audioText: 'Coffee please',
    acceptedAnswers: ['coffee please', 'coffee, please', 'coffee, please.'],
    displayAnswer: 'Coffee, please.',
    meaning: '커피 주세요.',
  },
  {
    id: 'q5',
    type: 'image_choice',
    prompt: '다음 중 어느 것이 "커피"인가요?',
    meaning: 'coffee = 커피',
    correctId: 'coffee',
    options: [
      { id: 'water', label: '물', en: 'water', emoji: '💧' },
      { id: 'coffee', label: '커피', en: 'coffee', emoji: '☕' },
      { id: 'cake', label: '케이크', en: 'cake', emoji: '🍰' },
      { id: 'milk', label: '우유', en: 'milk', emoji: '🍼' },
    ],
  },
  {
    id: 'q6',
    type: 'translate',
    prompt: '다음 문장을 번역하세요',
    character: 'lily',
    sourceText: '물 한 잔 주세요',
    speakLang: 'ko-KR',
    answerWords: ['Water', 'please'],
    wordBank: ['Water', 'salad', 'milk', 'please', 'hello', 'bread', 'I', 'want'],
    meaning: '물 한 잔 주세요.',
  },
  {
    id: 'q7',
    type: 'speak',
    prompt: '다음 문장을 말해보세요',
    character: 'owl',
    targetText: 'Thank you!',
    meaning: '감사합니다!',
  },
  {
    id: 'q8',
    type: 'listen_type',
    prompt: '들리는 내용을 입력하세요',
    audioText: 'Hello',
    acceptedAnswers: ['hello', 'hello!'],
    displayAnswer: 'Hello!',
    meaning: '안녕하세요!',
  },
  {
    id: 'q9',
    type: 'translate',
    prompt: '다음 문장을 번역하세요',
    character: 'bear',
    sourceText: '커피와 우유',
    speakLang: 'ko-KR',
    answerWords: ['Coffee', 'and', 'milk'],
    wordBank: ['Coffee', 'tea', 'and', 'water', 'milk', 'salad', 'a', 'glass'],
    meaning: '커피와 우유',
  },
  {
    id: 'q10',
    type: 'image_choice',
    prompt: '다음 중 어느 것이 "샐러드"인가요?',
    meaning: 'salad = 샐러드',
    correctId: 'salad',
    options: [
      { id: 'juice', label: '주스', en: 'juice', emoji: '🧃' },
      { id: 'soup', label: '수프', en: 'soup', emoji: '🥣' },
      { id: 'salad', label: '샐러드', en: 'salad', emoji: '🥗' },
      { id: 'apple', label: '사과', en: 'apple', emoji: '🍎' },
    ],
  },
];

// 12단계: 맞았을 때 랜덤으로 보여주는 칭찬 문구 4종
export const PRAISE_MESSAGES = ['참 잘했어요!', '아주 좋아요!', '훌륭해요!', '정답!'];
