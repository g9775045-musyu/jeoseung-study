import React from 'react';
import { FlagIcon, FlameIcon, HeartIcon } from '../icons/DuoIcons';
import { playTapSound } from '../../utils/sound';

/**
 * TopStatsBar - 개인 학습용 상단 상태 막대
 * - 유료 상점 재화(보석)를 제거하고, 국기 · 연속 학습일 · 총 XP · 하트로 깔끔하게 구성했습니다.
 */
export default function TopStatsBar({
  courseCode = 'en',
  streak = 7,
  totalXp = 1240,
  hearts = 5,
  onOpenCourses,
  onOpenStreak,
  onOpenHearts,
}) {
  const isStreakActive = streak > 0;

  return (
    <nav className="top-stats-bar" aria-label="개인 학습 상태 막대">
      {/* 1. 배우는 언어 국기 (영·일·스·중) */}
      <button
        type="button"
        className="stat-pill"
        onClick={() => {
          playTapSound();
          onOpenCourses();
        }}
        aria-label="배우는 언어 과정 선택"
      >
        <FlagIcon code={courseCode} size={30} />
      </button>

      {/* 2. 연속 학습 불꽃 */}
      <button
        type="button"
        className="stat-pill"
        style={{ color: isStreakActive ? 'var(--duo-orange)' : 'var(--duo-text-disabled)' }}
        onClick={() => {
          playTapSound();
          onOpenStreak();
        }}
        aria-label={`연속 학습 ${streak}일`}
      >
        <FlameIcon active={isStreakActive} size={23} />
        <span>{streak}</span>
      </button>

      {/* 3. 누적 학습 XP */}
      <div className="stat-pill" style={{ color: 'var(--duo-yellow-shadow)', cursor: 'default' }}>
        <span>⚡</span>
        <span>{totalXp.toLocaleString()}</span>
      </div>

      {/* 4. 하트 */}
      <button
        type="button"
        className="stat-pill"
        style={{ color: 'var(--duo-red)' }}
        onClick={() => {
          playTapSound();
          onOpenHearts();
        }}
        aria-label={`남은 하트 ${hearts}개`}
      >
        <HeartIcon size={23} broken={hearts === 0} />
        <span>{hearts}</span>
      </button>
    </nav>
  );
}
