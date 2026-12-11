import React from 'react';
import DuoButton from '../common/DuoButton';
import ReaperCharacter from '../characters/ReaperCharacter';

/**
 * PracticeTab - 개인 학습용 '복습 & 실수 명부(오답 노트)' 탭
 */
export default function PracticeTab({
  mistakes = [],
  courseName = '영어',
  onStartQuickPractice,
  onStartVocabPractice,
  onStartMistakeReview,
  onClearMistakes,
}) {
  return (
    <div className="tab-scroll">
      <h1 className="tab-page-title">오늘의 복습 & 실수 명부</h1>

      {/* 실수 명부 카드 (틀린 문제가 자동으로 쌓임) */}
      <div
        className="duo-card"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          backgroundColor: mistakes.length > 0 ? '#fff4e6' : '#eefce4',
          borderColor: mistakes.length > 0 ? 'var(--duo-orange)' : 'var(--duo-green)',
          marginBottom: '18px',
        }}
      >
        <ReaperCharacter size={72} mood={mistakes.length > 0 ? 'gentle' : 'happy'} />
        <div style={{ flex: 1 }}>
          <strong style={{ fontSize: '16px', fontWeight: 900 }}>
            {mistakes.length > 0
              ? `📜 실수 명부에 ${mistakes.length}문제가 적혀 있어요`
              : '✨ 실수 명부가 깨끗하게 비어 있어요!'}
          </strong>
          <p style={{ margin: '4px 0 10px', fontSize: '13px', color: 'var(--duo-text-muted)' }}>
            {mistakes.length > 0
              ? '저승사자와 함께 틀렸던 문장을 다시 풀어 명부에서 지워보세요.'
              : '오늘 배운 실전 대화를 가볍게 복습해 볼까요?'}
          </p>
          {mistakes.length > 0 ? (
            <div style={{ display: 'flex', gap: '8px' }}>
              <DuoButton variant="orange" fullWidth onClick={onStartMistakeReview}>
                실수 명부 복습하기
              </DuoButton>
            </div>
          ) : (
            <DuoButton variant="green" fullWidth onClick={onStartQuickPractice}>
              실전 대화 복습 시작
            </DuoButton>
          )}
        </div>
      </div>

      {/* 틀린 문제 목록 미리보기 */}
      {mistakes.length > 0 && (
        <div style={{ marginBottom: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 900 }}>명부에 기록된 문장</h2>
            <button
              type="button"
              onClick={onClearMistakes}
              style={{
                border: 'none',
                background: 'transparent',
                color: 'var(--duo-text-muted)',
                fontSize: '12px',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              명부 비우기
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {mistakes.map((m, i) => (
              <div key={`${m.id}-${i}`} className="duo-card" style={{ padding: '10px 12px' }}>
                <div style={{ fontWeight: 800, fontSize: '14px' }}>{m.prompt}</div>
                <div style={{ fontSize: '12px', color: 'var(--duo-text-muted)', marginTop: '3px' }}>
                  {m.meaning || m.displayAnswer || m.targetText || ''}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <h2 style={{ fontSize: '17px', fontWeight: 900, marginBottom: '10px' }}>영역별 집중 연습</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div
          className="duo-card duo-card--interactive"
          onClick={onStartVocabPractice}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', borderColor: 'var(--duo-orange)' }}
        >
          <span style={{ fontSize: '28px' }}>🔤</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 900, fontSize: '15px', color: 'var(--duo-orange)' }}>
              {courseName} 핵심 단어 연습 모드
            </div>
            <div style={{ fontSize: '13px', color: 'var(--duo-text-muted)' }}>
              플래시카드 · 원어민 발음 · 한국어 해석 4지선다 퀴즈
            </div>
          </div>
          <span style={{ fontWeight: 900, color: '#afafaf' }}>›</span>
        </div>

        <div
          className="duo-card duo-card--interactive"
          onClick={onStartQuickPractice}
          style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
        >
          <span style={{ fontSize: '28px' }}>🗣️</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 900, fontSize: '15px', color: 'var(--duo-blue)' }}>실전 대화 말하기 연습</div>
            <div style={{ fontSize: '13px', color: 'var(--duo-text-muted)' }}>현재 언어의 핵심 대화 문장을 입으로 익혀요</div>
          </div>
          <span style={{ fontWeight: 900, color: '#afafaf' }}>›</span>
        </div>
      </div>
    </div>
  );
}
