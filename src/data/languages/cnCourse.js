import { buildRealLifeQuestions, buildUnitNodes, THEMES } from './helpers';

/**
 * cnCourse.js - 중국어 6개 섹션 · 12개 실전 대화 유닛 (초급 1~3 · 중급 1~3)
 */
export const CN_COURSE = {
  code: 'cn',
  name: '중국어',
  speechLang: 'zh-CN',
  sections: [
    {
      id: 'cn-s1',
      level: '초급',
      label: '초급 1 · 카페·식당',
      units: [
        {
          id: 'cn-u1',
          sectionLabel: '초급 1 · 유닛 1',
          title: '베이징 카페 주문과 포장하기',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: '我要一杯冰美式 (워 야오 이베이 빙메이스)', speak: '我要一杯冰美式', ko: '아이스 아메리카노 한 잔 주세요', tip: '我要(워 야오) + 수량 + 음료로 자연스럽게 주문해요.' },
            { en: '打包带走 (다바오 따이저우)', speak: '打包带走', ko: '포장해서 가져갈게요', tip: '카페·식당 테이크아웃 필수 표현이에요.' },
            { en: '少冰，少糖 (샤오빙, 샤오탕)', speak: '少冰，少糖', ko: '얼음 적게, 덜 달게 해주세요', tip: '밀크티나 커피 주문할 때 정말 유용해요.' },
          ],
          nodes: buildUnitNodes('cn-u1', '베이징 카페', 'completed'),
          questions: buildRealLifeQuestions('cn-u1', [
            { target: '我要一杯咖啡', ko: '커피 한 잔 주세요', words: ['我要', '一杯', '咖啡'], distractors: ['茶', '水'], accepted: ['wo yao yi bei kafei'] },
            { target: '打包带走', ko: '포장해서 가져갈게요', words: ['打包', '带走'], distractors: ['这里', '喝'], accepted: ['dabao daizou'] },
            { target: '少冰少糖', ko: '얼음 적게, 덜 달게', words: ['少冰', '少糖'], distractors: ['热', '多'] },
          ]),
        },
        {
          id: 'cn-u2',
          sectionLabel: '초급 1 · 유닛 2',
          title: '식당 추천 메뉴 · 맵기 조절 · 계산하기',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: '有什么推荐的吗？', speak: '有什么推荐的吗？', ko: '추천해 주실 메뉴 있나요?', tip: '중국 식당에서 인기 메뉴를 물어볼 때 써요.' },
            { en: '不要太辣 (부야오 타이 라)', speak: '不要太辣', ko: '너무 맵지 않게 해주세요', tip: '사천 요리나 마라탕 주문 시 필수예요!' },
            { en: '服务员，买单 (푸우위안, 마이단)', speak: '服务员，买单', ko: '직원분, 계산할게요', tip: '식사 후 계산을 요청할 때 써요.' },
          ],
          nodes: buildUnitNodes('cn-u2', '식당·계산', 'active'),
          questions: buildRealLifeQuestions('cn-u2', [
            { target: '不要太辣', ko: '너무 맵지 않게 해주세요', words: ['不要', '太', '辣'], distractors: ['甜', '咸'] },
            { target: '服务员买单', ko: '직원분 계산할게요', words: ['服务员', '买单'], distractors: ['咖啡', '菜单'], accepted: ['fuwuyuan maidan'] },
            { target: '非常好吃', ko: '정말 맛있어요', words: ['非常', '好吃'], distractors: ['不好', '喝'] },
          ]),
        },
      ],
    },
    {
      id: 'cn-s2',
      level: '초급',
      label: '초급 2 · 일상·약속',
      units: [
        {
          id: 'cn-u3',
          sectionLabel: '초급 2 · 유닛 1',
          title: '반가운 첫인사와 자기소개',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: '很高兴认识你 (헌 까오싱 런스 니)', speak: '很高兴认识你', ko: '만나서 반가워요', tip: '처음 만난 사람에게 건네는 따뜻한 인사예요.' },
            { en: '我是韩国人 (워 스 한궈런)', speak: '我是韩国人', ko: '저는 한국 사람이에요', tip: '국적을 자연스럽게 소개해요.' },
            { en: '最近怎么样？ (쭈이진 전머양?)', speak: '最近怎么样？', ko: '요즘 어떻게 지내세요?', tip: '친구·동료에게 안부를 물을 때 써요.' },
          ],
          nodes: buildUnitNodes('cn-u3', '인사·소개', 'active'),
          questions: buildRealLifeQuestions('cn-u3', [
            { target: '很高兴认识你', ko: '만나서 반가워요', words: ['很', '高兴', '认识', '你'], distractors: ['我', '他'] },
            { target: '我是韩国人', ko: '저는 한국 사람이에요', words: ['我', '是', '韩国人'], distractors: ['中国人'], accepted: ['wo shi hanguoren'] },
            { target: '最近怎么样', ko: '요즘 어떻게 지내요?', words: ['最近', '怎么样'], distractors: ['明天', '好'] },
          ]),
        },
        {
          id: 'cn-u4',
          sectionLabel: '초급 2 · 유닛 2',
          title: '주말 약속 잡기와 취미 나누기',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: '周末你有空吗？', speak: '周末你有空吗？', ko: '주말에 시간 있으세요?', tip: '有空(여우콩) = 시간이 있다!' },
            { en: '我们七点见吧', speak: '我们七点见吧', ko: '우리 7시에 만나요', tip: '문장 끝에 吧를 붙이면 부드러운 제안이 돼요.' },
          ],
          nodes: buildUnitNodes('cn-u4', '약속·취미', 'active'),
          questions: buildRealLifeQuestions('cn-u4', [
            { target: '周末你有空吗', ko: '주말에 시간 있으세요?', words: ['周末', '你', '有空', '吗'], distractors: ['今天', '忙'] },
            { target: '我们明天见', ko: '우리 내일 만나요', words: ['我们', '明天', '见'], distractors: ['昨天'], accepted: ['women mingtian jian'] },
            { target: '我喜欢旅行', ko: '저는 여행을 좋아해요', words: ['我', '喜欢', '旅行'], distractors: ['咖啡', '睡觉'] },
          ]),
        },
      ],
    },
    {
      id: 'cn-s3',
      level: '초급',
      label: '초급 3 · 여행·교통',
      units: [
        {
          id: 'cn-u5',
          sectionLabel: '초급 3 · 유닛 1',
          title: '호텔 체크인과 예약 확인',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: '我预订了房间 (워 위딩러 팡지엔)', speak: '我预订了房间', ko: '방을 예약했어요', tip: '호텔 프런트 체크인 필수 문장이에요.' },
            { en: '这是我的护照 (쩌 스 워더 후자오)', speak: '这是我的护照', ko: '이것은 제 여권입니다', tip: '여권을 건네며 바로 쓸 수 있어요.' },
          ],
          nodes: buildUnitNodes('cn-u5', '호텔 체크인', 'active'),
          questions: buildRealLifeQuestions('cn-u5', [
            { target: '我预订了房间', ko: '방을 예약했어요', words: ['我', '预订了', '房间'], distractors: ['机票', '咖啡'] },
            { target: '这是我的护照', ko: '이것은 제 여권입니다', words: ['这是', '我的', '护照'], distractors: ['手机'], accepted: ['zhe shi wode huzhao'] },
            { target: '请问几点退房', ko: '몇 시에 체크아웃인가요?', words: ['请问', '几点', '退房'], distractors: ['早餐'] },
          ]),
        },
        {
          id: 'cn-u6',
          sectionLabel: '초급 3 · 유닛 2',
          title: '지하철 길 찾기와 택시 이용하기',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: '地铁站在哪里？', speak: '地铁站在哪里？', ko: '지하철역이 어디에 있나요?', tip: '장소 + 在哪里 로 어디든 물어보세요.' },
            { en: '一直往前走', speak: '一直往前走', ko: '계속 앞으로 직진하세요', tip: '길 안내를 알아듣는 핵심 표현이에요.' },
          ],
          nodes: buildUnitNodes('cn-u6', '길 찾기·교통', 'active'),
          questions: buildRealLifeQuestions('cn-u6', [
            { target: '地铁站在哪里', ko: '지하철역이 어디에 있나요?', words: ['地铁站', '在', '哪里'], distractors: ['酒店', '多少'] },
            { target: '一直往前走', ko: '계속 앞으로 가세요', words: ['一直', '往前', '走'], distractors: ['右转'], accepted: ['yizhi wangqian zou'] },
            { target: '请在这里停车', ko: '여기서 세워 주세요', words: ['请', '在这里', '停车'], distractors: ['出发'] },
          ]),
        },
      ],
    },
    {
      id: 'cn-s4',
      level: '중급',
      label: '중급 1 · 쇼핑·생활',
      units: [
        {
          id: 'cn-u7',
          sectionLabel: '중급 1 · 유닛 1',
          title: '가격 흥정과 QR결제(모바일 페이)',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: '这个多少钱？', speak: '这个多少钱？', ko: '이거 얼마예요?', tip: '쇼핑 필수 질문이에요.' },
            { en: '可以便宜一点吗？', speak: '可以便宜一点吗？', ko: '조금 깎아 주실 수 있나요?', tip: '시장이나 야시장에서 흥정할 때 써요.' },
            { en: '可以扫码支付吗？', speak: '可以扫码支付吗？', ko: 'QR코드로 결제할 수 있나요?', tip: '중국 현지 생활 필수 표현이에요!' },
          ],
          nodes: buildUnitNodes('cn-u7', '쇼핑·QR결제', 'active'),
          questions: buildRealLifeQuestions('cn-u7', [
            { target: '这个多少钱', ko: '이거 얼마예요?', words: ['这个', '多少', '钱'], distractors: ['哪里', '大'] },
            { target: '可以便宜一点吗', ko: '조금 싸게 해 주실 수 있나요?', words: ['可以', '便宜', '一点', '吗'], distractors: ['贵'], accepted: ['keyi pianyi yidian ma'] },
            { target: '可以扫码支付吗', ko: 'QR결제 가능한가요?', words: ['可以', '扫码', '支付', '吗'], distractors: ['现金'] },
          ]),
        },
        {
          id: 'cn-u8',
          sectionLabel: '중급 1 · 유닛 2',
          title: '병원·약국에서 증상 말하기',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: '我喉咙很痛', speak: '我喉咙很痛', ko: '목이 많이 아파요', tip: '감기 증상을 설명할 때 써요.' },
            { en: '我有点发烧', speak: '我有点发烧', ko: '열이 조금 있어요', tip: '有点(여우디엔) = 조금 ~하다.' },
          ],
          nodes: buildUnitNodes('cn-u8', '병원·약국', 'active'),
          questions: buildRealLifeQuestions('cn-u8', [
            { target: '我有点发烧', ko: '열이 조금 있어요', words: ['我', '有点', '发烧'], distractors: ['高兴', '冷'] },
            { target: '我要买感冒药', ko: '감기약을 사고 싶어요', words: ['我要', '买', '感冒药'], distractors: ['咖啡'], accepted: ['wo yao mai ganmaoyao'] },
            { target: '这个药怎么吃', ko: '이 약은 어떻게 먹나요?', words: ['这个药', '怎么', '吃'], distractors: ['买'] },
          ]),
        },
      ],
    },
    {
      id: 'cn-s5',
      level: '중급',
      label: '중급 2 · 직장·업무',
      units: [
        {
          id: 'cn-u9',
          sectionLabel: '중급 2 · 유닛 1',
          title: '회의 일정 조율과 천천히 말해 달라는 부탁',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: '请说慢一点 (칭 슈어 만 이디엔)', speak: '请说慢一点', ko: '조금 천천히 말씀해 주세요', tip: '중국어 실전 대화에서 가장 유용한 문장이에요.' },
            { en: '我们可以改天再聊吗？', speak: '我们可以改天再聊吗？', ko: '다른 날 다시 이야기할 수 있을까요?', tip: '일정을 정중히 조율할 때 써요.' },
          ],
          nodes: buildUnitNodes('cn-u9', '업무·일정', 'active'),
          questions: buildRealLifeQuestions('cn-u9', [
            { target: '请说慢一点', ko: '조금 천천히 말씀해 주세요', words: ['请', '说', '慢', '一点'], distractors: ['快'] },
            { target: '明天开会', ko: '내일 회의해요', words: ['明天', '开会'], distractors: ['昨天', '吃饭'], accepted: ['mingtian kaihui'] },
            { target: '我今天发给你', ko: '제가 오늘 보내드릴게요', words: ['我', '今天', '发给你'], distractors: ['明天'] },
          ]),
        },
        {
          id: 'cn-u10',
          sectionLabel: '중급 2 · 유닛 2',
          title: '도움 요청과 깊은 감사 표현',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: '非常感谢你的帮助', speak: '非常感谢你的帮助', ko: '도와주셔서 정말 감사합니다', tip: '격식 있는 감사 표현이에요.' },
            { en: '没关系，不客气', speak: '没关系，不客气', ko: '괜찮아요, 천만에요', tip: '상대 감사에 부드럽게 답해요.' },
          ],
          nodes: buildUnitNodes('cn-u10', '도움·감사', 'active'),
          questions: buildRealLifeQuestions('cn-u10', [
            { target: '非常感谢你的帮助', ko: '도와주셔서 정말 감사합니다', words: ['非常', '感谢', '你的', '帮助'], distractors: ['时间'] },
            { target: '没关系不客气', ko: '괜찮아요 천만에요', words: ['没关系', '不客气'], distractors: ['谢谢'], accepted: ['meiguanxi bukeqi'] },
            { target: '麻烦你帮我一下', ko: '잠깐 좀 도와주시겠어요?', words: ['麻烦你', '帮我', '一下'], distractors: ['明天'] },
          ]),
        },
      ],
    },
    {
      id: 'cn-s6',
      level: '중급',
      label: '중급 3 · 토론·감정',
      units: [
        {
          id: 'cn-u11',
          sectionLabel: '중급 3 · 유닛 1',
          title: '공감하기와 논리적으로 의견 말하기',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: '我觉得很有道理', speak: '我觉得很有道理', ko: '정말 일리가 있다고 생각해요', tip: '상대 의견에 깊이 공감할 때 써요.' },
            { en: '我完全同意你的看法', speak: '我完全同意你的看法', ko: '당신 의견에 전적으로 동의해요', tip: '중급 토론에서 아주 자연스러워요.' },
          ],
          nodes: buildUnitNodes('cn-u11', '의견·공감', 'active'),
          questions: buildRealLifeQuestions('cn-u11', [
            { target: '我觉得很有道理', ko: '정말 일리가 있다고 생각해요', words: ['我', '觉得', '很有', '道理'], distractors: ['问题'] },
            { target: '我完全同意', ko: '전적으로 동의해요', words: ['我', '完全', '同意'], distractors: ['反对'], accepted: ['wo wanquan tongyi'] },
            { target: '这是一个好主意', ko: '이것은 좋은 아이디어예요', words: ['这是', '一个', '好主意'], distractors: ['咖啡'] },
          ]),
        },
        {
          id: 'cn-u12',
          sectionLabel: '중급 3 · 유닛 2',
          title: '감정 표현과 꾸준한 학습 다짐',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: '只要坚持就会进步', speak: '只要坚持就会进步', ko: '꾸준히 하기만 하면 발전할 거예요', tip: '只要 ~ 就 ~ (~하기만 하면 ~하다) 핵심 중급 구문이에요.' },
            { en: '我非常期待这次旅行', speak: '我非常期待这次旅行', ko: '이번 여행이 정말 기대돼요', tip: '期待(치다이) = 기대하다!' },
          ],
          nodes: buildUnitNodes('cn-u12', '감정·목표', 'active'),
          questions: buildRealLifeQuestions('cn-u12', [
            { target: '坚持就会进步', ko: '꾸준히 하면 발전해요', words: ['坚持', '就会', '进步'], distractors: ['放弃'] },
            { target: '我今天很开心', ko: '저는 오늘 정말 기뻐요', words: ['我', '今天', '很开心'], distractors: ['累'], accepted: ['wo jintian hen kaixin'] },
            { target: '我很期待明天', ko: '내일이 정말 기대돼요', words: ['我', '很期待', '明天'], distractors: ['昨天'] },
          ]),
        },
      ],
    },
    {
      id: 'cn-s7',
      level: '고급',
      label: '고급 1 · 시사·협상',
      units: [
        {
          id: 'cn-u13',
          sectionLabel: '고급 1 · 유닛 1',
          title: '시사 뉴스와 장단점 논리적으로 말하기',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: '从长远来看，这是好事', speak: '从长远来看，这是好事', ko: '장기적으로 보면 이건 좋은 일이에요', tip: '从长远来看 = 장기적으로 볼 때!' },
            { en: '凡事都有两面性', speak: '凡事都有两面性', ko: '모든 일에는 양면성이 있어요', tip: '고급 토론에서 품격 있게 쓰이는 표현이에요.' },
          ],
          nodes: buildUnitNodes('cn-u13', '시사·토론', 'active'),
          questions: buildRealLifeQuestions('cn-u13', [
            { target: '从长远来看很好', ko: '장기적으로 보면 아주 좋아요', words: ['从长远', '来看', '很好'], distractors: ['短期'] },
            { target: '凡事都有两面性', ko: '모든 일에는 양면성이 있어요', words: ['凡事', '都有', '两面性'], distractors: ['简单'], accepted: ['fanshi dou you liangmianxing'] },
            { target: '这个问题值得思考', ko: '이 문제는 생각해 볼 가치가 있어요', words: ['这个问题', '值得', '思考'], distractors: ['忘记'] },
          ]),
        },
        {
          id: 'cn-u14',
          sectionLabel: '고급 1 · 유닛 2',
          title: '비즈니스 발표와 상호 협력 협상',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: '我们达成了共识', speak: '我们达成了共识', ko: '우리는 합의(공감대)에 도달했어요', tip: '达成共识는 비즈니스 협상 핵심 어휘예요.' },
            { en: '期待与您长期合作', speak: '期待与您长期合作', ko: '귀하와 장기적인 협력을 기대합니다', tip: '미팅 마무리 인사말로 최고예요.' },
          ],
          nodes: buildUnitNodes('cn-u14', '발표·협상', 'active'),
          questions: buildRealLifeQuestions('cn-u14', [
            { target: '我们达成了共识', ko: '우리는 합의에 도달했어요', words: ['我们', '达成了', '共识'], distractors: ['分歧'] },
            { target: '期待与您合作', ko: '당신과의 협력을 기대합니다', words: ['期待', '与您', '合作'], distractors: ['再见'], accepted: ['qidai yu nin hezuo'] },
            { target: '请允许我介绍一下', ko: '제가 잠깐 소개해 드리겠습니다', words: ['请允许我', '介绍', '一下'], distractors: ['结束'] },
          ]),
        },
      ],
    },
    {
      id: 'cn-s8',
      level: '고급',
      label: '고급 2 · 관용·뉘앙스',
      units: [
        {
          id: 'cn-u15',
          sectionLabel: '고급 2 · 유닛 1',
          title: '중국어 필수 사자성어와 관용표현',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: '小菜一碟 (샤오차이 이디에)', speak: '小菜一碟', ko: '식은 죽 먹기예요(반찬 한 접시)', tip: '아주 쉬운 일을 재미있게 말할 때 써요.' },
            { en: '入乡随俗 (루샹 쑤이쑤)', speak: '入乡随俗', ko: '로마에 가면 로마 법을 따르라', tip: '중국 문화를 이해하는 대표 사자성어예요.' },
          ],
          nodes: buildUnitNodes('cn-u15', '사자성어·관용구', 'active'),
          questions: buildRealLifeQuestions('cn-u15', [
            { target: '小菜一碟', ko: '식은 죽 먹기예요', words: ['小菜', '一碟'], distractors: ['大餐', '很难'] },
            { target: '入乡随俗', ko: '그 고장에 가면 풍속을 따르라', words: ['入乡', '随俗'], distractors: ['旅行'], accepted: ['ruxiang suisu'] },
            { target: '熟能生巧', ko: '익숙해지면 기교가 생긴다(연습이 완벽을 만든다)', words: ['熟能', '生巧'], distractors: ['放弃'] },
          ]),
        },
        {
          id: 'cn-u16',
          sectionLabel: '고급 2 · 유닛 2',
          title: '깊이 있는 공감과 품격 있는 배려 표현',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: '别着急，慢慢来', speak: '别着急，慢慢来', ko: '서두르지 말고 천천히 하세요', tip: '상대를 다정하게 안심시키는 고급 회화 표현이에요.' },
            { en: '辛苦你了，多注意休息', speak: '辛苦你了，多注意休息', ko: '수고 많으셨어요, 푹 쉬세요', tip: '동료나 가족에게 따뜻한 마음을 전할 때 써요.' },
          ],
          nodes: buildUnitNodes('cn-u16', '배려·뉘앙스', 'active'),
          questions: buildRealLifeQuestions('cn-u16', [
            { target: '别着急慢慢来', ko: '서두르지 말고 천천히 하세요', words: ['别着急', '慢慢来'], distractors: ['快点'] },
            { target: '辛苦你了', ko: '수고 많으셨어요', words: ['辛苦', '你了'], distractors: ['谢谢'], accepted: ['xinku nile'] },
            { target: '多注意休息', ko: '건강 챙기고 푹 쉬세요', words: ['多注意', '休息'], distractors: ['工作'] },
          ]),
        },
      ],
    },
  ],
};
