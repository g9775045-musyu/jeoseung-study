import React, { useState } from 'react';
import PhoneShell from '../common/PhoneShell';
import DuoButton from '../common/DuoButton';
import DuoCard from '../common/DuoCard';
import { FlagIcon } from '../icons/DuoIcons';
import { OwlCharacter } from '../characters/DuoCharacters';
import { COURSES } from '../../data/courseData';
import { playTapSound } from '../../utils/sound';

const REASONS = [
  { id: 'travel', icon: '✈️', label: '해외 여행을 위해' },
  { id: 'career', icon: '💼', label: '취업 · 커리어 성장' },
  { id: 'brain', icon: '🧠', label: '두뇌 훈련 · 취미' },
  { id: 'culture', icon: '🎬', label: '영화 · 문화 즐기기' },
  { id: 'school', icon: '📚', label: '학교 · 시험 공부' },
];

const DAILY_GOALS = [
  { id: 5, label: '하루 5분', desc: '가볍게 시작해요' },
  { id: 10, label: '하루 10분', desc: '보통 · 가장 많이 선택해요' },
  { id: 15, label: '하루 15분', desc: '진지하게 실력을 쌓아요' },
  { id: 20, label: '하루 20분', desc: '열정적으로 빠르게 성장!' },
];

const LEVELS = [
  { id: 'beginner', icon: '🌱', label: '완전 처음이에요', desc: '기초 단어부터 차근차근 배워요' },
  { id: 'basic', icon: '🌿', label: '기본 단어는 알아요', desc: '짧은 문장 만들기를 연습해요' },
  { id: 'intermediate', icon: '🌳', label: '간단한 대화가 가능해요', desc: '자연스러운 표현을 익혀요' },
];

/**
 * OnboardingFlow - 22단계. 처음 실행(온보딩) 전체 흐름
 * - step 0: 초록 화면 가운데 부엉이와 앱 이름 + 「시작하기」 / 「이미 계정이 있어요」
 * - step 1: 배울 언어 고르기
 * - step 2: 왜 배우는지
 * - step 3: 하루 목표 (5 · 10 · 15 · 20분)
 * - step 4: 현재 실력 → 첫 레슨 바로 시작!
 */
export default function OnboardingFlow({ onCompleteToLesson, onLoginExisting }) {
  const [step, setStep] = useState(0);
  const [selectedLang, setSelectedLang] = useState('en');
  const [selectedReason, setSelectedReason] = useState('travel');
  const [dailyGoal, setDailyGoal] = useState(10);
  const [level, setLevel] = useState('beginner');

  // 0단계: 초록 스플래시 & 시작하기 / 이미 계정이 있어요
  if (step === 0) {
    return (
      <PhoneShell statusBg="#58cc02" statusDark>
        <div className="splash-screen">
          <div style={{ marginTop: 'auto' }}>
            <OwlCharacter size={146} mood="excited" />
            <div className="splash-brand">저승스터디</div>
            <p style={{ margin: '10px 0 0', fontSize: '15px', fontWeight: 700, opacity: 0.94, lineHeight: 1.45 }}>
              안 하면 호통치고, 다시 다정하게 이끌어 주는
              <br />
              나만의 귀여운 저승사자 학습 메이트 🌙
            </p>
          </div>

          <div style={{ width: '100%', marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <DuoButton
              variant="white"
              fullWidth
              style={{
                color: 'var(--duo-green-text)',
                border: 'none',
                boxShadow: '0 4px 0 rgba(0,0,0,0.16)',
              }}
              onClick={() => setStep(1)}
            >
              시작하기
            </DuoButton>

            <DuoButton
              variant="green"
              fullWidth
              style={{
                backgroundColor: 'rgba(255,255,255,0.16)',
                border: '2px solid rgba(255,255,255,0.45)',
                boxShadow: '0 4px 0 rgba(0,0,0,0.12)',
              }}
              onClick={onLoginExisting}
            >
              이미 계정이 있어요
            </DuoButton>
          </div>
        </div>
      </PhoneShell>
    );
  }

  const questionTitles = {
    1: '어떤 언어를 배우고 싶나요?',
    2: '왜 언어를 배우려고 하나요?',
    3: '하루 학습 목표를 정해 볼까요?',
    4: '현재 실력은 어느 정도인가요?',
  };

  const progressPct = Math.round((step / 4) * 100);

  return (
    <PhoneShell>
      <div className="lesson-screen">
        {/* 상단 뒤로가기 + 진행 막대 */}
        <header className="lesson-header">
          <div className="lesson-header__row">
            <button
              type="button"
              className="lesson-close-btn"
              onClick={() => {
                playTapSound();
                setStep((s) => Math.max(0, s - 1));
              }}
              aria-label="이전 단계"
            >
              ←
            </button>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        </header>

        {/* 단계마다 부엉이가 말풍선으로 질문 */}
        <div className="lesson-body">
          <div className="character-bubble-row">
            <OwlCharacter size={76} />
            <div className="speech-bubble" style={{ cursor: 'default' }}>
              <span className="speech-bubble__text">{questionTitles[step]}</span>
            </div>
          </div>

          {/* 1. 배울 언어 고르기 */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {COURSES.map((c) => (
                <DuoCard
                  key={c.code}
                  selected={selectedLang === c.code}
                  onClick={() => setSelectedLang(c.code)}
                  style={{ display: 'flex', alignItems: 'center', gap: '14px' }}
                >
                  <FlagIcon code={c.code} size={34} />
                  <div>
                    <div style={{ fontWeight: 900, fontSize: '16px' }}>{c.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--duo-text-muted)' }}>{c.learners}</div>
                  </div>
                </DuoCard>
              ))}
            </div>
          )}

          {/* 2. 왜 배우는지 */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {REASONS.map((r) => (
                <DuoCard
                  key={r.id}
                  selected={selectedReason === r.id}
                  onClick={() => setSelectedReason(r.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
                >
                  <span style={{ fontSize: '24px' }}>{r.icon}</span>
                  <span style={{ fontWeight: 800, fontSize: '15px' }}>{r.label}</span>
                </DuoCard>
              ))}
            </div>
          )}

          {/* 3. 하루 목표 (5 · 10 · 15 · 20분) */}
          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {DAILY_GOALS.map((g) => (
                <DuoCard
                  key={g.id}
                  selected={dailyGoal === g.id}
                  onClick={() => setDailyGoal(g.id)}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <strong style={{ fontSize: '16px', fontWeight: 900 }}>{g.label}</strong>
                  <span style={{ fontSize: '13px', color: 'var(--duo-text-muted)' }}>{g.desc}</span>
                </DuoCard>
              ))}
            </div>
          )}

          {/* 4. 현재 실력 */}
          {step === 4 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {LEVELS.map((lv) => (
                <DuoCard
                  key={lv.id}
                  selected={level === lv.id}
                  onClick={() => setLevel(lv.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
                >
                  <span style={{ fontSize: '28px' }}>{lv.icon}</span>
                  <div>
                    <div style={{ fontWeight: 900, fontSize: '15px' }}>{lv.label}</div>
                    <div style={{ fontSize: '12px', color: 'var(--duo-text-muted)' }}>{lv.desc}</div>
                  </div>
                </DuoCard>
              ))}
            </div>
          )}
        </div>

        {/* 하단 계속하기 / 첫 레슨 시작 버튼 */}
        <footer className="lesson-footer">
          <DuoButton
            variant="green"
            fullWidth
            onClick={() => {
              if (step < 4) {
                setStep((s) => s + 1);
              } else {
                onCompleteToLesson({ courseCode: selectedLang, dailyGoal });
              }
            }}
          >
            {step < 4 ? '계속하기' : '첫 레슨 시작하기!'}
          </DuoButton>
        </footer>
      </div>
    </PhoneShell>
  );
}
