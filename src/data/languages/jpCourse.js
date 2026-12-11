import { buildRealLifeQuestions, buildUnitNodes, THEMES } from './helpers';

/**
 * jpCourse.js - 일본어 6개 섹션 · 12개 실전 대화 유닛 (초급 1~3 · 중급 1~3)
 */
export const JP_COURSE = {
  code: 'jp',
  name: '일본어',
  speechLang: 'ja-JP',
  sections: [
    {
      id: 'jp-s1',
      level: '초급',
      label: '초급 1 · 카페·식당',
      units: [
        {
          id: 'jp-u1',
          sectionLabel: '초급 1 · 유닛 1',
          title: '도쿄 카페 주문과 포장 요청',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: 'アイスコーヒーをください', speak: 'アイスコーヒーをください', ko: '아이스 커피 주세요', tip: '메뉴 뒤에 をください를 붙이면 완벽한 주문이에요.' },
            { en: '持ち帰りでお願いします', speak: '持ち帰りでお願いします', ko: '포장으로 부탁드립니다', tip: '테이크아웃할 때 꼭 쓰는 표현이에요.' },
            { en: 'おすすめは何ですか', speak: 'おすすめは何ですか', ko: '추천 메뉴가 뭔가요?', tip: '카페나 맛집에서 점원에게 물어보세요.' },
          ],
          nodes: buildUnitNodes('jp-u1', '도쿄 카페 주문', 'completed'),
          questions: buildRealLifeQuestions('jp-u1', [
            { target: 'コーヒーをください', ko: '커피 주세요', words: ['コーヒー', 'を', 'ください'], distractors: ['みず', 'です'], accepted: ['koohii wo kudasai', 'coffee'] },
            { target: '持ち帰りでお願いします', ko: '포장으로 부탁합니다', words: ['持ち帰り', 'で', 'お願いします'], distractors: ['店内', 'ください'], accepted: ['mochikaeri de onegaishimasu'] },
            { target: 'おすすめは何ですか', ko: '추천 메뉴가 뭔가요?', words: ['おすすめ', 'は', '何', 'ですか'], distractors: ['いくら', 'これ'] },
          ]),
        },
        {
          id: 'jp-u2',
          sectionLabel: '초급 1 · 유닛 2',
          title: '식당 자리 안내 · 물 요청 · 계산하기',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: '二人です (후타리데스)', speak: '二人です', ko: '두 명입니다', tip: '1명은 一人(히토리), 2명은 二人(후타리)라고 해요.' },
            { en: 'お水をお願いします', speak: 'お水をお願いします', ko: '물 좀 부탁드려요', tip: 'おみず를 붙이면 훨씬 공손해요.' },
            { en: 'お会計お願いします', speak: 'お会計お願いします', ko: '계산 부탁드려요', tip: '식사를 마치고 계산할 때 필수 표현이에요.' },
          ],
          nodes: buildUnitNodes('jp-u2', '식당 회화', 'active'),
          questions: buildRealLifeQuestions('jp-u2', [
            { target: 'お水をお願いします', ko: '물 좀 부탁드려요', words: ['お水', 'を', 'お願いします'], distractors: ['お茶', 'です'] },
            { target: 'お会計お願いします', ko: '계산 부탁드려요', words: ['お会計', 'お願いします'], distractors: ['ください', 'いくら'], accepted: ['okaikei onegaishimasu'] },
            { target: 'とても美味しかったです', ko: '정말 맛있었어요', words: ['とても', '美味しかった', 'です'], distractors: ['辛い', '甘い'] },
          ]),
        },
      ],
    },
    {
      id: 'jp-s2',
      level: '초급',
      label: '초급 2 · 일상·약속',
      units: [
        {
          id: 'jp-u3',
          sectionLabel: '초급 2 · 유닛 1',
          title: '자연스러운 자기소개와 안부 인사',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: 'はじめまして (하지메마시테)', speak: 'はじめまして', ko: '처음 뵙겠습니다', tip: '첫인사의 시작 표현이에요.' },
            { en: 'お元気ですか (오겡키데스카)', speak: 'お元気ですか', ko: '잘 지내시나요?', tip: '오랜만에 만난 사람에게 안부를 물을 때 써요.' },
            { en: '韓国から来ました', speak: '韓国から来ました', ko: '한국에서 왔습니다', tip: '출신지를 자연스럽게 소개할 때 써요.' },
          ],
          nodes: buildUnitNodes('jp-u3', '자기소개·안부', 'active'),
          questions: buildRealLifeQuestions('jp-u3', [
            { target: '韓国から来ました', ko: '한국에서 왔어요', words: ['韓国', 'から', '来ました'], distractors: ['日本', '行きます'] },
            { target: 'お元気ですか', ko: '잘 지내시나요?', words: ['お元気', 'ですか'], distractors: ['ありがとう', 'はい'], accepted: ['ogenki desuka'] },
            { target: 'よろしくお願いします', ko: '잘 부탁드립니다', words: ['よろしく', 'お願いします'], distractors: ['すみません'] },
          ]),
        },
        {
          id: 'jp-u4',
          sectionLabel: '초급 2 · 유닛 2',
          title: '주말 약속 잡기와 취미 이야기',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: '週末は暇ですか', speak: '週末は暇ですか', ko: '주말에 시간 있으세요?', tip: '가까운 사이에서 약속을 잡을 때 써요.' },
            { en: '七時に会いましょう', speak: '七時に会いましょう', ko: '7시에 만나요', tip: '~ましょう는 "~합시다"라는 제안 표현이에요.' },
            { en: 'いいですね！', speak: 'いいですね', ko: '좋아요!', tip: '상대 제안에 기분 좋게 동의할 때 써요.' },
          ],
          nodes: buildUnitNodes('jp-u4', '약속·취미', 'active'),
          questions: buildRealLifeQuestions('jp-u4', [
            { target: '七時に会いましょう', ko: '7시에 만나요', words: ['七時', 'に', '会いましょう'], distractors: ['八時', 'で'] },
            { target: 'いいですね', ko: '좋아요', words: ['いい', 'ですね'], distractors: ['だめ', 'はい'], accepted: ['iidesune'] },
            { target: '趣味は旅行です', ko: '취미는 여행이에요', words: ['趣味', 'は', '旅行', 'です'], distractors: ['映画', '音楽'] },
          ]),
        },
      ],
    },
    {
      id: 'jp-s3',
      level: '초급',
      label: '초급 3 · 여행·교통',
      units: [
        {
          id: 'jp-u5',
          sectionLabel: '초급 3 · 유닛 1',
          title: '호텔 체크인과 짐 보관 부탁하기',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: 'チェックインお願いします', speak: 'チェックインお願いします', ko: '체크인 부탁합니다', tip: '호텔 프런트 첫마디예요.' },
            { en: '荷物を預けられますか', speak: '荷物を預けられますか', ko: '짐을 맡길 수 있나요?', tip: '체크인 전후로 짐 보관을 요청할 때 정말 유용해요.' },
            { en: 'Wi-Fiのパスワードは何ですか', speak: 'Wi-Fiのパスワードは何ですか', ko: '와이파이 비밀번호가 뭔가요?', tip: '숙소에서 꼭 묻게 되는 실전 표현이에요.' },
          ],
          nodes: buildUnitNodes('jp-u5', '호텔 체크인', 'active'),
          questions: buildRealLifeQuestions('jp-u5', [
            { target: 'チェックインお願いします', ko: '체크인 부탁합니다', words: ['チェックイン', 'お願いします'], distractors: ['予約', 'ホテル'] },
            { target: '荷物を預けられますか', ko: '짐을 맡길 수 있나요?', words: ['荷物', 'を', '預けられますか'], distractors: ['部屋', '鍵'], accepted: ['nimotsu wo azukeraremasuka'] },
            { target: '朝食は何時からですか', ko: '조식은 몇 시부터인가요?', words: ['朝食', 'は', '何時', 'から', 'ですか'], distractors: ['夕食'] },
          ]),
        },
        {
          id: 'jp-u6',
          sectionLabel: '초급 3 · 유닛 2',
          title: '지하철 길 찾기와 환승 묻기',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: '駅はどこですか', speak: '駅はどこですか', ko: '역은 어디인가요?', tip: '장소 + はどこですか 패턴을 꼭 익히세요.' },
            { en: 'まっすぐ行って右です', speak: 'まっすぐ行って右です', ko: '직진해서 오른쪽이에요', tip: '길 안내를 알아듣는 핵심 단어예요.' },
            { en: 'ここで降ります', speak: 'ここで降ります', ko: '여기서 내립니다', tip: '버스나 택시에서 내릴 때 써요.' },
          ],
          nodes: buildUnitNodes('jp-u6', '길 찾기·교통', 'active'),
          questions: buildRealLifeQuestions('jp-u6', [
            { target: '駅はどこですか', ko: '역은 어디인가요?', words: ['駅', 'は', 'どこ', 'ですか'], distractors: ['ホテル', 'いくら'] },
            { target: 'すみません', ko: '실례합니다', words: ['すみ', 'ません'], distractors: ['ありがとう'], accepted: ['sumimasen'] },
            { target: 'ここで降ります', ko: '여기서 내립니다', words: ['ここ', 'で', '降ります'], distractors: ['乗ります', '駅'] },
          ]),
        },
      ],
    },
    {
      id: 'jp-s4',
      level: '중급',
      label: '중급 1 · 쇼핑·생활',
      units: [
        {
          id: 'jp-u7',
          sectionLabel: '중급 1 · 유닛 1',
          title: '편의점 · 쇼핑몰 결제와 면세 요청',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: '袋はいりません', speak: '袋はいりません', ko: '봉투는 필요 없어요', tip: '편의점 필수 회화예요.' },
            { en: 'カードで払えますか', speak: 'カードで払えますか', ko: '카드로 결제할 수 있나요?', tip: '결제 수단을 확인할 때 써요.' },
            { en: '免税できますか', speak: '免税できますか', ko: '면세 가능한가요?', tip: '일본 쇼핑 시 여권과 함께 꼭 써먹는 표현이에요.' },
          ],
          nodes: buildUnitNodes('jp-u7', '쇼핑·면세', 'active'),
          questions: buildRealLifeQuestions('jp-u7', [
            { target: '袋はいりません', ko: '봉투는 필요 없어요', words: ['袋', 'は', 'いりません'], distractors: ['ください', 'カード'] },
            { target: 'カードで払えますか', ko: '카드로 결제할 수 있나요?', words: ['カード', 'で', '払えますか'], distractors: ['現金'], accepted: ['kaado de haraemasuka'] },
            { target: '試着してもいいですか', ko: '입어 봐도 될까요?', words: ['試着', 'しても', 'いいですか'], distractors: ['免税'] },
          ]),
        },
        {
          id: 'jp-u8',
          sectionLabel: '중급 1 · 유닛 2',
          title: '약국에서 증상 설명하고 약 사기',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: '喉が痛いです', speak: '喉が痛いです', ko: '목이 아파요', tip: '부위 + が痛いです 로 모든 통증을 말할 수 있어요.' },
            { en: '風邪薬をください', speak: '風邪薬をください', ko: '감기약 주세요', tip: '드럭스토어에서 약사에게 요청할 때 써요.' },
            { en: '一日何回飲みますか', speak: '一日何回飲みますか', ko: '하루에 몇 번 먹나요?', tip: '일본어에서는 약을 "마신다(飲みます)"라고 표현해요.' },
          ],
          nodes: buildUnitNodes('jp-u8', '약국·증상', 'active'),
          questions: buildRealLifeQuestions('jp-u8', [
            { target: '喉が痛いです', ko: '목이 아파요', words: ['喉', 'が', '痛いです'], distractors: ['頭', '薬'] },
            { target: '風邪薬をください', ko: '감기약 주세요', words: ['風邪薬', 'を', 'ください'], distractors: ['水'], accepted: ['kazegusuri wo kudasai'] },
            { target: '頭が少し痛いです', ko: '머리가 조금 아파요', words: ['頭', 'が', '少し', '痛いです'], distractors: ['たくさん'] },
          ]),
        },
      ],
    },
    {
      id: 'jp-s5',
      level: '중급',
      label: '중급 2 · 직장·업무',
      units: [
        {
          id: 'jp-u9',
          sectionLabel: '중급 2 · 유닛 1',
          title: '정중한 부탁과 다시 물어보기',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: 'もう一度お願いします', speak: 'もう一度お願いします', ko: '한 번 더 부탁드립니다', tip: '못 들었을 때 정중하게 요청하는 필수 표현이에요.' },
            { en: 'ゆっくり話していただけますか', speak: 'ゆっくり話していただけますか', ko: '천천히 말씀해 주시겠어요?', tip: '일본인과 실제 대화할 때 가장 큰 도움이 돼요.' },
            { en: '確認してご連絡します', speak: '確認してご連絡します', ko: '확인 후 연락드리겠습니다', tip: '비즈니스 회신 기본 표현이에요.' },
          ],
          nodes: buildUnitNodes('jp-u9', '정중한 부탁', 'active'),
          questions: buildRealLifeQuestions('jp-u9', [
            { target: 'もう一度お願いします', ko: '한 번 더 부탁드립니다', words: ['もう', '一度', 'お願いします'], distractors: ['ゆっくり'] },
            { target: '確認して連絡します', ko: '확인하고 연락할게요', words: ['確認して', '連絡します'], distractors: ['明日'], accepted: ['kakuninshite renrakushimasu'] },
            { target: '少し待ってください', ko: '잠시만 기다려 주세요', words: ['少し', '待って', 'ください'], distractors: ['今すぐ'] },
          ]),
        },
        {
          id: 'jp-u10',
          sectionLabel: '중급 2 · 유닛 2',
          title: '일정 조율과 감사 인사 전하기',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: '明日の会議は何時ですか', speak: '明日の会議は何時ですか', ko: '내일 회의는 몇 시인가요?', tip: '업무 일정을 확인할 때 써요.' },
            { en: '助かりました', speak: '助かりました', ko: '정말 큰 도움이 되었어요', tip: '일본 직장인들이 감사할 때 정말 자주 쓰는 고급 표현이에요.' },
          ],
          nodes: buildUnitNodes('jp-u10', '업무·일정', 'active'),
          questions: buildRealLifeQuestions('jp-u10', [
            { target: '明日の会議は何時ですか', ko: '내일 회의는 몇 시인가요?', words: ['明日', 'の', '会議', 'は', '何時', 'ですか'], distractors: ['今日'] },
            { target: '助かりました', ko: '정말 도움이 되었어요', words: ['助かり', 'ました'], distractors: ['すみません'], accepted: ['tasukarimashita'] },
            { target: 'ありがとうございます', ko: '대단히 감사합니다', words: ['ありがとう', 'ございます'], distractors: ['はい'] },
          ]),
        },
      ],
    },
    {
      id: 'jp-s6',
      level: '중급',
      label: '중급 3 · 토론·감정',
      units: [
        {
          id: 'jp-u11',
          sectionLabel: '중급 3 · 유닛 1',
          title: '공감하기와 내 생각 부드럽게 말하기',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: '私もそう思います', speak: '私もそう思います', ko: '저도 그렇게 생각해요', tip: '상대방 말에 자연스럽게 공감할 때 써요.' },
            { en: 'なるほど、分かりました', speak: 'なるほど、分かりました', ko: '과연, 이해했어요', tip: '일본어 대화의 감초 리액션이에요.' },
          ],
          nodes: buildUnitNodes('jp-u11', '공감·의견', 'active'),
          questions: buildRealLifeQuestions('jp-u11', [
            { target: '私もそう思います', ko: '저도 그렇게 생각해요', words: ['私も', 'そう', '思います'], distractors: ['違います', 'はい'] },
            { target: 'なるほど分かりました', ko: '과연 이해했어요', words: ['なるほど', '分かりました'], distractors: ['少し'], accepted: ['naruhodo wakarimashita'] },
            { target: 'とても楽しみです', ko: '정말 기대돼요', words: ['とても', '楽しみ', 'です'], distractors: ['大変'] },
          ]),
        },
        {
          id: 'jp-u12',
          sectionLabel: '중급 3 · 유닛 2',
          title: '감정 표현과 앞으로의 목표 말하기',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: '日本語が上手になりたいです', speak: '日本語が上手になりたいです', ko: '일본어를 잘하고 싶어요', tip: '목표나 바람을 말할 때 ~になりたいです를 써요.' },
            { en: '毎日少しずつ頑張ります', speak: '毎日少しずつ頑張ります', ko: '매일 조금씩 열심히 할게요', tip: '꾸준한 다짐을 멋지게 표현해요.' },
          ],
          nodes: buildUnitNodes('jp-u12', '감정·목표', 'active'),
          questions: buildRealLifeQuestions('jp-u12', [
            { target: '毎日少しずつ頑張ります', ko: '매일 조금씩 열심히 할게요', words: ['毎日', '少しずつ', '頑張ります'], distractors: ['明日'] },
            { target: 'とても嬉しいです', ko: '정말 기뻐요', words: ['とても', '嬉しい', 'です'], distractors: ['悲しい'], accepted: ['totemo ureshii desu'] },
            { target: '来年日本へ行きたいです', ko: '내년에 일본에 가고 싶어요', words: ['来年', '日本へ', '行きたいです'], distractors: ['韓国'] },
          ]),
        },
      ],
    },
    {
      id: 'jp-s7',
      level: '고급',
      label: '고급 1 · 시사·협상',
      units: [
        {
          id: 'jp-u13',
          sectionLabel: '고급 1 · 유닛 1',
          title: '뉴스 시사 이슈와 장단점 논의하기',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: '長期的に見れば良い選択です', speak: '長期的に見れば良い選択です', ko: '장기적으로 보면 좋은 선택이에요', tip: '시사·비즈니스 토론에서 자주 쓰이는 고급 표현이에요.' },
            { en: 'メリットとデメリットがあります', speak: 'メリットとデメリットがあります', ko: '장점과 단점이 있습니다', tip: '균형 있게 의견을 정리할 때 써요.' },
          ],
          nodes: buildUnitNodes('jp-u13', '시사·논의', 'active'),
          questions: buildRealLifeQuestions('jp-u13', [
            { target: '長期的に見れば良いです', ko: '장기적으로 보면 좋아요', words: ['長期的に', '見れば', '良いです'], distractors: ['短い'] },
            { target: 'メリットがあります', ko: '장점이 있습니다', words: ['メリット', 'が', 'あります'], distractors: ['ない'], accepted: ['meritto ga arimasu'] },
            { target: '重要な問題だと思います', ko: '중요한 문제라고 생각해요', words: ['重要な', '問題だ', 'と思います'], distractors: ['簡単'] },
          ]),
        },
        {
          id: 'jp-u14',
          sectionLabel: '고급 1 · 유닛 2',
          title: '비즈니스 경어와 제안·협상하기',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: 'ご検討いただけますでしょうか', speak: 'ご検討いただけますでしょうか', ko: '검토해 주실 수 있으실까요?', tip: '일본 비즈니스에서 가장 정중한 요청 경어예요.' },
            { en: 'お忙しいところ恐れ入ります', speak: 'お忙しいところ恐れ入ります', ko: '바쁘신 와중에 송구합니다', tip: '상대에게 부탁을 꺼낼 때 최고의 쿠션 표현이에요.' },
          ],
          nodes: buildUnitNodes('jp-u14', '비즈니스 경어', 'active'),
          questions: buildRealLifeQuestions('jp-u14', [
            { target: 'ご検討お願いします', ko: '검토 부탁드립니다', words: ['ご検討', 'お願いします'], distractors: ['すみません'] },
            { target: '承知いたしました', ko: '알겠습니다 (극존칭)', words: ['承知', 'いたしました'], distractors: ['分かり'], accepted: ['shouchi itashimashita'] },
            { target: '引き続きよろしくお願いします', ko: '앞으로도 잘 부탁드립니다', words: ['引き続き', 'よろしく', 'お願いします'], distractors: ['明日'] },
          ]),
        },
      ],
    },
    {
      id: 'jp-s8',
      level: '고급',
      label: '고급 2 · 관용·뉘앙스',
      units: [
        {
          id: 'jp-u15',
          sectionLabel: '고급 2 · 유닛 1',
          title: '일본어 필수 관용구와 속담',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: '継続は力なり (케이조쿠와 치카라나리)', speak: '継続は力なり', ko: '계속하는 것이 힘이다', tip: '꾸준함의 가치를 말하는 유명한 일본 속담이에요.' },
            { en: '朝飯前です (아사메시마에데스)', speak: '朝飯前です', ko: '식은 죽 먹기예요(아침밥 먹기 전 일)', tip: '아주 쉬운 일을 재치 있게 말해요.' },
          ],
          nodes: buildUnitNodes('jp-u15', '일본어 관용구', 'active'),
          questions: buildRealLifeQuestions('jp-u15', [
            { target: '継続は力なり', ko: '계속하는 것이 힘이다', words: ['継続', 'は', '力なり'], distractors: ['休み'] },
            { target: '朝飯前です', ko: '식은 죽 먹기예요', words: ['朝飯前', 'です'], distractors: ['難しい'], accepted: ['asameshimae desu'] },
            { target: '一期一会を大切にします', ko: '일기일회(소중한 만남)를 귀하게 여겨요', words: ['一期一会を', '大切に', 'します'], distractors: ['忘れます'] },
          ]),
        },
        {
          id: 'jp-u16',
          sectionLabel: '고급 2 · 유닛 2',
          title: '미묘한 뉘앙스와 완곡한 거절 표현',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: 'せっかくですが少し難しいです', speak: 'せっかくですが少し難しいです', ko: '모처럼이지만 조금 어려울 것 같아요', tip: '일본 문화에서 상대를 배려하며 완곡히 거절하는 고급 표현이에요.' },
            { en: 'お気遣いありがとうございます', speak: 'お気遣いありがとうございます', ko: '신경 써 주셔서 감사합니다', tip: '배려에 감사할 때 품격 있게 써요.' },
          ],
          nodes: buildUnitNodes('jp-u16', '뉘앙스·배려', 'active'),
          questions: buildRealLifeQuestions('jp-u16', [
            { target: '少し難しいです', ko: '조금 어려울 것 같아요', words: ['少し', '難しい', 'です'], distractors: ['簡単'] },
            { target: 'お気遣いありがとうございます', ko: '신경 써 주셔서 감사합니다', words: ['お気遣い', 'ありがとう', 'ございます'], distractors: ['すみません'], accepted: ['okizukai arigatou gozaimasu'] },
            { target: 'また機会があればぜひ', ko: '다음에 기회가 있으면 꼭이요', words: ['また', '機会があれば', 'ぜひ'], distractors: ['今日'] },
          ]),
        },
      ],
    },
  ],
};
