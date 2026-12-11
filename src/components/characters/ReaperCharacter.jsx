import React, { useEffect } from 'react';

// 상황별 4가지 실제 3D 아기 저승사자 표정 이미지 경로
const REAPER_IMAGES = {
  calm: '/images/reaper-main.jpg',
  angry: '/images/reaper-angry.jpg',
  gentle: '/images/reaper-gentle.jpg',
  happy: '/images/reaper-happy.jpg',
  excited: '/images/reaper-happy.jpg',
};

let preloaded = false;

/**
 * ReaperCharacter.jsx - 상황별 4가지 실제 3D 표정 변화 캐릭터
 * - calm    : 기본 평온 표정 (/images/reaper-main.jpg)
 * - angry   : 무섭게 화내는 표정 (/images/reaper-angry.jpg)
 * - gentle  : 호통 후 따뜻하게 인도하는 표정 (/images/reaper-gentle.jpg)
 * - happy / excited : 정답 · 레슨 완료 시 활짝 웃는 표정 (/images/reaper-happy.jpg)
 */
export default function ReaperCharacter({ size = 88, mood = 'calm' }) {
  // 앱 최초 1회 모든 표정 이미지를 미리 불러와 전환 시 깜빡임을 방지합니다.
  useEffect(() => {
    if (preloaded || typeof Image === 'undefined') return;
    preloaded = true;
    Object.values(REAPER_IMAGES).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const isAngry = mood === 'angry';
  const isHappy = mood === 'happy' || mood === 'excited';
  const isGentle = mood === 'gentle';

  const moodClass = isAngry
    ? 'reaper-avatar--angry'
    : isHappy
      ? 'reaper-avatar--happy'
      : isGentle
        ? 'reaper-avatar--gentle'
        : 'reaper-avatar--calm';

  const imageSrc = REAPER_IMAGES[mood] || REAPER_IMAGES.calm;
  const badgeIcon = isAngry ? '⚡' : isHappy ? '✨' : isGentle ? '🌙' : '🏮';

  return (
    <div
      className={`reaper-avatar-wrap ${moodClass}`}
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-label={`3D 아기 저승사자 (${mood})`}
    >
      {/* 주변에 떠다니는 도깨비불 장식 */}
      <span className="reaper-wisp reaper-wisp--left" aria-hidden="true" />
      <span className="reaper-wisp reaper-wisp--right" aria-hidden="true" />

      {/* 실제 표정이 바뀌는 3D 아기 저승사자 원형 프레임 */}
      <div className="reaper-avatar-frame">
        <img
          key={imageSrc}
          src={imageSrc}
          alt={`3D 아기 저승사자 ${mood} 표정`}
          className="reaper-avatar-img reaper-img-fade"
          draggable={false}
        />
      </div>

      {/* 감정 상태 배지 */}
      <span className="reaper-mood-badge" aria-hidden="true">
        {badgeIcon}
      </span>
    </div>
  );
}
