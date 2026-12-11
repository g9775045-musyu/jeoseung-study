import { buildRealLifeQuestions, buildUnitNodes, THEMES } from './helpers';

/**
 * enCourse.js - 영어 6개 섹션 · 12개 실전 대화 유닛 (초급 1~3 · 중급 1~3)
 */
export const EN_COURSE = {
  code: 'en',
  name: '영어',
  speechLang: 'en-US',
  sections: [
    {
      id: 'en-s1',
      level: '초급',
      label: '초급 1 · 카페·식당',
      units: [
        {
          id: 'en-u1',
          sectionLabel: '초급 1 · 유닛 1',
          title: '카페에서 취향대로 주문하기',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: 'Can I get an iced latte, please?', ko: '아이스 라떼 한 잔 주실래요?', tip: '카페에서 가장 자연스러운 주문 표현이에요.' },
            { en: 'Could I have it with oat milk?', ko: '오트 밀크로 바꿀 수 있을까요?', tip: '우유 변경, 덜 달게(less sweet) 등 커스텀에 써요.' },
            { en: 'For here or to go?', ko: '매장에서 드시나요, 포장하시나요?', tip: '포장은 "To go, please."로 답해요.' },
          ],
          nodes: buildUnitNodes('en-u1', '카페 주문', 'completed'),
          questions: buildRealLifeQuestions('en-u1', [
            { target: 'Can I get an iced latte?', ko: '아이스 라떼 한 잔 주실래요?', words: ['Can', 'I', 'get', 'an', 'iced', 'latte'], distractors: ['check', 'milk'] },
            { target: 'For here or to go?', ko: '여기서 드시나요, 포장하시나요?', words: ['For', 'here', 'or', 'to', 'go'], distractors: ['please', 'coffee'] },
            { target: 'Less ice, please.', ko: '얼음은 적게 넣어 주세요.', words: ['Less', 'ice', 'please'], distractors: ['more', 'hot'] },
          ]),
        },
        {
          id: 'en-u2',
          sectionLabel: '초급 1 · 유닛 2',
          title: '식당 예약 · 추천 메뉴 · 계산하기',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: 'A table for two, please.', ko: '두 명 자리 부탁해요.', tip: '식당 입장 시 인원수를 말할 때 써요.' },
            { en: 'What do you recommend here?', ko: '여기 추천 메뉴가 뭔가요?', tip: '현지 맛집에서 실패 없는 필수 질문이에요.' },
            { en: 'Could I have the check, please?', ko: '계산서 좀 주시겠어요?', tip: '영국에서는 bill, 미국에서는 check를 많이 써요.' },
          ],
          nodes: buildUnitNodes('en-u2', '식당 회화', 'active'),
          questions: buildRealLifeQuestions('en-u2', [
            { target: 'A table for two, please.', ko: '두 명 자리 부탁해요.', words: ['A', 'table', 'for', 'two', 'please'], distractors: ['menu', 'three'] },
            { target: 'What do you recommend?', ko: '무엇을 추천하시나요?', words: ['What', 'do', 'you', 'recommend'], distractors: ['eat', 'drink'] },
            { target: 'Could I have the check?', ko: '계산서 좀 주시겠어요?', words: ['Could', 'I', 'have', 'the', 'check'], distractors: ['water', 'fork'] },
          ]),
        },
      ],
    },
    {
      id: 'en-s2',
      level: '초급',
      label: '초급 2 · 일상·약속',
      units: [
        {
          id: 'en-u3',
          sectionLabel: '초급 2 · 유닛 1',
          title: '처음 만난 사람과 스몰토크',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: 'How have you been?', ko: '그동안 어떻게 지냈어요?', tip: '오랜만에 만난 지인에게 건네는 인사예요.' },
            { en: 'What do you do for a living?', ko: '무슨 일을 하세요?', tip: '직업을 정중하게 묻는 표현이에요.' },
            { en: 'It was great talking to you.', ko: '이야기 나눠서 정말 즐거웠어요.', tip: '대화를 기분 좋게 마무리할 때 써요.' },
          ],
          nodes: buildUnitNodes('en-u3', '스몰토크', 'active'),
          questions: buildRealLifeQuestions('en-u3', [
            { target: 'How have you been?', ko: '그동안 어떻게 지냈어요?', words: ['How', 'have', 'you', 'been'], distractors: ['doing', 'today'] },
            { target: 'What do you do?', ko: '무슨 일을 하세요?', words: ['What', 'do', 'you', 'do'], distractors: ['live', 'like'] },
            { target: 'It was great talking to you.', ko: '이야기 나눠서 즐거웠어요.', words: ['It', 'was', 'great', 'talking', 'to', 'you'], distractors: ['meet', 'soon'] },
          ]),
        },
        {
          id: 'en-u4',
          sectionLabel: '초급 2 · 유닛 2',
          title: '주말 약속 잡기와 취미 나누기',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: 'Are you free this weekend?', ko: '이번 주말에 시간 괜찮아요?', tip: '약속을 제안하기 전에 먼저 물어보세요.' },
            { en: "Let's meet around seven.", ko: '7시쯤 만나요.', tip: 'around는 "대략 ~쯤"이라는 부드러운 표현이에요.' },
            { en: 'Sounds good to me!', ko: '저도 좋아요!', tip: '제안에 흔쾌히 찬성할 때 써요.' },
          ],
          nodes: buildUnitNodes('en-u4', '약속·취미', 'active'),
          questions: buildRealLifeQuestions('en-u4', [
            { target: 'Are you free this weekend?', ko: '이번 주말에 시간 있어요?', words: ['Are', 'you', 'free', 'this', 'weekend'], distractors: ['busy', 'today'] },
            { target: 'Sounds good to me.', ko: '저도 좋아요.', words: ['Sounds', 'good', 'to', 'me'], distractors: ['great', 'very'] },
            { target: 'What do you do in your free time?', ko: '여가 시간에 주로 무엇을 해요?', words: ['What', 'do', 'you', 'do', 'in', 'your', 'free', 'time'], distractors: ['hobby'] },
          ]),
        },
      ],
    },
    {
      id: 'en-s3',
      level: '초급',
      label: '초급 3 · 여행·교통',
      units: [
        {
          id: 'en-u5',
          sectionLabel: '초급 3 · 유닛 1',
          title: '공항 입국 심사와 호텔 체크인',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: "I'm here for sightseeing.", ko: '관광하러 왔어요.', tip: '입국 심사 필수 답변이에요.' },
            { en: 'I have a reservation under Kim.', ko: '김 이름으로 예약했어요.', tip: '호텔 프런트 체크인 시 바로 써먹어요.' },
            { en: 'What time is checkout?', ko: '체크아웃은 몇 시인가요?', tip: '조식 시간(breakfast)으로도 응용할 수 있어요.' },
          ],
          nodes: buildUnitNodes('en-u5', '공항·호텔', 'active'),
          questions: buildRealLifeQuestions('en-u5', [
            { target: 'I have a reservation.', ko: '예약했어요.', words: ['I', 'have', 'a', 'reservation'], distractors: ['room', 'key'] },
            { target: 'Here is my passport.', ko: '여기 제 여권입니다.', words: ['Here', 'is', 'my', 'passport'], distractors: ['ticket', 'bag'] },
            { target: 'What time is checkout?', ko: '체크아웃은 몇 시인가요?', words: ['What', 'time', 'is', 'checkout'], distractors: ['hotel', 'now'] },
          ]),
        },
        {
          id: 'en-u6',
          sectionLabel: '초급 3 · 유닛 2',
          title: '길 찾기 · 지하철 · 택시 타기',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: 'How do I get to the station?', ko: '역에 어떻게 가나요?', tip: '가장 정확한 길 묻기 표현이에요.' },
            { en: 'Go straight and turn right.', ko: '직진하다가 오른쪽으로 도세요.', tip: '방향 안내를 알아듣기 위해 꼭 익혀 두세요.' },
            { en: 'Please drop me off here.', ko: '여기서 내려 주세요.', tip: '택시에서 목적지에 도착했을 때 써요.' },
          ],
          nodes: buildUnitNodes('en-u6', '길 찾기·교통', 'active'),
          questions: buildRealLifeQuestions('en-u6', [
            { target: 'How do I get to the station?', ko: '역에 어떻게 가나요?', words: ['How', 'do', 'I', 'get', 'to', 'the', 'station'], distractors: ['bus'] },
            { target: 'Go straight and turn right.', ko: '직진해서 오른쪽으로 도세요.', words: ['Go', 'straight', 'and', 'turn', 'right'], distractors: ['left'] },
            { target: 'Please drop me off here.', ko: '여기서 내려 주세요.', words: ['Please', 'drop', 'me', 'off', 'here'], distractors: ['stop', 'taxi'] },
          ]),
        },
      ],
    },
    {
      id: 'en-s4',
      level: '중급',
      label: '중급 1 · 쇼핑·생활',
      units: [
        {
          id: 'en-u7',
          sectionLabel: '중급 1 · 유닛 1',
          title: '쇼핑몰 사이즈 · 교환 · 환불 요청',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: 'Can I try this on?', ko: '이거 입어 봐도 될까요?', tip: '옷가게 피팅룸 요청 필수 표현이에요.' },
            { en: 'Do you have this in a medium?', ko: '이거 미디엄 사이즈 있나요?', tip: '원하는 사이즈나 색상을 물어볼 때 써요.' },
            { en: 'Could I get a refund for this?', ko: '이거 환불받을 수 있을까요?', tip: '영수증(receipt)과 함께 요청할 때 써요.' },
          ],
          nodes: buildUnitNodes('en-u7', '쇼핑·환불', 'active'),
          questions: buildRealLifeQuestions('en-u7', [
            { target: 'Can I try this on?', ko: '이거 입어 봐도 될까요?', words: ['Can', 'I', 'try', 'this', 'on'], distractors: ['buy', 'size'] },
            { target: 'Can I pay by card?', ko: '카드로 결제할 수 있나요?', words: ['Can', 'I', 'pay', 'by', 'card'], distractors: ['cash', 'bill'] },
            { target: 'Could I get a refund?', ko: '환불받을 수 있을까요?', words: ['Could', 'I', 'get', 'a', 'refund'], distractors: ['receipt', 'bag'] },
          ]),
        },
        {
          id: 'en-u8',
          sectionLabel: '중급 1 · 유닛 2',
          title: '병원·약국에서 증상과 복용법 말하기',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: 'I have a sore throat and a mild fever.', ko: '목이 따갑고 미열이 있어요.', tip: '병원에서 구체적인 증상을 설명할 때 써요.' },
            { en: 'How often should I take this?', ko: '이 약은 얼마나 자주 먹어야 하나요?', tip: '약국에서 복용법을 확인할 때 필수예요.' },
            { en: 'Are there any side effects?', ko: '부작용이 있나요?', tip: '졸음(drowsiness) 등 주의사항을 확인할 때 써요.' },
          ],
          nodes: buildUnitNodes('en-u8', '병원·약국', 'active'),
          questions: buildRealLifeQuestions('en-u8', [
            { target: 'I have a sore throat.', ko: '목이 따갑고 아파요.', words: ['I', 'have', 'a', 'sore', 'throat'], distractors: ['cold', 'pill'] },
            { target: 'How often should I take this?', ko: '이 약은 얼마나 자주 먹어야 하나요?', words: ['How', 'often', 'should', 'I', 'take', 'this'], distractors: ['day'] },
            { target: 'Are there any side effects?', ko: '부작용이 있나요?', words: ['Are', 'there', 'any', 'side', 'effects'], distractors: ['pain'] },
          ]),
        },
      ],
    },
    {
      id: 'en-s5',
      level: '중급',
      label: '중급 2 · 직장·업무',
      units: [
        {
          id: 'en-u9',
          sectionLabel: '중급 2 · 유닛 1',
          title: '회의 일정 조율과 업무 회신',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: 'Could we reschedule the meeting?', ko: '회의 일정을 다시 잡을 수 있을까요?', tip: '실무에서 가장 자주 쓰는 일정 변경 표현이에요.' },
            { en: "I'll get back to you by tomorrow.", ko: '내일까지 회신드리겠습니다.', tip: '확인이 필요할 때 쓰는 프로페셔널한 표현이에요.' },
            { en: 'Thank you for the quick reply.', ko: '빠른 회신 감사합니다.', tip: '업무 이메일이나 메신저에서 매일 쓰는 문장이에요.' },
          ],
          nodes: buildUnitNodes('en-u9', '회의·일정', 'active'),
          questions: buildRealLifeQuestions('en-u9', [
            { target: 'Could we reschedule the meeting?', ko: '회의 일정을 다시 잡을 수 있을까요?', words: ['Could', 'we', 'reschedule', 'the', 'meeting'], distractors: ['file', 'today'] },
            { target: 'Thank you for the quick reply.', ko: '빠른 회신 감사합니다.', words: ['Thank', 'you', 'for', 'the', 'quick', 'reply'], distractors: ['email'] },
            { target: 'Let me check my schedule.', ko: '제 일정을 확인해 볼게요.', words: ['Let', 'me', 'check', 'my', 'schedule'], distractors: ['time', 'now'] },
          ]),
        },
        {
          id: 'en-u10',
          sectionLabel: '중급 2 · 유닛 2',
          title: '문제 상황 설명과 정중한 요청',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: 'There seems to be a mistake.', ko: '착오가 있는 것 같아요.', tip: '상대를 탓하지 않고 부드럽게 문제를 짚는 표현이에요.' },
            { en: 'Could you look into this issue?', ko: '이 문제를 확인해 주실 수 있을까요?', tip: 'look into는 "조사하다/살펴보다"라는 핵심 구동사예요.' },
            { en: 'I really appreciate your help.', ko: '도와주셔서 정말 감사드립니다.', tip: 'thank you보다 한 단계 더 격식 있는 감사 표현이에요.' },
          ],
          nodes: buildUnitNodes('en-u10', '업무 문제 해결', 'active'),
          questions: buildRealLifeQuestions('en-u10', [
            { target: 'There seems to be a mistake.', ko: '착오가 있는 것 같아요.', words: ['There', 'seems', 'to', 'be', 'a', 'mistake'], distractors: ['problem'] },
            { target: 'I really appreciate your help.', ko: '도와주셔서 정말 감사드립니다.', words: ['I', 'really', 'appreciate', 'your', 'help'], distractors: ['thanks'] },
            { target: 'Could you double check this?', ko: '이것을 다시 한 번 확인해 주시겠어요?', words: ['Could', 'you', 'double', 'check', 'this'], distractors: ['send'] },
          ]),
        },
      ],
    },
    {
      id: 'en-s6',
      level: '중급',
      label: '중급 3 · 토론·감정',
      units: [
        {
          id: 'en-u11',
          sectionLabel: '중급 3 · 유닛 1',
          title: '내 의견 제시 · 공감 · 정중한 반대',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: 'I totally agree with you.', ko: '전적으로 동의해요.', tip: '강한 공감을 표현할 때 써요.' },
            { en: 'That makes a lot of sense.', ko: '정말 일리가 있네요.', tip: '대화 중 최고의 리액션이에요.' },
            { en: 'I see your point, however...', ko: '무슨 말씀인지 이해하지만...', tip: '상대를 존중하며 다른 의견을 꺼낼 때 써요.' },
          ],
          nodes: buildUnitNodes('en-u11', '의견·토론', 'active'),
          questions: buildRealLifeQuestions('en-u11', [
            { target: 'I totally agree with you.', ko: '전적으로 동의해요.', words: ['I', 'totally', 'agree', 'with', 'you'], distractors: ['think', 'very'] },
            { target: 'That makes a lot of sense.', ko: '정말 일리가 있네요.', words: ['That', 'makes', 'a', 'lot', 'of', 'sense'], distractors: ['good'] },
            { target: 'From my point of view.', ko: '제 관점에서 보면요.', words: ['From', 'my', 'point', 'of', 'view'], distractors: ['idea'] },
          ]),
        },
        {
          id: 'en-u12',
          sectionLabel: '중급 3 · 유닛 2',
          title: '감정 표현과 미래 계획 이야기하기',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: "I'm really looking forward to it.", ko: '정말 기대하고 있어요.', tip: '앞으로 있을 즐거운 일을 말할 때 원어민이 가장 많이 써요.' },
            { en: 'To be honest, I felt nervous.', ko: '솔직히 말하면, 좀 긴장했어요.', tip: '솔직한 속마음을 꺼낼 때 To be honest를 붙이세요.' },
            { en: 'I plan to travel abroad next year.', ko: '내년에 해외여행을 갈 계획이에요.', tip: 'plan to + 동사원형으로 계획을 자연스럽게 말해요.' },
          ],
          nodes: buildUnitNodes('en-u12', '감정·미래 계획', 'active'),
          questions: buildRealLifeQuestions('en-u12', [
            { target: 'I am looking forward to it.', ko: '그것을 정말 기대하고 있어요.', words: ['I', 'am', 'looking', 'forward', 'to', 'it'], distractors: ['happy'] },
            { target: 'To be honest, I am tired.', ko: '솔직히 말하면 좀 피곤해요.', words: ['To', 'be', 'honest', 'I', 'am', 'tired'], distractors: ['very'] },
            { target: 'I plan to travel next year.', ko: '내년에 여행할 계획이에요.', words: ['I', 'plan', 'to', 'travel', 'next', 'year'], distractors: ['month'] },
          ]),
        },
      ],
    },
    {
      id: 'en-s7',
      level: '고급',
      label: '고급 1 · 시사·협상',
      units: [
        {
          id: 'en-u13',
          sectionLabel: '고급 1 · 유닛 1',
          title: '뉴스 · 시사 이슈와 논리적 분석',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: 'In the long run, it will benefit everyone.', ko: '장기적으로 보면 모두에게 이익이 될 거예요.', tip: 'In the long run(장기적으로)은 고급 토론의 필수 표현이에요.' },
            { en: 'There are both pros and cons to consider.', ko: '고려해야 할 장점과 단점이 모두 있어요.', tip: '균형 잡힌 시각을 보여줄 때 아주 유용해요.' },
            { en: 'It raises an important question.', ko: '그것은 중요한 질문을 던져 줍니다.', tip: '시사·기사 내용을 요약하며 의견을 이어갈 때 써요.' },
          ],
          nodes: buildUnitNodes('en-u13', '시사·이슈 토론', 'active'),
          questions: buildRealLifeQuestions('en-u13', [
            { target: 'In the long run, it helps.', ko: '장기적으로 보면 도움이 돼요.', words: ['In', 'the', 'long', 'run', 'it', 'helps'], distractors: ['short'] },
            { target: 'We must consider the pros and cons.', ko: '장단점을 모두 고려해야 해요.', words: ['We', 'must', 'consider', 'the', 'pros', 'and', 'cons'], distractors: ['time'] },
            { target: 'It raises an important question.', ko: '그것은 중요한 질문을 제기해요.', words: ['It', 'raises', 'an', 'important', 'question'], distractors: ['answer'] },
          ]),
        },
        {
          id: 'en-u14',
          sectionLabel: '고급 1 · 유닛 2',
          title: '비즈니스 프레젠테이션과 협상 전략',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: 'Let me walk you through the main points.', ko: '핵심 사항을 차근차근 설명해 드리겠습니다.', tip: '발표 시작 시 가장 세련된 원어민 표현이에요.' },
            { en: 'Could we meet halfway on the price?', ko: '가격을 서로 중간 선에서 절충할 수 있을까요?', tip: 'meet halfway = 서로 양보해 타협하다.' },
          ],
          nodes: buildUnitNodes('en-u14', '발표·협상', 'active'),
          questions: buildRealLifeQuestions('en-u14', [
            { target: 'Let me walk you through this.', ko: '이것을 차근차근 설명해 드릴게요.', words: ['Let', 'me', 'walk', 'you', 'through', 'this'], distractors: ['talk'] },
            { target: 'Can we meet halfway?', ko: '서로 중간에서 타협할 수 있을까요?', words: ['Can', 'we', 'meet', 'halfway'], distractors: ['always'] },
            { target: 'We reached a mutual agreement.', ko: '우리는 상호 합의에 도달했어요.', words: ['We', 'reached', 'a', 'mutual', 'agreement'], distractors: ['price'] },
          ]),
        },
      ],
    },
    {
      id: 'en-s8',
      level: '고급',
      label: '고급 2 · 관용·뉘앙스',
      units: [
        {
          id: 'en-u15',
          sectionLabel: '고급 2 · 유닛 1',
          title: '원어민이 매일 쓰는 필수 관용표현',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: 'It is a piece of cake.', ko: '그건 식은 죽 먹기예요.', tip: '아주 쉬운 일을 유쾌하게 말할 때 써요.' },
            { en: 'Let us call it a day.', ko: '오늘은 이만 마무리합시다.', tip: '업무나 공부를 끝낼 때 원어민이 매일 쓰는 표현이에요.' },
            { en: 'Better late than never.', ko: '안 하는 것보다 늦더라도 하는 게 낫죠.', tip: '격려와 위로에 최고인 영어 속담이에요.' },
          ],
          nodes: buildUnitNodes('en-u15', '원어민 관용표현', 'active'),
          questions: buildRealLifeQuestions('en-u15', [
            { target: 'Let us call it a day.', ko: '오늘은 이만 마무리합시다.', words: ['Let', 'us', 'call', 'it', 'a', 'day'], distractors: ['night'] },
            { target: 'Better late than never.', ko: '늦더라도 안 하는 것보다 낫다.', words: ['Better', 'late', 'than', 'never'], distractors: ['early'] },
            { target: 'It was a piece of cake.', ko: '그건 식은 죽 먹기였어요.', words: ['It', 'was', 'a', 'piece', 'of', 'cake'], distractors: ['bread'] },
          ]),
        },
        {
          id: 'en-u16',
          sectionLabel: '고급 2 · 유닛 2',
          title: '깊이 있는 대화와 문화적 뉘앙스',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: 'I could not agree with you more.', ko: '당신 말에 100% 동감합니다.', tip: '부정어+비교급으로 최상급 동의를 표현하는 고급 어법이에요.' },
            { en: 'It goes without saying.', ko: '그건 두말할 필요도 없죠.', tip: '당연한 사실을 세련되게 강조할 때 써요.' },
          ],
          nodes: buildUnitNodes('en-u16', '심화 뉘앙스', 'active'),
          questions: buildRealLifeQuestions('en-u16', [
            { target: 'I could not agree more.', ko: '더 이상 동의할 수 없을 만큼 동감해요.', words: ['I', 'could', 'not', 'agree', 'more'], distractors: ['less'] },
            { target: 'It goes without saying.', ko: '그건 두말할 필요도 없어요.', words: ['It', 'goes', 'without', 'saying'], distractors: ['talking'] },
            { target: 'Take your time, no rush.', ko: '천천히 하세요, 서두를 필요 없어요.', words: ['Take', 'your', 'time', 'no', 'rush'], distractors: ['fast'] },
          ]),
        },
      ],
    },
  ],
};
