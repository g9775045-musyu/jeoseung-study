/**
 * courseData.js
 * - 학습 경로(5단계)에 표시되는 단원(유닛 1~3)과 레슨 칸, 공책 핵심 표현 정리 데이터입니다.
 * - 단원이 바뀔 때마다 머리 색이 초록(#58cc02) → 보라(#ce82ff) → 파랑(#1cb0f6)으로 바뀝니다.
 */

export const COURSES = [
  { code: 'en', name: '영어', learners: '초급 · 중급 · 고급 (8개 섹션 · 16유닛)' },
  { code: 'jp', name: '일본어', learners: '초급 · 중급 · 고급 (8개 섹션 · 16유닛)' },
  { code: 'es', name: '스페인어', learners: '초급 · 중급 · 고급 (8개 섹션 · 16유닛)' },
  { code: 'cn', name: '중국어', learners: '초급 · 중급 · 고급 (8개 섹션 · 16유닛)' },
];

export const UNITS = [
  {
    id: 'unit-1',
    sectionLabel: '섹션 1, 유닛 1',
    title: '카페에서 주문하기',
    theme: {
      main: '#58cc02',
      shadow: '#58a700',
      light: '#d7ffb8',
    },
    character: 'owl',
    guidebook: [
      { en: 'Coffee, please.', ko: '커피 주세요.', tip: '정중하게 주문할 때 문장 끝에 please를 붙여요.' },
      { en: 'I want a salad.', ko: '나는 샐러드를 원해요.', tip: 'I want + 명사 형태로 원하는 것을 말해요.' },
      { en: 'A glass of water', ko: '물 한 잔', tip: '유리컵(glass)에 담긴 음료를 말할 때 써요.' },
      { en: 'Hello! Thank you.', ko: '안녕하세요! 감사합니다.', tip: '가장 기본적인 인사와 감사 표현이에요.' },
    ],
    nodes: [
      {
        id: 'u1-n1',
        type: 'lesson',
        status: 'completed', // 완료(초록 + 흰 체크)
        title: '기본 인사 배우기',
        lessonProgress: '레슨 4 / 4',
        xp: 5,
      },
      {
        id: 'u1-n2',
        type: 'lesson',
        status: 'active', // 지금 할 칸(초록 + 흰 별 + 바깥 고리 + "시작" 말풍선)
        title: '카페에서 주문하기',
        lessonProgress: '레슨 1 / 4',
        xp: 10,
      },
      {
        id: 'u1-n3',
        type: 'chest', // 중간 보물 상자 칸
        status: 'available',
        title: '보물 상자',
        rewardGems: 25,
      },
      {
        id: 'u1-n4',
        type: 'practice', // 복습 칸(아령 아이콘)
        status: 'locked',
        title: '음식 단어 복습하기',
        lessonProgress: '레슨 0 / 2',
        xp: 10,
      },
      {
        id: 'u1-n5',
        type: 'trophy', // 단원 끝 트로피
        status: 'locked',
        title: '유닛 1 마스터 트로피',
        lessonProgress: '최종 점검',
        xp: 20,
      },
    ],
  },
  {
    id: 'unit-2',
    sectionLabel: '섹션 1, 유닛 2',
    title: '자기소개와 인사',
    theme: {
      main: '#ce82ff',
      shadow: '#a568cc',
      light: '#f3e5ff',
    },
    character: 'lily',
    guidebook: [
      { en: 'Nice to meet you.', ko: '만나서 반가워요.', tip: '처음 만난 사람에게 건네는 기본 인사예요.' },
      { en: 'My name is Mina.', ko: '제 이름은 미나예요.', tip: '자기 이름을 소개할 때 사용해요.' },
      { en: 'Where are you from?', ko: '어디에서 오셨나요?', tip: '출신 나라나 도시를 물을 때 써요.' },
    ],
    nodes: [
      {
        id: 'u2-n1',
        type: 'lesson',
        status: 'locked',
        title: '이름 묻고 답하기',
        lessonProgress: '레슨 0 / 4',
        xp: 10,
      },
      {
        id: 'u2-n2',
        type: 'lesson',
        status: 'locked',
        title: '출신 나라 말하기',
        lessonProgress: '레슨 0 / 4',
        xp: 10,
      },
      {
        id: 'u2-n3',
        type: 'chest',
        status: 'locked',
        title: '보물 상자',
        rewardGems: 30,
      },
      {
        id: 'u2-n4',
        type: 'trophy',
        status: 'locked',
        title: '유닛 2 마스터 트로피',
        lessonProgress: '최종 점검',
        xp: 20,
      },
    ],
  },
  {
    id: 'unit-3',
    sectionLabel: '섹션 1, 유닛 3',
    title: '길 찾기와 여행',
    theme: {
      main: '#1cb0f6',
      shadow: '#1899d6',
      light: '#ddf4ff',
    },
    character: 'bear',
    guidebook: [
      { en: 'Where is the station?', ko: '역이 어디에 있나요?', tip: '장소를 물을 때 Where is ~? 를 써요.' },
      { en: 'Turn left here.', ko: '여기서 왼쪽으로 도세요.', tip: '방향을 안내할 때 사용하는 표현이에요.' },
    ],
    nodes: [
      {
        id: 'u3-n1',
        type: 'lesson',
        status: 'locked',
        title: '교통수단 말하기',
        lessonProgress: '레슨 0 / 4',
        xp: 10,
      },
      {
        id: 'u3-n2',
        type: 'practice',
        status: 'locked',
        title: '여행 표현 복습',
        lessonProgress: '레슨 0 / 2',
        xp: 10,
      },
      {
        id: 'u3-n3',
        type: 'trophy',
        status: 'locked',
        title: '유닛 3 마스터 트로피',
        lessonProgress: '최종 점검',
        xp: 25,
      },
    ],
  },
];
