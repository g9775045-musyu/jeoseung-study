import React, { useEffect, useMemo, useRef, useState } from 'react';
import PhoneShell from '../common/PhoneShell';
import DuoButton from '../common/DuoButton';
import DuoCard from '../common/DuoCard';
import ReaperCharacter from '../characters/ReaperCharacter';
import { BUILTIN_VOCAB_BY_LANG } from '../../utils/vocabExtractor';
import {
  playCompleteSound,
  playCorrectSound,
  playReaperAngrySound,
  playReaperGentleSound,
  playTapSound,
  playWrongSound,
  speakText,
} from '../../utils/sound';

/**
 * VocabPracticeScreen - 단어 연습 모드 (플래시카드 + 4지선다 발음·뜻 퀴즈)
 * - 독해문/대화문에서 자동 추출한 단어 또는 언어별 핵심 단어장을
 *   Microsoft Neural 원어민 발음과 한국어 해석으로 집중 연습합니다.
 */
export default function VocabPracticeScreen({
  title = '단어 연습 모드',
  langCode = 'en',
  speechLang = 'en-US',
  initialWords = [],
  isLoadingMeanings = false,
  onExit,
  onCompleteXp,
}) {
  const [words, setWords] = useState(initialWords);
  const [mode, setMode] = useState('flashcard'); // 'flashcard' | 'quiz'
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [masteredSet, setMasteredSet] = useState(() => new Set());

  // 뜻 직접 수정 상태
  const [editingMeaning, setEditingMeaning] = useState(false);
  const [meaningDraft, setMeaningDraft] = useState('');

  // 4지선다 퀴즈 상태
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [quizFeedback, setQuizFeedback] = useState(null); // 'correct' | 'wrong' | null
  const [reaperPhase, setReaperPhase] = useState('calm');
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const reaperTimerRef = useRef(null);

  // 외부에서 자동 번역이 완료되어 initialWords가 갱신되면 반영
  useEffect(() => {
    setWords(initialWords);
  }, [initialWords]);

  useEffect(() => {
    return () => {
      if (reaperTimerRef.current) clearTimeout(reaperTimerRef.current);
    };
  }, []);

  const currentItem = words[index];

  // 새 단어 카드가 나타날 때 원어민 발음 자동 재생
  useEffect(() => {
    if (!currentItem || finished) return;
    const t = setTimeout(() => {
      speakText(currentItem.word, { lang: speechLang, slow: false });
    }, 220);
    return () => clearTimeout(t);
  }, [index, mode, finished, currentItem?.word, speechLang]);

  // 4지선다 보기 생성 (현재 단어 뜻 + 다른 단어/내장 사전에서 오답 3개)
  const quizChoices = useMemo(() => {
    if (!currentItem) return [];
    const correctMeaning = currentItem.meaning || '뜻 확인 필요';
    const pool = [
      ...words.map((w) => w.meaning),
      ...(BUILTIN_VOCAB_BY_LANG[langCode] || BUILTIN_VOCAB_BY_LANG.en).map((w) => w.meaning),
      '감사합니다',
      '약속하다',
      '천천히',
      '여행하다',
    ].filter((m) => m && m !== correctMeaning);

    const uniqueDistractors = Array.from(new Set(pool))
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    return [correctMeaning, ...uniqueDistractors].sort(() => Math.random() - 0.5);
  }, [index, mode, currentItem?.word, currentItem?.meaning, langCode, words.length]);

  const handleSaveEditedMeaning = () => {
    setWords((prev) =>
      prev.map((w, i) => (i === index ? { ...w, meaning: meaningDraft.trim() } : w))
    );
    setEditingMeaning(false);
  };

  const handleFlashcardNext = (isMastered) => {
    playTapSound();
    if (isMastered && currentItem) {
      setMasteredSet((prev) => new Set(prev).add(currentItem.word));
    }
    setFlipped(false);
    setEditingMeaning(false);

    if (index + 1 >= words.length) {
      playCompleteSound();
      setFinished(true);
      if (onCompleteXp) onCompleteXp(10);
    } else {
      setIndex((i) => i + 1);
    }
  };

  const handleQuizSelect = (choice) => {
    if (quizFeedback || !currentItem) return;
    setSelectedChoice(choice);
    const isCorrect = choice === (currentItem.meaning || '뜻 확인 필요');

    if (isCorrect) {
      playCorrectSound();
      setQuizFeedback('correct');
      setReaperPhase('happy');
      setQuizCorrectCount((c) => c + 1);
      setMasteredSet((prev) => new Set(prev).add(currentItem.word));
    } else {
      playWrongSound();
      playReaperAngrySound();
      setQuizFeedback('wrong');
      setReaperPhase('angry');
      if (reaperTimerRef.current) clearTimeout(reaperTimerRef.current);
      reaperTimerRef.current = setTimeout(() => {
        setReaperPhase('gentle');
        playReaperGentleSound();
      }, 1500);
    }
  };

  const handleQuizNext = () => {
    setSelectedChoice(null);
    setQuizFeedback(null);
    setReaperPhase('calm');
    if (reaperTimerRef.current) clearTimeout(reaperTimerRef.current);

    if (index + 1 >= words.length) {
      playCompleteSound();
      setFinished(true);
      if (onCompleteXp) onCompleteXp(15);
    } else {
      setIndex((i) => i + 1);
    }
  };

  if (!words.length) {
    return (
      <PhoneShell>
        <div style={{ flex: 1, padding: '28px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '14px' }}>
          <ReaperCharacter size={100} mood="gentle" />
          <h2 style={{ fontSize: '20px', fontWeight: 900 }}>추출할 단어가 부족해요</h2>
          <p style={{ margin: 0, fontSize: '14px', color: 'var(--duo-text-muted)' }}>
            문장이 조금 더 긴 대화문이나 독해문을 넣어 보세요!
          </p>
          <DuoButton variant="blue" fullWidth onClick={onExit}>
            돌아가기
          </DuoButton>
        </div>
      </PhoneShell>
    );
  }

  // 단어 연습 완료 축하 화면
  if (finished) {
    return (
      <PhoneShell>
        <div className="celebration-screen" style={{ justifyContent: 'center', textAlign: 'center', gap: '16px' }}>
          <ReaperCharacter size={136} mood="happy" />
          <h1 className="celebration-title-yellow" style={{ fontSize: '26px' }}>
            단어 연습 완료! 🎉
          </h1>
          <p style={{ margin: 0, fontSize: '15px', color: 'var(--duo-text-muted)', fontWeight: 700 }}>
            총 {words.length}개 중 <strong>{masteredSet.size}개</strong>의 단어를 익혔어요!
            {mode === 'quiz' ? ` (퀴즈 정답 ${quizCorrectCount}/${words.length})` : ''}
          </p>
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
            <DuoButton
              variant="blue"
              fullWidth
              onClick={() => {
                setIndex(0);
                setFinished(false);
                setFlipped(false);
                setMode((m) => (m === 'flashcard' ? 'quiz' : 'flashcard'));
              }}
            >
              {mode === 'flashcard' ? '🎯 방금 외운 단어 4지선다 퀴즈 풀기' : '🃏 플래시카드로 한 번 더 복습'}
            </DuoButton>
            <DuoButton variant="green" fullWidth onClick={onExit}>
              학습실로 돌아가기
            </DuoButton>
          </div>
        </div>
      </PhoneShell>
    );
  }

  const progressPct = Math.max(8, Math.round(((index + 1) / words.length) * 100));

  return (
    <PhoneShell>
      <div className="lesson-screen">
        {/* 상단 헤더 */}
        <header className="lesson-header">
          <div className="lesson-header__row">
            <button type="button" className="lesson-close-btn" onClick={onExit} aria-label="단어 연습 닫기">
              ✕
            </button>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
            <span style={{ fontSize: '13px', fontWeight: 900, color: 'var(--duo-text-muted)' }}>
              {index + 1}/{words.length}
            </span>
          </div>

          {/* 플래시카드 / 4지선다 퀴즈 전환 탭 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginTop: '6px' }}>
            <button
              type="button"
              className={`section-pill-btn ${mode === 'flashcard' ? 'section-pill-btn--active' : ''}`}
              onClick={() => {
                playTapSound();
                setMode('flashcard');
                setFlipped(false);
                setQuizFeedback(null);
              }}
            >
              🃏 플래시카드
            </button>
            <button
              type="button"
              className={`section-pill-btn ${mode === 'quiz' ? 'section-pill-btn--active' : ''}`}
              onClick={() => {
                playTapSound();
                setMode('quiz');
                setSelectedChoice(null);
                setQuizFeedback(null);
              }}
            >
              🎯 발음·뜻 퀴즈
            </button>
          </div>
        </header>

        {/* 본문 */}
        <div className="lesson-body" style={{ paddingTop: '8px' }}>
          <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--duo-blue)', marginBottom: '8px' }}>
            🔤 {title} {isLoadingMeanings ? '· 한국어 해석 불러오는 중...' : ''}
          </div>

          {/* 모드 1: 플래시카드 */}
          {mode === 'flashcard' && currentItem && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div
                className="duo-card duo-card--interactive"
                onClick={() => {
                  playTapSound();
                  setFlipped((f) => !f);
                }}
                style={{
                  flex: 1,
                  minHeight: '250px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: '22px 16px',
                  backgroundColor: flipped ? 'var(--duo-blue-light)' : 'var(--duo-white)',
                  borderColor: flipped ? 'var(--duo-blue-border)' : 'var(--duo-border)',
                }}
              >
                <span style={{ fontSize: '11px', fontWeight: 900, color: 'var(--duo-text-muted)', marginBottom: '10px' }}>
                  {flipped ? '한국어 해석 (탭하면 앞면)' : '카드를 탭해서 한국어 해석 확인'}
                </span>

                <div style={{ fontSize: '32px', fontWeight: 900, color: 'var(--duo-text)', wordBreak: 'break-word' }}>
                  {currentItem.word}
                </div>

                {/* 발음 듣기 버튼 2개 */}
                <div
                  style={{ display: 'flex', gap: '8px', marginTop: '14px' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => speakText(currentItem.word, { lang: speechLang, slow: false })}
                    style={{
                      border: 'none',
                      borderRadius: '12px',
                      padding: '8px 14px',
                      backgroundColor: 'var(--duo-blue)',
                      color: '#ffffff',
                      fontWeight: 900,
                      fontSize: '13px',
                      cursor: 'pointer',
                    }}
                  >
                    🔊 원어민 발음
                  </button>
                  <button
                    type="button"
                    onClick={() => speakText(currentItem.word, { lang: speechLang, slow: true })}
                    style={{
                      border: 'none',
                      borderRadius: '12px',
                      padding: '8px 12px',
                      backgroundColor: 'var(--duo-surface)',
                      color: 'var(--duo-text)',
                      fontWeight: 900,
                      fontSize: '13px',
                      cursor: 'pointer',
                    }}
                  >
                    🐢 느리게
                  </button>
                </div>

                {/* 뒤집었을 때 한국어 해석 + 직접 수정 */}
                {flipped && (
                  <div style={{ marginTop: '18px', width: '100%' }} onClick={(e) => e.stopPropagation()}>
                    {editingMeaning ? (
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <input
                          type="text"
                          value={meaningDraft}
                          onChange={(e) => setMeaningDraft(e.target.value)}
                          placeholder="한국어 뜻 입력"
                          style={{
                            flex: 1,
                            padding: '8px 10px',
                            borderRadius: '10px',
                            border: '2px solid var(--duo-blue)',
                            fontSize: '14px',
                          }}
                        />
                        <DuoButton variant="green" onClick={handleSaveEditedMeaning} style={{ minHeight: '36px', padding: '6px 12px' }}>
                          저장
                        </DuoButton>
                      </div>
                    ) : (
                      <>
                        <div style={{ fontSize: '21px', fontWeight: 900, color: 'var(--duo-blue)' }}>
                          {currentItem.meaning || '(뜻을 직접 입력해 보세요)'}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setMeaningDraft(currentItem.meaning || '');
                            setEditingMeaning(true);
                          }}
                          style={{
                            marginTop: '6px',
                            border: 'none',
                            background: 'transparent',
                            color: 'var(--duo-text-muted)',
                            fontSize: '11px',
                            fontWeight: 800,
                            cursor: 'pointer',
                          }}
                        >
                          ✏️ 뜻 직접 수정하기
                        </button>
                      </>
                    )}
                  </div>
                )}

                {/* 추출된 원래 예문 */}
                {currentItem.example && (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      speakText(currentItem.example, { lang: speechLang, slow: false });
                    }}
                    style={{
                      marginTop: '16px',
                      padding: '10px 12px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(0,0,0,0.04)',
                      fontSize: '13px',
                      fontWeight: 700,
                      color: 'var(--duo-text-muted)',
                      width: '100%',
                      cursor: 'pointer',
                    }}
                  >
                    💬 예문: {currentItem.example} 🔊
                  </div>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <DuoButton variant="outline" onClick={() => handleFlashcardNext(false)}>
                  🔁 다시 볼래요
                </DuoButton>
                <DuoButton variant="green" onClick={() => handleFlashcardNext(true)}>
                  ✓ 외웠어요!
                </DuoButton>
              </div>
            </div>
          )}

          {/* 모드 2: 4지선다 발음·뜻 퀴즈 */}
          {mode === 'quiz' && currentItem && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="duo-card" style={{ textAlign: 'center', padding: '18px 14px' }}>
                <div style={{ fontSize: '12px', color: 'var(--duo-text-muted)', marginBottom: '6px' }}>
                  발음을 듣고 알맞은 한국어 해석을 고르세요
                </div>
                <div style={{ fontSize: '28px', fontWeight: 900, marginBottom: '10px' }}>
                  {currentItem.word}
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => speakText(currentItem.word, { lang: speechLang, slow: false })}
                    style={{
                      border: 'none',
                      borderRadius: '12px',
                      padding: '7px 14px',
                      backgroundColor: 'var(--duo-blue)',
                      color: '#ffffff',
                      fontWeight: 900,
                      fontSize: '13px',
                      cursor: 'pointer',
                    }}
                  >
                    🔊 다시 듣기
                  </button>
                  <button
                    type="button"
                    onClick={() => speakText(currentItem.word, { lang: speechLang, slow: true })}
                    style={{
                      border: 'none',
                      borderRadius: '12px',
                      padding: '7px 12px',
                      backgroundColor: 'var(--duo-surface)',
                      color: 'var(--duo-text)',
                      fontWeight: 900,
                      fontSize: '13px',
                      cursor: 'pointer',
                    }}
                  >
                    🐢 느리게
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {quizChoices.map((choice) => {
                  const isCorrectChoice = choice === (currentItem.meaning || '뜻 확인 필요');
                  const isPicked = selectedChoice === choice;
                  let borderColor = undefined;
                  if (quizFeedback && isCorrectChoice) borderColor = 'var(--duo-green)';
                  else if (quizFeedback === 'wrong' && isPicked) borderColor = 'var(--duo-red)';

                  return (
                    <DuoCard
                      key={choice}
                      selected={!quizFeedback && isPicked}
                      interactive={!quizFeedback}
                      onClick={() => handleQuizSelect(choice)}
                      style={{
                        fontWeight: 800,
                        fontSize: '15px',
                        textAlign: 'center',
                        borderColor,
                      }}
                    >
                      {choice}
                    </DuoCard>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 퀴즈 정답/오답 3D 저승사자 피드백 띠 */}
        {mode === 'quiz' && quizFeedback && (
          <div
            className={`feedback-banner ${
              quizFeedback === 'correct' ? 'feedback-banner--correct' : 'feedback-banner--wrong'
            }`}
          >
            <div
              className={`reaper-mentor-box ${
                quizFeedback === 'correct'
                  ? ''
                  : reaperPhase === 'angry'
                    ? 'reaper-mentor-box--angry'
                    : 'reaper-mentor-box--gentle'
              }`}
              style={
                quizFeedback === 'correct'
                  ? { backgroundColor: 'rgba(255,255,255,0.75)', border: '2px solid var(--duo-green)', color: 'var(--duo-green-text)' }
                  : undefined
              }
            >
              <ReaperCharacter
                size={54}
                mood={quizFeedback === 'correct' ? 'happy' : reaperPhase === 'angry' ? 'angry' : 'gentle'}
              />
              <div style={{ flex: 1, fontSize: '13px', fontWeight: 800, lineHeight: 1.4 }}>
                {quizFeedback === 'correct'
                  ? `✨ 정답! "${currentItem.word}" = ${currentItem.meaning}`
                  : reaperPhase === 'angry'
                    ? `⚡ 어허! "${currentItem.word}"의 뜻을 놓쳤구나!`
                    : `🌙 괜찮아, 정답은 "${currentItem.meaning}"란다. 발음을 한 번 더 들어보렴!`}
              </div>
            </div>

            <DuoButton
              variant={quizFeedback === 'correct' ? 'green' : 'red'}
              fullWidth
              onClick={handleQuizNext}
            >
              다음 단어
            </DuoButton>
          </div>
        )}
      </div>
    </PhoneShell>
  );
}
