import React from 'react';

/**
 * DuoIcons.jsx
 * - 듀오링고 앱의 핵심 아이콘(국기, 불꽃, 보석, 하트, 별, 체크, 아령, 보물상자, 트로피, 공책, 하단 6개 탭)을
 *   선명한 SVG 벡터로 구현한 모음 파일입니다.
 */

/** 미국(영어) 등 국기 아이콘 */
export function FlagIcon({ code = 'en', size = 28 }) {
  if (code === 'jp') {
    return (
      <svg width={size} height={size * 0.75} viewBox="0 0 32 24" fill="none">
        <rect x="0.5" y="0.5" width="31" height="23" rx="5" fill="#ffffff" stroke="#e5e5e5" />
        <circle cx="16" cy="12" r="5.5" fill="#ea2b2b" />
      </svg>
    );
  }
  if (code === 'es') {
    return (
      <svg width={size} height={size * 0.75} viewBox="0 0 32 24" fill="none">
        <rect width="32" height="24" rx="5" fill="#ff4b4b" />
        <rect y="6" width="32" height="12" fill="#ffc800" />
      </svg>
    );
  }
  if (code === 'cn') {
    // 중국(중국어) 국기
    return (
      <svg width={size} height={size * 0.75} viewBox="0 0 32 24" fill="none">
        <rect width="32" height="24" rx="5" fill="#de2910" />
        <path
          d="M7.5 4.2L8.4 6.8H11.1L8.9 8.4L9.7 11L7.5 9.4L5.3 11L6.1 8.4L3.9 6.8H6.6L7.5 4.2Z"
          fill="#ffde00"
        />
        <circle cx="13.2" cy="4.4" r="1" fill="#ffde00" />
        <circle cx="15" cy="6.6" r="1" fill="#ffde00" />
        <circle cx="14.8" cy="9.4" r="1" fill="#ffde00" />
        <circle cx="12.8" cy="11.2" r="1" fill="#ffde00" />
      </svg>
    );
  }
  // 기본: 미국(영어) 국기
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 32 24" fill="none">
      <rect width="32" height="24" rx="5" fill="#ffffff" />
      <clipPath id="us-flag-clip">
        <rect width="32" height="24" rx="5" />
      </clipPath>
      <g clipPath="url(#us-flag-clip)">
        <rect y="0" width="32" height="3.5" fill="#ff4b4b" />
        <rect y="7" width="32" height="3.5" fill="#ff4b4b" />
        <rect y="14" width="32" height="3.5" fill="#ff4b4b" />
        <rect y="20.5" width="32" height="3.5" fill="#ff4b4b" />
        <rect width="15" height="13" fill="#2b70c9" />
        <circle cx="4" cy="4" r="1.1" fill="#ffffff" />
        <circle cx="7.5" cy="4" r="1.1" fill="#ffffff" />
        <circle cx="11" cy="4" r="1.1" fill="#ffffff" />
        <circle cx="5.7" cy="7" r="1.1" fill="#ffffff" />
        <circle cx="9.3" cy="7" r="1.1" fill="#ffffff" />
        <circle cx="4" cy="10" r="1.1" fill="#ffffff" />
        <circle cx="7.5" cy="10" r="1.1" fill="#ffffff" />
        <circle cx="11" cy="10" r="1.1" fill="#ffffff" />
      </g>
    </svg>
  );
}

/** 연속 학습 불꽃 아이콘 (active가 false면 회색) */
export function FlameIcon({ active = true, size = 24 }) {
  const outer = active ? '#ff9600' : '#cecece';
  const inner = active ? '#ffc800' : '#e5e5e5';
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path
        d="M14.8 2.5C15.5 6.8 11.2 9.2 10.6 13.1C9.2 11.8 8.8 10 9 8.4C5.7 10.8 4.2 14.3 4.8 18.2C5.6 22.8 9.6 25.8 14.3 25.8C19.6 25.8 23.5 21.8 23.5 16.5C23.5 10.7 19.7 5.8 14.8 2.5Z"
        fill={outer}
      />
      <path
        d="M14.3 13.6C15.5 16 17.8 17.5 17.8 20.1C17.8 22.3 16.2 23.8 14.2 23.8C12 23.8 10.4 22.1 10.4 19.9C10.4 17.6 12.6 15.8 14.3 13.6Z"
        fill={inner}
      />
    </svg>
  );
}

/** 파란 보석(젬) 아이콘 */
export function GemIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path d="M14 2.5L23.5 9.5L19.5 24.5H8.5L4.5 9.5L14 2.5Z" fill="#1cb0f6" />
      <path d="M14 2.5L19.2 9.5L14 24.5L8.8 9.5L14 2.5Z" fill="#58c7ff" />
      <path d="M14 2.5L23.5 9.5H19.2L14 2.5Z" fill="#84d8ff" />
    </svg>
  );
}

/** 빨간 하트 아이콘 */
export function HeartIcon({ size = 24, broken = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path
        d="M14 24.5C14 24.5 3.5 18.2 3.5 10.6C3.5 6.8 6.4 4 10 4C12 4 13.4 5 14 6.2C14.6 5 16 4 18 4C21.6 4 24.5 6.8 24.5 10.6C24.5 18.2 14 24.5 14 24.5Z"
        fill={broken ? '#e5e5e5' : '#ff4b4b'}
      />
      {!broken && (
        <ellipse cx="9.2" cy="9.2" rx="2.2" ry="1.4" transform="rotate(-35 9.2 9.2)" fill="#ff8484" />
      )}
    </svg>
  );
}

/** 공책(핵심 표현 가이드북) 아이콘 */
export function NotebookIcon({ size = 22, color = '#ffffff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="4" y="3" width="16" height="18" rx="3" stroke={color} strokeWidth="2.4" />
      <path d="M8 8H16M8 12H16M8 16H12.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** 별 아이콘 (레슨 노드용) */
export function StarIcon({ size = 32, color = '#ffffff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path
        d="M16 3.5L19.6 11L27.8 12.1L21.8 17.8L23.3 26L16 22L8.7 26L10.2 17.8L4.2 12.1L12.4 11L16 3.5Z"
        fill={color}
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 체크 아이콘 (완료된 레슨 노드용) */
export function CheckIcon({ size = 32, color = '#ffffff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path
        d="M7.5 16.5L13.2 22.2L24.8 10.2"
        stroke={color}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 아령 아이콘 (복습 칸용) */
export function DumbbellIcon({ size = 32, color = '#ffffff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect x="4" y="10" width="4.5" height="12" rx="2" fill={color} />
      <rect x="9.5" y="12.5" width="3" height="7" rx="1.5" fill={color} />
      <rect x="12.5" y="14.2" width="7" height="3.6" rx="1.5" fill={color} />
      <rect x="19.5" y="12.5" width="3" height="7" rx="1.5" fill={color} />
      <rect x="23.5" y="10" width="4.5" height="12" rx="2" fill={color} />
    </svg>
  );
}

/** 보물 상자 아이콘 */
export function ChestIcon({ size = 38, opened = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect
        x="5"
        y={opened ? '17' : '15'}
        width="30"
        height="18"
        rx="4"
        fill={opened ? '#d9a441' : '#ffc800'}
        stroke="#c98a00"
        strokeWidth="2.5"
      />
      <path
        d={opened ? 'M5 17L9 8H31L35 17H5Z' : 'M5 16C5 11.5 8.5 9 13 9H27C31.5 9 35 11.5 35 16H5Z'}
        fill={opened ? '#ffdf6b' : '#ff9600'}
        stroke="#c98a00"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="17" y="14" width="6" height="8" rx="2" fill="#ffffff" stroke="#c98a00" strokeWidth="2" />
    </svg>
  );
}

/** 단원 끝 트로피 아이콘 */
export function TrophyIcon({ size = 32, color = '#ffffff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path
        d="M9 6H23V14C23 18 19.9 21 16 21C12.1 21 9 18 9 14V6Z"
        fill={color}
      />
      <path
        d="M9 8H5.5C5.5 12.2 7 14.5 9.5 15"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M23 8H26.5C26.5 12.2 25 14.5 22.5 15"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <rect x="14" y="20" width="4" height="5" fill={color} />
      <rect x="10" y="24" width="12" height="3.2" rx="1.6" fill={color} />
    </svg>
  );
}

/** 하단 6개 탭 전용 아이콘들 */
export function TabHomeIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
      <path d="M4 13L14 4.5L24 13V23.5C24 24.3 23.3 25 22.5 25H17.5V18H10.5V25H5.5C4.7 25 4 24.3 4 23.5V13Z" fill="#ff9600" />
      <path d="M2.5 13.5L14 3.5L25.5 13.5" stroke="#ff4b4b" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="11" y="18" width="6" height="7" rx="1.5" fill="#1cb0f6" />
    </svg>
  );
}

export function TabPracticeIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
      <rect x="3" y="9" width="4.5" height="10" rx="2" fill="#1cb0f6" />
      <rect x="8" y="11" width="2.8" height="6" rx="1.4" fill="#84d8ff" />
      <rect x="10.8" y="12.4" width="6.4" height="3.2" fill="#1cb0f6" />
      <rect x="17.2" y="11" width="2.8" height="6" rx="1.4" fill="#84d8ff" />
      <rect x="20.5" y="9" width="4.5" height="10" rx="2" fill="#1cb0f6" />
    </svg>
  );
}

export function TabLeagueIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
      <path d="M14 3L23 6.5V13.8C23 19.3 19.1 23.4 14 25.2C8.9 23.4 5 19.3 5 13.8V6.5L14 3Z" fill="#ffc800" stroke="#e5a500" strokeWidth="2" />
      <path d="M14 7.5L16 11.6L20.5 12.2L17.2 15.3L18 19.8L14 17.6L10 19.8L10.8 15.3L7.5 12.2L12 11.6L14 7.5Z" fill="#ffffff" />
    </svg>
  );
}

export function TabQuestIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
      <rect x="4" y="11" width="20" height="13" rx="3" fill="#ff9600" stroke="#e07b00" strokeWidth="2" />
      <path d="M4 12C4 8.5 7 6.5 10.5 6.5H17.5C21 6.5 24 8.5 24 12H4Z" fill="#ffc800" stroke="#e07b00" strokeWidth="2" />
      <rect x="11.5" y="10.5" width="5" height="6" rx="1.5" fill="#ffffff" />
    </svg>
  );
}

export function TabShopIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
      <path d="M5 10H23L21.5 24H6.5L5 10Z" fill="#ff4b4b" />
      <path d="M3.5 10L6 5H22L24.5 10H3.5Z" fill="#ffc800" />
      <rect x="10.5" y="14" width="7" height="10" rx="2" fill="#ddf4ff" />
    </svg>
  );
}

export function TabProfileIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="11" fill="#ce82ff" />
      <circle cx="14" cy="11" r="4" fill="#ffffff" />
      <path d="M7.5 22C8.8 18.6 11.2 17 14 17C16.8 17 19.2 18.6 20.5 22" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
