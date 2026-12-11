import React, { useEffect, useState } from 'react';
import PhoneShell from '../common/PhoneShell';
import DuoButton from '../common/DuoButton';
import { OwlCharacter } from '../characters/DuoCharacters';

/**
 * 0부터 목표 숫자(target)까지 빠르게 올라가는 카운트업 커스텀 훅
 */
function useCountUp(target, durationMs = 700, delayMs = 200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let rafId = null;
    const startTimer = setTimeout(() => {
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - start) / durationMs);
        // 부드러운 감속 곡선 (easeOutCubic)
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(target * eased));
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        }
      };
      rafId = requestAnimationFrame(step);
    }, delayMs);

    return () => {
      clearTimeout(startTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, durationMs, delayMs]);

  return value;
}

/** 초를 "1:05" 또는 "42초" 형태로 보기 좋게 변환 */
function formatSpeed(sec) {
  if (sec < 60) return `${sec}초`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * LessonCompleteScreen - 14단계. 레슨 완료 화면
 * - 신나게 움직이는 큰 부엉이와 노란 큰 글씨 「레슨 완료!」
 * - 노랑(총 XP) · 파랑(속도) · 초록(정확도) 카드 3장이 차례로 올라오며 숫자가 0부터 빠르게 카운트업됩니다.
 */
export default function LessonCompleteScreen({ summary, onContinue }) {
  const animatedXp = useCountUp(summary.xp, 650, 220);
  const animatedSec = useCountUp(summary.elapsedSec, 650, 420);
  const animatedAcc = useCountUp(summary.accuracy, 700, 620);

  return (
    <PhoneShell>
      <div className="celebration-screen">
        {/* 신나게 점프하는 큰 부엉이 + 반짝이 */}
        <div className="celebration-hero">
          <span className="sparkle" style={{ top: '-4px', left: '-22px', animationDelay: '0s' }}>
            ✨
          </span>
          <span className="sparkle" style={{ top: '12px', right: '-26px', animationDelay: '0.4s' }}>
            ⭐
          </span>
          <span className="sparkle" style={{ bottom: '8px', left: '-28px', animationDelay: '0.7s' }}>
            ✨
          </span>
          <div className="owl-celebrate-wrap">
            <OwlCharacter size={146} mood="excited" />
          </div>
        </div>

        <h1 className="celebration-title-yellow">레슨 완료!</h1>
        <p style={{ margin: 0, fontSize: '15px', color: 'var(--duo-text-muted)', fontWeight: 700 }}>
          {summary.lessonTitle}을(를) 멋지게 끝냈어요!
        </p>

        {/* 색 테두리 안에 흰 칸이 들어간 3장의 카드 (차례로 등장) */}
        <div className="stat-cards-grid">
          <div
            className="reward-card"
            style={{
              '--card-color': 'var(--duo-yellow)',
              '--card-shadow': 'var(--duo-yellow-shadow)',
              animationDelay: '0.12s',
            }}
          >
            <div className="reward-card__label">총 XP</div>
            <div className="reward-card__inner">
              <span>⚡</span>
              <span>{animatedXp}</span>
            </div>
          </div>

          <div
            className="reward-card"
            style={{
              '--card-color': 'var(--duo-blue)',
              '--card-shadow': 'var(--duo-blue-shadow)',
              animationDelay: '0.32s',
            }}
          >
            <div className="reward-card__label">속도</div>
            <div className="reward-card__inner">
              <span>⏱</span>
              <span>{formatSpeed(animatedSec)}</span>
            </div>
          </div>

          <div
            className="reward-card"
            style={{
              '--card-color': 'var(--duo-green)',
              '--card-shadow': 'var(--duo-green-shadow)',
              animationDelay: '0.52s',
            }}
          >
            <div className="reward-card__label">정확도</div>
            <div className="reward-card__inner">
              <span>🎯</span>
              <span>{animatedAcc}%</span>
            </div>
          </div>
        </div>

        {/* 하단 계속하기 버튼 */}
        <div style={{ width: '100%', marginTop: 'auto', paddingTop: '20px' }}>
          <DuoButton variant="blue" fullWidth onClick={onContinue}>
            계속하기
          </DuoButton>
        </div>
      </div>
    </PhoneShell>
  );
}
