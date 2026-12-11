import React, { useEffect, useRef, useState } from 'react';
import PhoneShell from '../common/PhoneShell';
import DuoButton from '../common/DuoButton';
import { GemIcon, HeartIcon } from '../icons/DuoIcons';
import ReaperCharacter from '../characters/ReaperCharacter';
import {
  ImageChoiceQuestion,
  ListenTypeQuestion,
  SpeakQuestion,
  TranslateQuestion,
} from './QuestionViews';
import { LESSON_QUESTIONS, PRAISE_MESSAGES } from '../../data/lessonData';
import {
  playCompleteSound,
  playCorrectSound,
  playReaperAngrySound,
  playReaperGentleSound,
  playTapSound,
  playWrongSound,
} from '../../utils/sound';

/** 문자열 비교 시 대소문자·기호 차이를 너그럽게 정규화하는 도우미 함수 */
function normalizeText(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[.,!?']/g, '')
    .replace(/\s+/g, ' ');
}

/**
 * LessonScreen - 7~13단계 핵심 레슨 화면
 * - 7단계: X 닫기 · 0.5s 진행 막대(흰 반사광) · 연속 정답 주황 모드 · 빨간 하트
 * - 8~11단계: 그림 고르기 · 문장 번역 · 말하기 · 듣고 쓰기 10문제
 * - 12단계: 0.2s 슬라이드 업 정답/오답 띠 (칭찬 4종, 의미 표시, 공유/말풍선/신고 아이콘)
 * - 13단계: 틀릴 때마다 하트 1개 감소, 0개 시 충전 창 표시
 */
export default function LessonScreen({
  lessonTitle = '카페에서 주문하기',
  questions = LESSON_QUESTIONS,
  speechLang = 'en-US',
  hearts,
  nextHeartText,
  demoMode = false,
  onLoseHeart,
  onRecordMistake,
  onRefillHeartsFree,
  onGainPracticeHeart,
  onExit,
  onComplete,
}) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [combo, setCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [startTime] = useState(() => Date.now());

  // 문제 유형별 사용자 입력 상태
  const [selectedImageId, setSelectedImageId] = useState(null);
  const [selectedWordIndexes, setSelectedWordIndexes] = useState([]);
  const [typedText, setTypedText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [spokenResult, setSpokenResult] = useState('');

  // 정답/오답 피드백 상태: { isCorrect, title, correctAnswerText, meaning } | null
  const [feedback, setFeedback] = useState(null);
  const [heartShake, setHeartShake] = useState(false);

  // Phase B: 저승사자 2단계 감정 상태 ('angry' -> 1.6초 뒤 'gentle') & 중도 이탈 확인 창
  const [reaperPhase, setReaperPhase] = useState('calm');
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [exitReaperPhase, setExitReaperPhase] = useState('angry');

  const speakTimerRef = useRef(null);
  const reaperTimerRef = useRef(null);
  const exitTimerRef = useRef(null);
  // 데모 모드에서는 3문제만 빠르게 자동 시연 후 레슨 완료로 넘어갑니다.
  const sourceQuestions = questions && questions.length > 0 ? questions : LESSON_QUESTIONS;
  const activeQuestions = demoMode ? sourceQuestions.slice(0, 3) : sourceQuestions;
  const question = activeQuestions[currentIdx];
  const totalCount = activeQuestions.length;

  // 진행률(%) 계산: 현재 풀고 있는 문제 + 피드백 확인 완료 시 한 칸 전진
  const completedSteps = currentIdx + (feedback ? 1 : 0);
  const progressPercent = Math.max(6, Math.round((completedSteps / totalCount) * 100));
  const isComboMode = combo >= 2;

  useEffect(() => {
    return () => {
      if (speakTimerRef.current) clearTimeout(speakTimerRef.current);
      if (reaperTimerRef.current) clearTimeout(reaperTimerRef.current);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, []);

  // 25단계: ?demo=1 자동 시연 모드 (정답 선택 → 확인 → 계속하기 자동 진행)
  useEffect(() => {
    if (!demoMode) return undefined;

    if (!feedback) {
      const t1 = setTimeout(() => {
        if (question.type === 'image_choice') {
          setSelectedImageId(question.correctId);
        } else if (question.type === 'translate') {
          const indexes = question.answerWords.map((w) => question.wordBank.indexOf(w));
          setSelectedWordIndexes(indexes.filter((i) => i >= 0));
        } else if (question.type === 'speak') {
          setSpokenResult(question.targetText);
        } else if (question.type === 'listen_type') {
          setTypedText(question.displayAnswer);
        }
      }, 650);

      const t2 = setTimeout(() => {
        applyJudgement(true, '');
      }, 1400);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }

    const t3 = setTimeout(() => {
      goNextQuestion();
    }, 1100);
    return () => clearTimeout(t3);
  }, [demoMode, currentIdx, feedback]);

  // 다음 문제로 넘어갈 때 입력 상태 초기화
  const resetQuestionInput = () => {
    setSelectedImageId(null);
    setSelectedWordIndexes([]);
    setTypedText('');
    setIsListening(false);
    setSpokenResult('');
    setFeedback(null);
    setReaperPhase('calm');
    if (reaperTimerRef.current) clearTimeout(reaperTimerRef.current);
  };

  // X(나가기) 버튼 클릭 시: 저승사자가 무섭게 호통 -> 1.5초 뒤 부드럽게 인도
  const handleRequestExit = () => {
    if (demoMode) {
      onExit();
      return;
    }
    playReaperAngrySound();
    setExitReaperPhase('angry');
    setShowExitConfirm(true);
    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    exitTimerRef.current = setTimeout(() => {
      setExitReaperPhase('gentle');
      playReaperGentleSound();
    }, 1500);
  };

  // 현재 문제에서 "확인" 버튼이 활성화될 수 있는지 판단
  const canCheck = (() => {
    if (feedback) return false;
    if (question.type === 'image_choice') return Boolean(selectedImageId);
    if (question.type === 'translate') return selectedWordIndexes.length > 0;
    if (question.type === 'listen_type') return typedText.trim().length > 0;
    if (question.type === 'speak') return Boolean(spokenResult);
    return false;
  })();

  // 정답/오답 판정 공통 처리
  const applyJudgement = (isCorrect, correctAnswerText) => {
    if (isCorrect) {
      playCorrectSound();
      const praise = PRAISE_MESSAGES[currentIdx % PRAISE_MESSAGES.length];
      setCombo((c) => c + 1);
      setCorrectCount((cnt) => cnt + 1);
      setFeedback({
        isCorrect: true,
        title: praise,
        correctAnswerText: '',
        meaning: question.meaning || '',
      });
    } else {
      playWrongSound();
      playReaperAngrySound();
      setReaperPhase('angry');
      if (reaperTimerRef.current) clearTimeout(reaperTimerRef.current);
      // 1.6초 뒤 무섭게 화낸 표정이 스르르 풀리며 청사초롱으로 부드럽게 인도합니다.
      reaperTimerRef.current = setTimeout(() => {
        setReaperPhase('gentle');
        playReaperGentleSound();
      }, 1600);

      setCombo(0);
      setHeartShake(true);
      setTimeout(() => setHeartShake(false), 500);
      onLoseHeart();
      if (onRecordMistake) onRecordMistake(question);
      setFeedback({
        isCorrect: false,
        title: '정답:',
        correctAnswerText,
        meaning: question.meaning || '',
      });
    }
  };

  // '확인' 버튼 클릭 시 채점
  const handleCheck = () => {
    if (!canCheck) return;

    if (question.type === 'image_choice') {
      const correctOption = question.options.find((o) => o.id === question.correctId);
      applyJudgement(selectedImageId === question.correctId, correctOption?.label || '');
      return;
    }

    if (question.type === 'translate') {
      const userSentence = selectedWordIndexes.map((i) => question.wordBank[i]).join(' ');
      const targetSentence = question.answerWords.join(' ');
      applyJudgement(
        normalizeText(userSentence) === normalizeText(targetSentence),
        targetSentence
      );
      return;
    }

    if (question.type === 'listen_type') {
      const normalized = normalizeText(typedText);
      const isOk = question.acceptedAnswers.some((ans) => normalizeText(ans) === normalized);
      applyJudgement(isOk, question.displayAnswer);
      return;
    }

    if (question.type === 'speak') {
      const isOk = normalizeText(spokenResult).includes(normalizeText(question.targetText));
      applyJudgement(isOk, question.targetText);
    }
  };

  // 10단계: 말하기 버튼 클릭 (실제 음성 인식 시도 + 미지원 PC 환경 자동 시뮬레이션)
  const handleStartSpeak = () => {
    if (isListening || feedback) return;
    playTapSound();
    setIsListening(true);

    const SpeechRecognition =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = speechLang;
        recognition.interimResults = false;
        let resolved = false;

        recognition.onresult = (event) => {
          resolved = true;
          const transcript = event.results[0]?.[0]?.transcript || question.targetText;
          setIsListening(false);
          setSpokenResult(transcript);
          const isOk = normalizeText(transcript).includes(normalizeText(question.targetText));
          applyJudgement(isOk, question.targetText);
        };

        recognition.onerror = () => {
          if (resolved) return;
          resolved = true;
          // 마이크 권한 거부/미연결 시 초보자 체험을 위해 1.5초 후 시뮬레이션 판정
          speakTimerRef.current = setTimeout(() => {
            setIsListening(false);
            setSpokenResult(question.targetText);
            applyJudgement(true, question.targetText);
          }, 1200);
        };

        recognition.onend = () => {
          if (!resolved) {
            setIsListening(false);
          }
        };

        recognition.start();
        return;
      } catch {
        // 아래 폴백으로 진행
      }
    }

    // 음성 인식 미지원 브라우저용 1.8초 파형 출렁임 체험
    speakTimerRef.current = setTimeout(() => {
      setIsListening(false);
      setSpokenResult(question.targetText);
      applyJudgement(true, question.targetText);
    }, 1800);
  };

  // '지금은 말할 수 없어요' 클릭 시 건너뛰기
  const handleSkipSpeak = () => {
    playTapSound();
    goNextQuestion();
  };

  // 다음 문제로 이동 또는 레슨 완료
  const goNextQuestion = () => {
    if (currentIdx + 1 >= totalCount) {
      playCompleteSound();
      const elapsedSec = Math.max(10, Math.round((Date.now() - startTime) / 1000));
      const accuracy = Math.round((correctCount / totalCount) * 100);
      onComplete({
        xp: 10 + Math.round(accuracy / 20),
        elapsedSec,
        accuracy,
        lessonTitle,
      });
      return;
    }

    setCurrentIdx((prev) => prev + 1);
    resetQuestionInput();
  };

  return (
    <PhoneShell>
      <div className="lesson-screen">
        {/* 7단계. 레슨 머리 */}
        <header className="lesson-header">
          <div className="lesson-header__row">
            <button
              type="button"
              className="lesson-close-btn"
              aria-label="레슨 나가기"
              onClick={handleRequestExit}
            >
              ✕
            </button>

            <div className="progress-track" aria-label={`진행률 ${progressPercent}%`}>
              <div
                className={`progress-fill ${isComboMode ? 'progress-fill--combo' : ''}`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className={`lesson-heart-badge ${heartShake ? 'lesson-heart-badge--shake' : ''}`}>
              <HeartIcon size={24} broken={hearts === 0} />
              <span>{hearts}</span>
            </div>
          </div>

          {/* 연속 정답 시 주황 글씨 표시 */}
          <div className="combo-label">
            {isComboMode ? `🔥 ${combo}번 연속 정답!` : ''}
          </div>
        </header>

        {/* 8~11단계. 문제 본문 */}
        <div className="lesson-body">
          {question.type === 'image_choice' && (
            <ImageChoiceQuestion
              question={question}
              selectedId={selectedImageId}
              disabled={Boolean(feedback)}
              speechLang={speechLang}
              onSelect={setSelectedImageId}
            />
          )}

          {question.type === 'translate' && (
            <TranslateQuestion
              question={question}
              selectedIndexes={selectedWordIndexes}
              disabled={Boolean(feedback)}
              onToggleIndex={(idx) =>
                setSelectedWordIndexes((prev) =>
                  prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
                )
              }
            />
          )}

          {question.type === 'speak' && (
            <SpeakQuestion
              question={question}
              isListening={isListening}
              spokenResult={spokenResult}
              disabled={Boolean(feedback)}
              speechLang={speechLang}
              onStartSpeak={handleStartSpeak}
              onSkipSpeak={handleSkipSpeak}
            />
          )}

          {question.type === 'listen_type' && (
            <ListenTypeQuestion
              question={question}
              value={typedText}
              disabled={Boolean(feedback)}
              speechLang={speechLang}
              onChange={setTypedText}
            />
          )}
        </div>

        {/* 하단 확인 버튼 (피드백이 떠 있지 않을 때) */}
        <footer className="lesson-footer">
          <DuoButton
            variant="green"
            fullWidth
            disabled={!canCheck}
            silent
            onClick={handleCheck}
          >
            확인
          </DuoButton>
        </footer>

        {/* 12단계. 정답 / 오답 피드백 띠 (0.2초 만에 아래에서 올라옴) */}
        {feedback && (
          <div
            className={`feedback-banner ${
              feedback.isCorrect ? 'feedback-banner--correct' : 'feedback-banner--wrong'
            }`}
          >
            <div className="feedback-banner__top">
              <div className="feedback-banner__title-row">
                <span className="feedback-circle">{feedback.isCorrect ? '✓' : '✕'}</span>
                <strong style={{ fontSize: '20px', fontWeight: 900 }}>{feedback.title}</strong>
              </div>

              {/* 오른쪽 공유 · 말풍선 · 신고 아이콘 */}
              <div className="feedback-actions" aria-label="피드백 도구">
                <button type="button" className="feedback-icon-btn" title="공유">
                  ↗
                </button>
                <button type="button" className="feedback-icon-btn" title="토론">
                  💬
                </button>
                <button type="button" className="feedback-icon-btn" title="신고">
                  ⚑
                </button>
              </div>
            </div>

            {/* 정답 시 활짝 웃는 저승사자 칭찬 박스 */}
            {feedback.isCorrect && (
              <div
                className="reaper-mentor-box"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.72)',
                  border: '2px solid var(--duo-green)',
                  color: 'var(--duo-green-text)',
                }}
              >
                <ReaperCharacter size={56} mood="happy" />
                <div style={{ flex: 1, fontSize: '13px', fontWeight: 800, lineHeight: 1.4 }}>
                  ✨ 아주 훌륭하구나! 이 기세로 계속 등불을 밝히거라!
                </div>
              </div>
            )}

            {/* Phase B: 오답 시 저승사자 2단계 감정 멘트 (무섭게 화냄 → 부드럽게 인도) */}
            {!feedback.isCorrect && (
              <div
                className={`reaper-mentor-box ${
                  reaperPhase === 'angry'
                    ? 'reaper-mentor-box--angry'
                    : 'reaper-mentor-box--gentle'
                }`}
              >
                <ReaperCharacter size={58} mood={reaperPhase === 'angry' ? 'angry' : 'gentle'} />
                <div style={{ flex: 1, fontSize: '13px', fontWeight: 800, lineHeight: 1.4 }}>
                  {reaperPhase === 'angry'
                    ? '⚡ 어허! 방금 그 단어, 명부에 적을 뻔했다! 정신 바짝 차리거라!'
                    : '🌙 ...흠, 괜찮아. 등불 아래서 아래 정답을 한 번 더 보고 천천히 익혀보렴.'}
                </div>
              </div>
            )}

            {/* 오답 시 맞는 답 표시 / 정답 시 의미 표시 */}
            {!feedback.isCorrect && feedback.correctAnswerText && (
              <div className="feedback-sub" style={{ fontSize: '16px', fontWeight: 800 }}>
                {feedback.correctAnswerText}
              </div>
            )}
            {feedback.isCorrect && feedback.meaning && (
              <div className="feedback-sub">의미: {feedback.meaning}</div>
            )}

            <DuoButton
              variant={feedback.isCorrect ? 'green' : 'red'}
              fullWidth
              onClick={goNextQuestion}
            >
              계속하기
            </DuoButton>
          </div>
        )}

        {/* Phase B: 레슨 도중 나가기(X) 시 저승사자 이탈 방지 모달 (화냄 → 부드러운 인도) */}
        {showExitConfirm && (
          <div className="duo-modal-backdrop" onClick={() => setShowExitConfirm(false)}>
            <div
              className="duo-modal-sheet"
              style={{ textAlign: 'center' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ marginBottom: '8px' }}>
                <ReaperCharacter size={108} mood={exitReaperPhase} />
              </div>

              <h2
                style={{
                  fontSize: '21px',
                  fontWeight: 900,
                  marginBottom: '8px',
                  color: exitReaperPhase === 'angry' ? 'var(--duo-red)' : 'var(--duo-text)',
                }}
              >
                {exitReaperPhase === 'angry'
                  ? '어딜 도망가려 하느냐!! ⚡'
                  : '잠시 쉬고 싶은 게냐... 🌙'}
              </h2>

              <p
                style={{
                  margin: '0 0 20px',
                  fontSize: '14px',
                  color: 'var(--duo-text-muted)',
                  lineHeight: 1.5,
                }}
              >
                {exitReaperPhase === 'angry'
                  ? '지금 나가면 지금까지 푼 오늘의 공부 기록이 모두 사라진다!'
                  : '무리하지 않아도 괜찮아. 딱 몇 문제만 더 같이 풀어볼까, 아니면 잠시 쉬었다 오겠니?'}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <DuoButton
                  variant="green"
                  fullWidth
                  onClick={() => setShowExitConfirm(false)}
                >
                  등불 따라 계속 공부하기 🌙
                </DuoButton>
                <button
                  type="button"
                  className="skip-speak-btn"
                  style={{ marginTop: '2px' }}
                  onClick={() => {
                    setShowExitConfirm(false);
                    onExit();
                  }}
                >
                  잠시 쉬고 나갈래요
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 13단계. 하트가 0개가 되었을 때 뜨는 충전 모달 */}
        {hearts <= 0 && (
          <div className="duo-modal-backdrop">
            <div className="duo-modal-sheet" style={{ textAlign: 'center' }}>
              <div style={{ marginBottom: '10px' }}>
                <HeartIcon size={54} broken />
              </div>
              <h2 style={{ fontSize: '22px', fontWeight: 900, marginBottom: '6px' }}>
                하트가 다 떨어졌어요!
              </h2>
              <p
                style={{
                  margin: '0 0 18px',
                  fontSize: '14px',
                  color: 'var(--duo-text-muted)',
                  lineHeight: 1.5,
                }}
              >
                다음 하트 자동 충전까지 <strong>{nextHeartText}</strong> 남았어요.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <DuoButton
                  variant="green"
                  fullWidth
                  onClick={onRefillHeartsFree}
                >
                  ❤️ 하트 가득 채우고 계속 공부하기 (무료)
                </DuoButton>

                <DuoButton variant="blue" fullWidth onClick={onGainPracticeHeart}>
                  하트 +1 회복해서 이어 풀기
                </DuoButton>

                <button
                  type="button"
                  className="skip-speak-btn"
                  style={{ marginTop: '4px' }}
                  onClick={onExit}
                >
                  레슨 그만두기
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </PhoneShell>
  );
}
