import React, { useState } from 'react';
import DuoButton from '../common/DuoButton';
import DuoCard from '../common/DuoCard';
import ReaperCharacter from '../characters/ReaperCharacter';
import { playTapSound, speakText } from '../../utils/sound';

const LANG_OPTIONS = [
  { code: 'en', label: '영어', speechLang: 'en-US' },
  { code: 'jp', label: '일본어', speechLang: 'ja-JP' },
  { code: 'es', label: '스페인어', speechLang: 'es-ES' },
  { code: 'cn', label: '중국어', speechLang: 'zh-CN' },
];

const SAMPLES_BY_LANG = {
  en: {
    dialogueTitle: '🇺🇸 영어 카페·일상 대화 (테스트)',
    dialogue: `Good morning! Can I get a hot Americano? | 좋은 아침이에요! 따뜻한 아메리카노 한 잔 주실래요?
Sure, would you like anything else? | 물론이죠, 다른 건 더 필요하신가요?
Could I also get a blueberry muffin to go? | 포장할 블루베리 머핀도 하나 주실래요?
No problem. That will be seven dollars. | 알겠습니다. 총 7달러입니다.`,
    readingTitle: '🇺🇸 영어 실생활 짧은 독해 (테스트)',
    reading: `Learning a language takes a little time every day. Even ten minutes of reading aloud helps your brain remember natural expressions. Don't be afraid of making mistakes because every mistake makes you stronger.`,
  },
  jp: {
    dialogueTitle: '🇯🇵 일본어 도쿄 카페 대화 (테스트)',
    dialogue: `すみません、アイスコーヒーをください。 | 실례합니다, 아이스 커피 주세요.
店内でお召し上がりですか？ | 매장에서 드시나요?
いいえ、持ち帰りでお願いします。 | 아니요, 포장으로 부탁드립니다.
お会計は五百円になります。 | 계산은 500엔입니다.`,
    readingTitle: '🇯🇵 일본어 실생활 짧은 독해 (테스트)',
    reading: `毎日少しずつ日本語を勉強しています。声に出して読むと、自然な発音が身につきます。旅行先で現地の人と会話するのが私の夢です。`,
  },
  es: {
    dialogueTitle: '🇪🇸 스페인어 마드리드 식당 대화 (테스트)',
    dialogue: `¡Hola! ¿Me puede traer un café con leche? | 안녕하세요! 카페라떼 한 잔 주실 수 있나요?
Claro, ¿desea algo para comer? | 물론이죠, 드실 것도 필요하신가요?
Sí, un bocadillo de jamón, por favor. | 네, 하몽 샌드위치 하나 주세요.
La cuenta, por favor. Muchas gracias. | 계산서 주세요. 정말 감사합니다.`,
    readingTitle: '🇪🇸 스페인어 실생활 짧은 독해 (테스트)',
    reading: `Aprender español cada día es muy divertido. Leer en voz alta mejora tu pronunciación rápidamente. Viajar por España y hablar con amigos locales es una experiencia maravillosa.`,
  },
  cn: {
    dialogueTitle: '🇨🇳 중국어 베이징 카페 대화 (테스트)',
    dialogue: `你好，我要一杯热美式咖啡。 | 안녕하세요, 따뜻한 아메리카노 한 잔 주세요.
好的，请问您在这里喝还是打包？ | 네, 여기서 드시나요 아니면 포장하시나요?
打包带走，谢谢。 | 포장해서 가져갈게요, 감사합니다.
一共三十元，可以扫码支付。 | 총 30위안입니다, QR코드로 결제하실 수 있어요.`,
    readingTitle: '🇨🇳 중국어 실생활 짧은 독해 (테스트)',
    reading: `每天学习十分钟中文很有帮助。大声朗读可以让你记住自然的表达。不要害怕犯错，只要坚持练习就会不断进步。`,
  },
};

/** 4개 언어(영·일·스·중) 테스트용 대화문·독해문 세트를 한 번에 생성합니다. */
function buildAllLanguageTestDecks() {
  const today = new Date().toLocaleDateString('ko-KR');
  const decks = [];
  LANG_OPTIONS.forEach((lang) => {
    const sample = SAMPLES_BY_LANG[lang.code];
    decks.push({
      id: `test-${lang.code}-dialogue-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: sample.dialogueTitle,
      mode: 'dialogue',
      langCode: lang.code,
      speechLang: lang.speechLang,
      items: parseStudyLines(sample.dialogue, 'dialogue'),
      createdAt: today,
    });
    decks.push({
      id: `test-${lang.code}-reading-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: sample.readingTitle,
      mode: 'reading',
      langCode: lang.code,
      speechLang: lang.speechLang,
      items: parseStudyLines(sample.reading, 'reading'),
      createdAt: today,
    });
  });
  return decks;
}

/** 입력한 대화문/독해문을 문장 배열 [{ text, meaning }]로 깔끔하게 분리합니다. */
function parseStudyLines(rawText, mode) {
  if (mode === 'dialogue') {
    return rawText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [textPart, meaningPart] = line.split('|').map((s) => (s || '').trim());
        return { text: textPart, meaning: meaningPart || '' };
      })
      .filter((item) => item.text.length > 0);
  }

  // 독해문 모드: 마침표/물음표/느낌표 기준으로 문장 자동 분리
  return rawText
    .replace(/\n+/g, ' ')
    .split(/(?<=[.!?。！？])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 1)
    .map((text) => ({ text, meaning: '' }));
}

/** 사용자의 문장 목록을 실제 레슨 문제(단어 배열 + 말하기 + 듣고 쓰기)로 자동 변환합니다. */
function buildQuestionsFromDeck(deck) {
  const questions = [];

  deck.items.forEach((item, idx) => {
    const cleanWords = item.text
      .replace(/[.,!?"]/g, '')
      .split(/\s+/)
      .filter(Boolean);

    // 1) 단어가 2~8개 사이면 단어 조각 배열 문제 생성
    if (cleanWords.length >= 2 && cleanWords.length <= 8) {
      const shuffled = [...cleanWords].sort(() => Math.random() - 0.5);
      questions.push({
        id: `${deck.id}-tr-${idx}`,
        type: 'translate',
        prompt: item.meaning ? '내 자료 문장을 순서대로 배열해 보세요' : '들리는/기억나는 순서대로 문장을 완성하세요',
        character: 'owl',
        sourceText: item.meaning || `"${item.text}" 배열하기`,
        speakLang: item.meaning ? 'ko-KR' : deck.speechLang,
        answerWords: cleanWords,
        wordBank: shuffled,
        meaning: item.meaning || item.text,
      });
    }

    // 2) 말하기 연습 문제
    questions.push({
      id: `${deck.id}-sp-${idx}`,
      type: 'speak',
      prompt: '내 자료 문장을 소리 내어 말해 보세요',
      character: 'owl',
      targetText: item.text,
      meaning: item.meaning || '소리 내어 읽기 연습',
    });

    // 3) 듣고 쓰기 문제
    questions.push({
      id: `${deck.id}-lt-${idx}`,
      type: 'listen_type',
      prompt: '내 자료 문장을 듣고 받아 적어 보세요',
      audioText: item.text,
      acceptedAnswers: [item.text.toLowerCase()],
      displayAnswer: item.text,
      meaning: item.meaning || item.text,
    });
  });

  // 한 번에 너무 길지 않게 최대 8문제로 구성
  return questions.slice(0, 8);
}

/**
 * MyStudyStudio - 개인 학습 전용 「내 자료」 탭
 * - 사용자가 대화문이나 독해문을 직접 붙여넣고 저장(localStorage)
 * - 1) 문장별 낭독 독해(보통/거북이 속도 + 뜻 가리기)
 * - 2) 자동 생성 레슨 문제(단어 배열 · 말하기 · 듣고 쓰기)로 즉시 학습!
 */
export default function MyStudyStudio({
  customDecks,
  onSaveDeck,
  onSaveManyDecks,
  onUpdateDeckLang,
  onDeleteDeck,
  onStartCustomLesson,
  onStartVocabFromDeck,
}) {
  const [mode, setMode] = useState('dialogue'); // 'dialogue' | 'reading'
  const [langCode, setLangCode] = useState('en');
  const [title, setTitle] = useState('');
  const [rawText, setRawText] = useState('');
  const [readingDeck, setReadingDeck] = useState(null);
  const [hideMeaning, setHideMeaning] = useState(false);

  const selectedLangObj = LANG_OPTIONS.find((l) => l.code === langCode) || LANG_OPTIONS[0];

  const handleCreateDeck = () => {
    const items = parseStudyLines(rawText, mode);
    if (items.length === 0) return;

    const newDeck = {
      id: `deck-${Date.now()}`,
      title: title.trim() || (mode === 'dialogue' ? '내 대화문 학습' : '내 독해문 학습'),
      mode,
      langCode,
      speechLang: selectedLangObj.speechLang,
      items,
      createdAt: new Date().toLocaleDateString('ko-KR'),
    };

    onSaveDeck(newDeck);
    setTitle('');
    setRawText('');
  };

  // 선택한 자료를 '낭독 독해 모드'로 크게 펼쳐 보는 화면
  if (readingDeck) {
    return (
      <div className="tab-scroll">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <button
            type="button"
            className="duo-modal-close"
            onClick={() => {
              playTapSound();
              setReadingDeck(null);
            }}
          >
            ←
          </button>
          <strong style={{ fontSize: '16px', fontWeight: 900 }}>{readingDeck.title}</strong>
          <button
            type="button"
            onClick={() => setHideMeaning((h) => !h)}
            style={{
              border: '1.5px solid var(--duo-border)',
              borderRadius: '10px',
              padding: '5px 8px',
              background: 'var(--duo-white)',
              fontSize: '11px',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            {hideMeaning ? '뜻 보기' : '뜻 가리기'}
          </button>
        </div>

        {/* 낭독 화면에서도 저장된 자료의 발음 언어를 즉시 변경할 수 있습니다 */}
        <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
          {LANG_OPTIONS.map((l) => (
            <button
              key={l.code}
              type="button"
              className={`section-pill-btn ${readingDeck.langCode === l.code ? 'section-pill-btn--active' : ''}`}
              onClick={() => {
                playTapSound();
                const updated = { ...readingDeck, langCode: l.code, speechLang: l.speechLang };
                setReadingDeck(updated);
                if (onUpdateDeckLang) onUpdateDeckLang(readingDeck.id, l.code, l.speechLang);
              }}
            >
              {l.label} 발음
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
          {readingDeck.items.map((item, idx) => (
            <div key={idx} className="duo-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ fontSize: '16px', fontWeight: 800, lineHeight: 1.45 }}>
                {item.text}
              </div>
              {item.meaning && !hideMeaning && (
                <div style={{ fontSize: '13px', color: 'var(--duo-text-muted)' }}>
                  {item.meaning}
                </div>
              )}
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => speakText(item.text, { lang: readingDeck.speechLang, slow: false })}
                  style={{
                    border: 'none',
                    borderRadius: '10px',
                    padding: '6px 12px',
                    backgroundColor: 'var(--duo-blue-light)',
                    color: 'var(--duo-blue)',
                    fontWeight: 800,
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  🔊 보통 듣기
                </button>
                <button
                  type="button"
                  onClick={() => speakText(item.text, { lang: readingDeck.speechLang, slow: true })}
                  style={{
                    border: 'none',
                    borderRadius: '10px',
                    padding: '6px 12px',
                    backgroundColor: 'var(--duo-surface)',
                    color: 'var(--duo-text)',
                    fontWeight: 800,
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  🐢 천천히
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <DuoButton
            variant="blue"
            fullWidth
            onClick={() => onStartVocabFromDeck(readingDeck)}
          >
            🔤 이 지문에서 단어 추출 · 발음/뜻 연습하기
          </DuoButton>
          <DuoButton
            variant="green"
            fullWidth
            onClick={() => {
              const generated = buildQuestionsFromDeck(readingDeck);
              onStartCustomLesson(readingDeck.title, generated, readingDeck.speechLang);
            }}
          >
            🎯 이 자료로 문장 문제 풀기
          </DuoButton>
        </div>
      </div>
    );
  }

  return (
    <div className="tab-scroll">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
        <ReaperCharacter size={60} mood="gentle" />
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 900 }}>내 대화문 · 독해문 학습실</h1>
          <p style={{ margin: '2px 0 0', fontSize: '12px', color: 'var(--duo-text-muted)' }}>
            원하는 지문을 넣으면 듣기 · 말하기 · 받아쓰기 레슨을 자동 생성해요!
          </p>
        </div>
      </div>

      {/* 새 학습 자료 추가 카드 */}
      <div className="duo-card" style={{ marginBottom: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* 대화문 / 독해문 전환 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <button
            type="button"
            className={`section-pill-btn ${mode === 'dialogue' ? 'section-pill-btn--active' : ''}`}
            onClick={() => setMode('dialogue')}
          >
            💬 대화문 입력
          </button>
          <button
            type="button"
            className={`section-pill-btn ${mode === 'reading' ? 'section-pill-btn--active' : ''}`}
            onClick={() => setMode('reading')}
          >
            📖 독해문(긴 글)
          </button>
        </div>

        {/* 언어 선택 */}
        <div style={{ display: 'flex', gap: '6px' }}>
          {LANG_OPTIONS.map((l) => (
            <button
              key={l.code}
              type="button"
              className={`section-pill-btn ${langCode === l.code ? 'section-pill-btn--active' : ''}`}
              onClick={() => setLangCode(l.code)}
            >
              {l.label}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="자료 제목 (예: 미드 카페 대화, 오늘의 영어 기사)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: '12px',
            border: '2px solid var(--duo-border)',
            fontSize: '14px',
            fontWeight: 700,
            outline: 'none',
            backgroundColor: 'var(--duo-surface)',
            color: 'var(--duo-text)',
          }}
        />

        <textarea
          rows={4}
          placeholder={
            mode === 'dialogue'
              ? '한 줄에 하나씩 "외국어 문장 | 한국어 뜻" 형식으로 입력해 보세요.'
              : '영어/일본어/스페인어/중국어 독해 지문을 그대로 붙여넣으면 문장별로 자동 분리됩니다!'
          }
          value={rawText}
          onChange={(e) => {
            const val = e.target.value;
            setRawText(val);
            // 입력된 문자에 따라 일본어/중국어/스페인어 언어 버튼을 자동 선택합니다
            if (/[\u3040-\u30ff]/.test(val)) setLangCode('jp');
            else if (/[\u4e00-\u9fff]/.test(val) && langCode !== 'jp') setLangCode('cn');
            else if (/[¿¡ñÑ]/.test(val)) setLangCode('es');
          }}
          style={{
            width: '100%',
            padding: '10px 12px',
            borderRadius: '12px',
            border: '2px solid var(--duo-border)',
            fontSize: '13px',
            fontWeight: 600,
            outline: 'none',
            resize: 'vertical',
            backgroundColor: 'var(--duo-surface)',
            color: 'var(--duo-text)',
          }}
        />

        {/* 초보자용 샘플 채우기 버튼 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={() => {
              playTapSound();
              const sample = SAMPLES_BY_LANG[langCode] || SAMPLES_BY_LANG.en;
              if (mode === 'dialogue') {
                setTitle(sample.dialogueTitle);
                setRawText(sample.dialogue);
              } else {
                setTitle(sample.readingTitle);
                setRawText(sample.reading);
              }
            }}
            style={{
              border: 'none',
              background: 'transparent',
              color: 'var(--duo-blue)',
              fontSize: '12px',
              fontWeight: 900,
              cursor: 'pointer',
              padding: '4px 0',
            }}
          >
            ✨ 샘플 {mode === 'dialogue' ? '대화문' : '독해문'} 채워보기
          </button>

          <DuoButton
            variant="green"
            disabled={rawText.trim().length < 3}
            onClick={handleCreateDeck}
            style={{ minHeight: '40px', padding: '8px 16px', fontSize: '13px' }}
          >
            저장하기
          </DuoButton>
        </div>
      </div>

      {/* 저장된 내 학습 자료 목록 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '8px' }}>
        <h2 style={{ fontSize: '17px', fontWeight: 900, margin: 0 }}>
          저장된 내 자료 ({customDecks.length})
        </h2>
        <button
          type="button"
          onClick={() => {
            playTapSound();
            const testDecks = buildAllLanguageTestDecks();
            if (onSaveManyDecks) onSaveManyDecks(testDecks);
          }}
          style={{
            border: '1.5px solid var(--duo-blue-border)',
            borderRadius: '999px',
            padding: '5px 10px',
            backgroundColor: 'var(--duo-blue-light)',
            color: 'var(--duo-blue)',
            fontSize: '11px',
            fontWeight: 900,
            cursor: 'pointer',
          }}
        >
          🧪 4개 언어 테스트 예문 8개 넣기
        </button>
      </div>

      {customDecks.length === 0 ? (
        <div className="duo-card" style={{ textAlign: 'center', color: 'var(--duo-text-muted)', fontSize: '13px' }}>
          아직 저장된 자료가 없어요. 위에서 <strong>✨ 샘플 채워보기 → 저장하기</strong>를 눌러 바로 체험해 보세요!
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {customDecks.map((deck) => (
            <DuoCard key={deck.id} interactive={false}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <div>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 900,
                      padding: '2px 7px',
                      borderRadius: '999px',
                      backgroundColor: 'var(--duo-blue-light)',
                      color: 'var(--duo-blue)',
                      marginRight: '6px',
                    }}
                  >
                    {deck.mode === 'dialogue' ? '대화문' : '독해문'} · {deck.items.length}문장
                  </span>
                  <strong style={{ fontSize: '15px', fontWeight: 900 }}>{deck.title}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteDeck(deck.id)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    color: '#afafaf',
                    fontSize: '13px',
                    cursor: 'pointer',
                  }}
                  title="삭제"
                >
                  🗑️
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                <DuoButton
                  variant="outline"
                  onClick={() => setReadingDeck(deck)}
                  style={{ minHeight: '38px', fontSize: '12px', padding: '6px 4px' }}
                >
                  📖 낭독
                </DuoButton>
                <DuoButton
                  variant="orange"
                  onClick={() => onStartVocabFromDeck(deck)}
                  style={{ minHeight: '38px', fontSize: '12px', padding: '6px 4px' }}
                >
                  🔤 단어추출
                </DuoButton>
                <DuoButton
                  variant="blue"
                  onClick={() => {
                    const generated = buildQuestionsFromDeck(deck);
                    onStartCustomLesson(deck.title, generated, deck.speechLang);
                  }}
                  style={{ minHeight: '38px', fontSize: '12px', padding: '6px 4px' }}
                >
                  🎯 문제
                </DuoButton>
              </div>
            </DuoCard>
          ))}
        </div>
      )}
    </div>
  );
}
