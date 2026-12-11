import { buildRealLifeQuestions, buildUnitNodes, THEMES } from './helpers';

/**
 * esCourse.js - 스페인어 6개 섹션 · 12개 실전 대화 유닛 (초급 1~3 · 중급 1~3)
 */
export const ES_COURSE = {
  code: 'es',
  name: '스페인어',
  speechLang: 'es-ES',
  sections: [
    {
      id: 'es-s1',
      level: '초급',
      label: '초급 1 · 카페·식당',
      units: [
        {
          id: 'es-u1',
          sectionLabel: '초급 1 · 유닛 1',
          title: '마드리드 카페 주문과 계산서 요청',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: 'Un café con leche, por favor', speak: 'Un café con leche, por favor', ko: '카페라떼 한 잔 주세요', tip: '스페인 카페에서 가장 많이 주문하는 메뉴예요.' },
            { en: 'La cuenta, por favor', speak: 'La cuenta, por favor', ko: '계산서 주세요', tip: '식사 후 점원에게 꼭 쓰는 필수 문장이에요.' },
            { en: 'Para llevar, por favor', speak: 'Para llevar, por favor', ko: '포장해 주세요', tip: '테이크아웃 요청 표현이에요.' },
          ],
          nodes: buildUnitNodes('es-u1', '마드리드 카페', 'completed'),
          questions: buildRealLifeQuestions('es-u1', [
            { target: 'Un café con leche, por favor.', ko: '카페라떼 한 잔 주세요.', words: ['Un', 'café', 'con', 'leche', 'por', 'favor'], distractors: ['agua'] },
            { target: 'La cuenta, por favor.', ko: '계산서 주세요.', words: ['La', 'cuenta', 'por', 'favor'], distractors: ['pan', 'hola'] },
            { target: 'Para llevar, por favor.', ko: '포장해 주세요.', words: ['Para', 'llevar', 'por', 'favor'], distractors: ['aquí'] },
          ]),
        },
        {
          id: 'es-u2',
          sectionLabel: '초급 1 · 유닛 2',
          title: '타파스 식당 예약과 메뉴 추천',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: 'Una mesa para dos, por favor', speak: 'Una mesa para dos, por favor', ko: '두 명 자리 부탁해요', tip: '인원수만 바꿔서 바로 활용하세요.' },
            { en: '¿Qué me recomienda?', speak: '¿Qué me recomienda?', ko: '무엇을 추천하시나요?', tip: '현지 맛집에서 실패 없는 질문이에요.' },
            { en: 'Está muy rico', speak: 'Está muy rico', ko: '정말 맛있어요', tip: '음식을 칭찬할 때 스페인 사람들이 가장 많이 써요.' },
          ],
          nodes: buildUnitNodes('es-u2', '식당·타파스', 'active'),
          questions: buildRealLifeQuestions('es-u2', [
            { target: 'Una mesa para dos.', ko: '두 명 자리 부탁해요.', words: ['Una', 'mesa', 'para', 'dos'], distractors: ['tres', 'café'] },
            { target: 'Está muy rico.', ko: '정말 맛있어요.', words: ['Está', 'muy', 'rico'], distractors: ['grande', 'agua'] },
            { target: 'Muchas gracias.', ko: '정말 감사합니다.', words: ['Muchas', 'gracias'], distractors: ['hola', 'adiós'] },
          ]),
        },
      ],
    },
    {
      id: 'es-s2',
      level: '초급',
      label: '초급 2 · 일상·약속',
      units: [
        {
          id: 'es-u3',
          sectionLabel: '초급 2 · 유닛 1',
          title: '반가운 인사와 일상 안부 묻기',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: '¿Cómo estás? (꼬모 에스따스?)', speak: '¿Cómo estás?', ko: '어떻게 지내요?', tip: '가장 친근한 안부 인사예요.' },
            { en: 'Mucho gusto (무초 구스또)', speak: 'Mucho gusto', ko: '만나서 반가워요', tip: '처음 만났을 때 꼭 건네는 인사예요.' },
            { en: 'Soy de Corea', speak: 'Soy de Corea', ko: '저는 한국에서 왔어요', tip: '출신 나라를 간단하게 소개해요.' },
          ],
          nodes: buildUnitNodes('es-u3', '인사·안부', 'active'),
          questions: buildRealLifeQuestions('es-u3', [
            { target: 'Soy de Corea.', ko: '저는 한국에서 왔어요.', words: ['Soy', 'de', 'Corea'], distractors: ['España', 'en'] },
            { target: 'Mucho gusto.', ko: '만나서 반가워요.', words: ['Mucho', 'gusto'], distractors: ['bien', 'hola'] },
            { target: 'Todo muy bien, gracias.', ko: '모두 아주 좋아요, 고마워요.', words: ['Todo', 'muy', 'bien', 'gracias'], distractors: ['mal'] },
          ]),
        },
        {
          id: 'es-u4',
          sectionLabel: '초급 2 · 유닛 2',
          title: '주말 약속과 시간 정하기',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: '¿Estás libre este fin de semana?', speak: '¿Estás libre este fin de semana?', ko: '이번 주말에 시간 있어요?', tip: 'fin de semana = 주말!' },
            { en: 'Nos vemos mañana', speak: 'Nos vemos mañana', ko: '내일 만나요', tip: '헤어질 때 다음 약속을 기약하며 써요.' },
          ],
          nodes: buildUnitNodes('es-u4', '주말 약속', 'active'),
          questions: buildRealLifeQuestions('es-u4', [
            { target: 'Nos vemos mañana.', ko: '내일 만나요.', words: ['Nos', 'vemos', 'mañana'], distractors: ['hoy', 'tarde'] },
            { target: '¡Qué buena idea!', ko: '정말 좋은 생각이에요!', words: ['Qué', 'buena', 'idea'], distractors: ['mal', 'hora'] },
            { target: 'Me gusta viajar.', ko: '저는 여행하는 걸 좋아해요.', words: ['Me', 'gusta', 'viajar'], distractors: ['comer', 'café'] },
          ]),
        },
      ],
    },
    {
      id: 'es-s3',
      level: '초급',
      label: '초급 3 · 여행·교통',
      units: [
        {
          id: 'es-u5',
          sectionLabel: '초급 3 · 유닛 1',
          title: '호텔 예약 확인과 체크인',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: 'Tengo una reserva', speak: 'Tengo una reserva', ko: '예약했어요', tip: '호텔·식당 어디서든 쓰는 핵심 문장이에요.' },
            { en: 'Aquí está mi pasaporte', speak: 'Aquí está mi pasaporte', ko: '여기 제 여권입니다', tip: '체크인이나 입국 심사 때 써요.' },
          ],
          nodes: buildUnitNodes('es-u5', '호텔 체크인', 'active'),
          questions: buildRealLifeQuestions('es-u5', [
            { target: 'Tengo una reserva.', ko: '예약했어요.', words: ['Tengo', 'una', 'reserva'], distractors: ['mesa', 'hotel'] },
            { target: 'Aquí está mi pasaporte.', ko: '여기 제 여권입니다.', words: ['Aquí', 'está', 'mi', 'pasaporte'], distractors: ['llave'] },
            { target: '¿A qué hora es el desayuno?', ko: '조식은 몇 시인가요?', words: ['A', 'qué', 'hora', 'es', 'el', 'desayuno'], distractors: ['noche'] },
          ]),
        },
        {
          id: 'es-u6',
          sectionLabel: '초급 3 · 유닛 2',
          title: '바르셀로나 길 찾기와 지하철',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: '¿Dónde está la estación?', speak: '¿Dónde está la estación?', ko: '역이 어디에 있나요?', tip: 'Dónde está ~ 로 모든 장소를 물어보세요.' },
            { en: 'Siga todo recto', speak: 'Siga todo recto', ko: '계속 직진하세요', tip: '길 안내를 이해하는 핵심 표현이에요.' },
          ],
          nodes: buildUnitNodes('es-u6', '길 찾기·교통', 'active'),
          questions: buildRealLifeQuestions('es-u6', [
            { target: '¿Dónde está la estación?', ko: '역이 어디에 있나요?', words: ['Dónde', 'está', 'la', 'estación'], distractors: ['hotel', 'calle'] },
            { target: 'Siga todo recto.', ko: '계속 직진하세요.', words: ['Siga', 'todo', 'recto'], distractors: ['izquierda'] },
            { target: '¿Cuánto cuesta el billete?', ko: '표가 얼마인가요?', words: ['Cuánto', 'cuesta', 'el', 'billete'], distractors: ['tren'] },
          ]),
        },
      ],
    },
    {
      id: 'es-s4',
      level: '중급',
      label: '중급 1 · 쇼핑·생활',
      units: [
        {
          id: 'es-u7',
          sectionLabel: '중급 1 · 유닛 1',
          title: '쇼핑몰 가격 묻기와 카드 결제',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: '¿Cuánto cuesta esto?', speak: '¿Cuánto cuesta esto?', ko: '이거 얼마인가요?', tip: '상점 필수 질문이에요.' },
            { en: '¿Puedo pagar con tarjeta?', speak: '¿Puedo pagar con tarjeta?', ko: '카드로 결제할 수 있나요?', tip: '현금은 en efectivo라고 해요.' },
          ],
          nodes: buildUnitNodes('es-u7', '쇼핑·결제', 'active'),
          questions: buildRealLifeQuestions('es-u7', [
            { target: '¿Cuánto cuesta esto?', ko: '이거 얼마인가요?', words: ['Cuánto', 'cuesta', 'esto'], distractors: ['mucho', 'precio'] },
            { target: '¿Puedo pagar con tarjeta?', ko: '카드로 결제할 수 있나요?', words: ['Puedo', 'pagar', 'con', 'tarjeta'], distractors: ['efectivo'] },
            { target: '¿Tiene una talla más grande?', ko: '더 큰 사이즈 있나요?', words: ['Tiene', 'una', 'talla', 'más', 'grande'], distractors: ['pequeña'] },
          ]),
        },
        {
          id: 'es-u8',
          sectionLabel: '중급 1 · 유닛 2',
          title: '약국·병원에서 증상 설명하기',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: 'Me duele la garganta', speak: 'Me duele la garganta', ko: '목이 아파요', tip: 'Me duele + 신체부위로 통증을 말해요.' },
            { en: 'Necesito un médico', speak: 'Necesito un médico', ko: '의사가 필요해요', tip: '응급 상황 필수 문장이에요.' },
          ],
          nodes: buildUnitNodes('es-u8', '병원·약국', 'active'),
          questions: buildRealLifeQuestions('es-u8', [
            { target: 'Me duele la garganta.', ko: '목이 아파요.', words: ['Me', 'duele', 'la', 'garganta'], distractors: ['cabeza'] },
            { target: 'Necesito una farmacia.', ko: '약국이 필요해요.', words: ['Necesito', 'una', 'farmacia'], distractors: ['hotel'] },
            { target: 'Tengo un poco de fiebre.', ko: '열이 조금 있어요.', words: ['Tengo', 'un', 'poco', 'de', 'fiebre'], distractors: ['frío'] },
          ]),
        },
      ],
    },
    {
      id: 'es-s5',
      level: '중급',
      label: '중급 2 · 직장·업무',
      units: [
        {
          id: 'es-u9',
          sectionLabel: '중급 2 · 유닛 1',
          title: '일정 조율과 다시 말씀해 달라는 부탁',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: '¿Podemos hablar más tarde?', speak: '¿Podemos hablar más tarde?', ko: '나중에 이야기할 수 있을까요?', tip: '일정을 부드럽게 미룰 때 써요.' },
            { en: '¿Puede hablar más despacio?', speak: '¿Puede hablar más despacio?', ko: '조금 더 천천히 말씀해 주시겠어요?', tip: '스페인어는 빠르므로 이 문장이 정말 유용해요!' },
          ],
          nodes: buildUnitNodes('es-u9', '업무·일정', 'active'),
          questions: buildRealLifeQuestions('es-u9', [
            { target: '¿Podemos hablar más tarde?', ko: '나중에 이야기할 수 있을까요?', words: ['Podemos', 'hablar', 'más', 'tarde'], distractors: ['ahora'] },
            { target: 'Más despacio, por favor.', ko: '좀 더 천천히 말씀해 주세요.', words: ['Más', 'despacio', 'por', 'favor'], distractors: ['rápido'] },
            { target: 'Te envío el archivo hoy.', ko: '오늘 파일을 보내드릴게요.', words: ['Te', 'envío', 'el', 'archivo', 'hoy'], distractors: ['mañana'] },
          ]),
        },
        {
          id: 'es-u10',
          sectionLabel: '중급 2 · 유닛 2',
          title: '도움 요청과 정중한 감사',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: '¿Me puede ayudar, por favor?', speak: '¿Me puede ayudar, por favor?', ko: '도와주실 수 있나요?', tip: '누구에게나 정중히 도움을 청할 때 써요.' },
            { en: 'Te lo agradezco mucho', speak: 'Te lo agradezco mucho', ko: '정말 감사드립니다', tip: 'gracias보다 깊은 감사를 전하는 중급 표현이에요.' },
          ],
          nodes: buildUnitNodes('es-u10', '도움·감사', 'active'),
          questions: buildRealLifeQuestions('es-u10', [
            { target: '¿Me puede ayudar?', ko: '저를 도와주실 수 있나요?', words: ['Me', 'puede', 'ayudar'], distractors: ['ver', 'decir'] },
            { target: 'Te lo agradezco mucho.', ko: '정말 감사드립니다.', words: ['Te', 'lo', 'agradezco', 'mucho'], distractors: ['poco'] },
            { target: 'No hay ningún problema.', ko: '전혀 문제없어요.', words: ['No', 'hay', 'ningún', 'problema'], distractors: ['tiempo'] },
          ]),
        },
      ],
    },
    {
      id: 'es-s6',
      level: '중급',
      label: '중급 3 · 토론·감정',
      units: [
        {
          id: 'es-u11',
          sectionLabel: '중급 3 · 유닛 1',
          title: '동의 · 공감 · 내 의견 말하기',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: 'Estoy totalmente de acuerdo', speak: 'Estoy totalmente de acuerdo', ko: '전적으로 동의해요', tip: '중급 회화 필수 공감 표현이에요.' },
            { en: 'En mi opinión, es mejor así', speak: 'En mi opinión, es mejor así', ko: '제 생각에는 이렇게 하는 게 더 나아요', tip: '의견을 논리적으로 제시할 때 써요.' },
          ],
          nodes: buildUnitNodes('es-u11', '의견·공감', 'active'),
          questions: buildRealLifeQuestions('es-u11', [
            { target: 'Estoy de acuerdo contigo.', ko: '당신 말에 동의해요.', words: ['Estoy', 'de', 'acuerdo', 'contigo'], distractors: ['siempre'] },
            { target: 'Tienes mucha razón.', ko: '네 말이 아주 맞아.', words: ['Tienes', 'mucha', 'razón'], distractors: ['idea'] },
            { target: 'En mi opinión, es genial.', ko: '제 생각에는 아주 멋져요.', words: ['En', 'mi', 'opinión', 'es', 'genial'], distractors: ['mal'] },
          ]),
        },
        {
          id: 'es-u12',
          sectionLabel: '중급 3 · 유닛 2',
          title: '기대감과 미래 계획 이야기하기',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: 'Tengo muchas ganas de ir', speak: 'Tengo muchas ganas de ir', ko: '정말 가고 싶어요(기대돼요)', tip: '원어민이 정말 자주 쓰는 감정 표현이에요.' },
            { en: 'Quiero mejorar mi español', speak: 'Quiero mejorar mi español', ko: '제 스페인어 실력을 키우고 싶어요', tip: '학습 목표를 당당히 말해 보세요!' },
          ],
          nodes: buildUnitNodes('es-u12', '감정·계획', 'active'),
          questions: buildRealLifeQuestions('es-u12', [
            { target: 'Quiero mejorar mi español.', ko: '제 스페인어 실력을 키우고 싶어요.', words: ['Quiero', 'mejorar', 'mi', 'español'], distractors: ['hablar'] },
            { target: 'Estoy muy feliz hoy.', ko: '오늘 정말 행복해요.', words: ['Estoy', 'muy', 'feliz', 'hoy'], distractors: ['triste'] },
            { target: 'El próximo año viajaré.', ko: '내년에 여행할 거예요.', words: ['El', 'próximo', 'año', 'viajaré'], distractors: ['mes'] },
          ]),
        },
      ],
    },
    {
      id: 'es-s7',
      level: '고급',
      label: '고급 1 · 시사·협상',
      units: [
        {
          id: 'es-u13',
          sectionLabel: '고급 1 · 유닛 1',
          title: '시사 이슈 분석과 장단점 토론',
          theme: THEMES.blue,
          character: 'owl',
          guidebook: [
            { en: 'A largo plazo, es muy positivo', speak: 'A largo plazo, es muy positivo', ko: '장기적으로 보면 매우 긍정적이에요', tip: 'A largo plazo = 장기적으로!' },
            { en: 'Hay ventajas y desventajas', speak: 'Hay ventajas y desventajas', ko: '장점과 단점이 있어요', tip: '논리적으로 토론할 때 꼭 쓰는 표현이에요.' },
          ],
          nodes: buildUnitNodes('es-u13', '시사·토론', 'active'),
          questions: buildRealLifeQuestions('es-u13', [
            { target: 'A largo plazo, funciona.', ko: '장기적으로 보면 효과가 있어요.', words: ['A', 'largo', 'plazo', 'funciona'], distractors: ['corto'] },
            { target: 'Hay ventajas y desventajas.', ko: '장점과 단점이 있어요.', words: ['Hay', 'ventajas', 'y', 'desventajas'], distractors: ['tiempo'] },
            { target: 'Es un tema muy importante.', ko: '아주 중요한 주제예요.', words: ['Es', 'un', 'tema', 'muy', 'importante'], distractors: ['pequeño'] },
          ]),
        },
        {
          id: 'es-u14',
          sectionLabel: '고급 1 · 유닛 2',
          title: '비즈니스 발표와 조건 협상하기',
          theme: THEMES.purple,
          character: 'owl',
          guidebook: [
            { en: 'Llegamos a un buen acuerdo', speak: 'Llegamos a un buen acuerdo', ko: '좋은 합의에 도달했어요', tip: '협상을 마무리할 때 쓰는 핵심 표현이에요.' },
            { en: 'Permítame explicar el punto clave', speak: 'Permítame explicar el punto clave', ko: '핵심 요점을 설명해 드리겠습니다', tip: '격식 있는 발표 오프닝 표현이에요.' },
          ],
          nodes: buildUnitNodes('es-u14', '발표·협상', 'active'),
          questions: buildRealLifeQuestions('es-u14', [
            { target: 'Llegamos a un buen acuerdo.', ko: '좋은 합의에 도달했어요.', words: ['Llegamos', 'a', 'un', 'buen', 'acuerdo'], distractors: ['problema'] },
            { target: 'Vamos al punto clave.', ko: '핵심 요점으로 들어갑시다.', words: ['Vamos', 'al', 'punto', 'clave'], distractors: ['final'] },
            { target: 'Propongo una solución mejor.', ko: '더 나은 해결책을 제안합니다.', words: ['Propongo', 'una', 'solución', 'mejor'], distractors: ['peor'] },
          ]),
        },
      ],
    },
    {
      id: 'es-s8',
      level: '고급',
      label: '고급 2 · 관용·뉘앙스',
      units: [
        {
          id: 'es-u15',
          sectionLabel: '고급 2 · 유닛 1',
          title: '스페인어 원어민 필수 관용표현',
          theme: THEMES.orange,
          character: 'owl',
          guidebook: [
            { en: 'Es pan comido', speak: 'Es pan comido', ko: '식은 죽 먹기예요(이미 먹은 빵)', tip: '아주 쉬운 일을 유쾌하게 말할 때 써요.' },
            { en: 'Más vale tarde que nunca', speak: 'Más vale tarde que nunca', ko: '안 하는 것보다 늦게라도 하는 게 낫다', tip: '스페인어권 대표 속담이에요.' },
          ],
          nodes: buildUnitNodes('es-u15', '스페인어 관용구', 'active'),
          questions: buildRealLifeQuestions('es-u15', [
            { target: 'Es pan comido.', ko: '식은 죽 먹기예요.', words: ['Es', 'pan', 'comido'], distractors: ['agua', 'difícil'] },
            { target: 'Más vale tarde que nunca.', ko: '늦더라도 안 하는 것보다 낫다.', words: ['Más', 'vale', 'tarde', 'que', 'nunca'], distractors: ['siempre'] },
            { target: 'Sin lugar a dudas.', ko: '의심할 여지 없이 당연해요.', words: ['Sin', 'lugar', 'a', 'dudas'], distractors: ['con'] },
          ]),
        },
        {
          id: 'es-u16',
          sectionLabel: '고급 2 · 유닛 2',
          title: '깊이 있는 대화와 정중한 뉘앙스',
          theme: THEMES.green,
          character: 'owl',
          guidebook: [
            { en: 'Tómate tu tiempo, sin prisa', speak: 'Tómate tu tiempo, sin prisa', ko: '서두르지 말고 천천히 하세요', tip: '상대를 편안하게 배려하는 따뜻한 표현이에요.' },
            { en: 'Valoro mucho tu esfuerzo', speak: 'Valoro mucho tu esfuerzo', ko: '당신의 노력을 깊이 높이 평가해요', tip: '진심 어린 칭찬을 건넬 때 써요.' },
          ],
          nodes: buildUnitNodes('es-u16', '뉘앙스·배려', 'active'),
          questions: buildRealLifeQuestions('es-u16', [
            { target: 'Tómate tu tiempo, sin prisa.', ko: '서두르지 말고 천천히 하세요.', words: ['Tómate', 'tu', 'tiempo', 'sin', 'prisa'], distractors: ['rápido'] },
            { target: 'Valoro mucho tu esfuerzo.', ko: '당신의 노력을 높이 평가해요.', words: ['Valoro', 'mucho', 'tu', 'esfuerzo'], distractors: ['poco'] },
            { target: 'Cuenta conmigo siempre.', ko: '언제든 나를 믿고 의지해요.', words: ['Cuenta', 'conmigo', 'siempre'], distractors: ['nunca'] },
          ]),
        },
      ],
    },
  ],
};
