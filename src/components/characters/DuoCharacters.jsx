import React from 'react';
import ReaperCharacter from './ReaperCharacter';

/**
 * DuoCharacters.jsx
 * - 메인 캐릭터(OwlCharacter)를 귀여운 저승사자(ReaperCharacter)로 연결했습니다.
 * - 기존 화면(홈·레슨·완료·온보딩·상점·연습) 전체가 갓과 청사초롱을 든 저승사자로 통일됩니다.
 */

/** 메인 마스코트: 귀여운 저승사자 캐릭터 */
export function OwlCharacter({ size = 86, mood = 'calm' }) {
  return <ReaperCharacter size={size} mood={mood} />;
}

export { ReaperCharacter };

/** 다정한 갈색 곰 캐릭터 */
export function BearCharacter({ size = 84 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className="duo-char-breathe"
      aria-label="곰 캐릭터"
    >
      <ellipse cx="50" cy="92" rx="26" ry="5" fill="rgba(0,0,0,0.08)" />
      {/* 둥근 귀 */}
      <circle cx="28" cy="24" r="11" fill="#8c583a" />
      <circle cx="28" cy="24" r="6" fill="#d9a07e" />
      <circle cx="72" cy="24" r="11" fill="#8c583a" />
      <circle cx="72" cy="24" r="6" fill="#d9a07e" />
      {/* 몸통 & 머리 */}
      <rect x="22" y="22" width="56" height="65" rx="26" fill="#a46947" />
      {/* 스카프 */}
      <rect x="25" y="61" width="50" height="10" rx="5" fill="#1cb0f6" />
      <rect x="58" y="65" width="10" height="14" rx="4" fill="#1899d6" />
      {/* 입 주변 밝은 털 */}
      <ellipse cx="50" cy="52" rx="14" ry="10" fill="#e8c3a9" />
      {/* 눈 */}
      <g className="duo-char-blink">
        <circle cx="38" cy="42" r="4.2" fill="#2b2b2b" />
        <circle cx="62" cy="42" r="4.2" fill="#2b2b2b" />
        <circle cx="39.3" cy="40.6" r="1.4" fill="#ffffff" />
        <circle cx="63.3" cy="40.6" r="1.4" fill="#ffffff" />
      </g>
      {/* 코와 미소 */}
      <ellipse cx="50" cy="49" rx="5" ry="3.5" fill="#3a2315" />
      <path d="M45 55Q50 59 55 55" stroke="#3a2315" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/** 보라색 머리 소녀 캐릭터 (2단원 옆) */
export function LilyCharacter({ size = 84 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className="duo-char-breathe"
      aria-label="보라 머리 캐릭터"
    >
      <ellipse cx="50" cy="92" rx="24" ry="5" fill="rgba(0,0,0,0.08)" />
      {/* 보라색 머리카락 뒤 */}
      <path d="M22 44C22 23 34 15 50 15C66 15 78 23 78 44V70H22V44Z" fill="#9069cd" />
      {/* 후드티 몸통 */}
      <rect x="27" y="62" width="46" height="25" rx="12" fill="#4b4b4b" />
      {/* 얼굴 */}
      <circle cx="50" cy="46" r="20" fill="#ffe0bd" />
      {/* 앞머리 */}
      <path d="M30 42C32 28 45 24 68 32C62 24 44 20 30 34Z" fill="#a568cc" />
      {/* 눈 */}
      <g className="duo-char-blink">
        <circle cx="42" cy="46" r="3.8" fill="#2b2b2b" />
        <circle cx="58" cy="46" r="3.8" fill="#2b2b2b" />
      </g>
      {/* 시크한 표정 */}
      <path d="M46 56H54" stroke="#4b4b4b" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
