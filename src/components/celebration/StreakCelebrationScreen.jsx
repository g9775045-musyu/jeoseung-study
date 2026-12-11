import React, { useEffect, useState } from 'react';
import PhoneShell from '../common/PhoneShell';
import DuoButton from '../common/DuoButton';
import { FlameIcon } from '../icons/DuoIcons';
import { playCompleteSound, playCorrectSound } from '../../utils/sound';

const WEEKDAYS = ['월', '화', '수', '목', '금', '토', '일'];
const MILESTONE_DAYS = [10, 30, 100];

/**
 * StreakCelebrationScreen - 15단계. 연속 학습 축하 화면
 * - 레슨 완료 바로 다음 화면으로 등장합니다.
 * - 큰 주황 불꽃이 타오르며 숫자가 1 올라가고, 이번 주 요일 7칸 중 오늘 칸이 주황 체크로 톡 튀어나옵니다.
 * - 10일 · 30일 · 100일 같은 기념일에는 전용 축하 배너가 함께 표시됩니다.
 */
export default function StreakCelebrationScreen({ prevStreak = 7, onDone }) {
  const nextStreak = prevStreak + 1;
  const [displayStreak, setDisplayStreak] = useState(prevStreak);
  const [previewMilestone, setPreviewMilestone] = useState(null);

  const effectiveStreak = previewMilestone ?? displayStreak;
  const isMilestone = MILESTONE_DAYS.includes(effectiveStreak);

  // 오늘 요일 인덱스 (월=0 ... 일=6)
  const jsDay = new Date().getDay();
  const todayIdx = jsDay === 0 ? 6 : jsDay - 1;

  // 0.45초 뒤에 연속 학습 숫자가 +1 올라가며 효과음이 울립니다.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayStreak(nextStreak);
      if (MILESTONE_DAYS.includes(nextStreak)) {
        playCompleteSound();
      } else {
        playCorrectSound();
      }
    }, 450);
    return () => clearTimeout(timer);
  }, [nextStreak]);

  return (
    <PhoneShell>
      <div className="celebration-screen">
        {/* 타오르는 큰 주황 불꽃 */}
        <div className="streak-flame-stage">
          <div className="streak-flame-glow" />
          <div className="streak-flame-svg">
            <FlameIcon active size={118} />
          </div>
        </div>

        {/* 숫자가 1 올라가며 튀듯이 커졌다 자리 잡는 연출 */}
        <div key={effectiveStreak} className="streak-big-number">
          {effectiveStreak}
        </div>
        <div className="streak-subtitle">일 연속 학습!</div>

        {/* 이번 주 요일 7칸 (오늘 칸은 주황 체크로 톡 튀어나옴) */}
        <div className="week-streak-card">
          <div className="week-streak-grid">
            {WEEKDAYS.map((label, idx) => {
              const isToday = idx === todayIdx;
              const isPastDone = idx < todayIdx && effectiveStreak > todayIdx - idx;
              return (
                <div key={label} className="week-day-col">
                  <span
                    className={`week-day-label ${isToday ? 'week-day-label--today' : ''}`}
                  >
                    {label}
                  </span>
                  <div
                    className={[
                      'week-day-circle',
                      isPastDone ? 'week-day-circle--done' : '',
                      isToday ? 'week-day-circle--today' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    ✓
                  </div>
                </div>
              );
            })}
          </div>
          <p className="week-streak-desc">
            매일 연습해서 연속 학습 기록을 이어가세요!
          </p>
        </div>

        {/* 10일 · 30일 · 100일 기념일 전용 축하 화면 배너 */}
        {isMilestone && (
          <div className="milestone-banner">
            <div style={{ fontSize: '20px', fontWeight: 900, color: '#b26a00' }}>
              🏆 {effectiveStreak}일 연속 학습 기념일 달성!
            </div>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#7a4d00', marginTop: '4px' }}>
              놀라운 꾸준함이에요! 기념 배지와 보너스 보석 +50이 지급되었어요.
            </div>
          </div>
        )}

        {/* 10일·30일·100일 기념일 축하 화면을 바로 확인해 볼 수 있는 작은 체험 버튼 */}
        <div style={{ display: 'flex', gap: '6px', marginTop: '14px' }}>
          {[10, 30, 100].map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => {
                playCompleteSound();
                setPreviewMilestone((prev) => (prev === day ? null : day));
              }}
              style={{
                border: '1.5px solid var(--duo-border)',
                borderRadius: '999px',
                padding: '5px 10px',
                fontSize: '11px',
                fontWeight: 800,
                backgroundColor: previewMilestone === day ? 'var(--duo-yellow)' : '#ffffff',
                color: previewMilestone === day ? '#ffffff' : 'var(--duo-text-muted)',
                cursor: 'pointer',
              }}
            >
              {day}일 기념일 보기
            </button>
          ))}
        </div>

        {/* 하단 계속하기 버튼 */}
        <div style={{ width: '100%', marginTop: 'auto', paddingTop: '16px' }}>
          <DuoButton variant="orange" fullWidth onClick={() => onDone(nextStreak)}>
            계속하기
          </DuoButton>
        </div>
      </div>
    </PhoneShell>
  );
}
