import React from 'react';

/**
 * PhoneShell 컴포넌트
 * - 모든 화면을 감싸는 390×844 모바일 껍데기입니다.
 * - 상단에는 9:41 시간과 신호·와이파이·배터리 상태 막대가 고정되어 있습니다.
 * - 하단에는 아이폰 스타일 홈 인디케이터 바를 표시합니다.
 */
export default function PhoneShell({
  children,
  statusBg = '#ffffff',
  statusDark = false,
  showHomeIndicator = true,
}) {
  const iconColor = statusDark ? '#ffffff' : '#111111';

  return (
    <div className="phone-stage">
      <div className="phone-shell" role="application" aria-label="듀오링고 웹 앱">
        {/* 상단 상태 막대 (9:41) */}
        <header
          className="status-bar"
          style={{
            backgroundColor: statusBg,
            color: iconColor,
          }}
        >
          <span className="status-bar__time">9:41</span>

          <div className="status-bar__icons" aria-hidden="true">
            {/* 모바일 신호 막대 아이콘 */}
            <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
              <rect x="0" y="8" width="3" height="4" rx="1" fill={iconColor} />
              <rect x="4.5" y="5.5" width="3" height="6.5" rx="1" fill={iconColor} />
              <rect x="9" y="3" width="3" height="9" rx="1" fill={iconColor} />
              <rect x="13.5" y="0.5" width="3" height="11.5" rx="1" fill={iconColor} />
            </svg>

            {/* 와이파이 아이콘 */}
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path
                d="M8 9.6C8.8 9.6 9.4 10.2 9.4 11C9.4 11.8 8.8 12.4 8 12.4C7.2 12.4 6.6 11.8 6.6 11C6.6 10.2 7.2 9.6 8 9.6Z"
                transform="translate(0 -1)"
                fill={iconColor}
              />
              <path
                d="M4.6 7.5C5.5 6.6 6.7 6.1 8 6.1C9.3 6.1 10.5 6.6 11.4 7.5"
                stroke={iconColor}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M2.2 5C3.7 3.5 5.8 2.6 8 2.6C10.2 2.6 12.3 3.5 13.8 5"
                stroke={iconColor}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>

            {/* 배터리 아이콘 */}
            <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
              <rect
                x="0.75"
                y="0.75"
                width="20.5"
                height="10.5"
                rx="3"
                stroke={iconColor}
                strokeWidth="1.5"
                opacity="0.45"
              />
              <rect x="2.5" y="2.5" width="17" height="7" rx="1.6" fill={iconColor} />
              <path
                d="M23 4.2V7.8C23.9 7.4 24.4 6.8 24.4 6C24.4 5.2 23.9 4.6 23 4.2Z"
                fill={iconColor}
                opacity="0.5"
              />
            </svg>
          </div>
        </header>

        {/* 메인 앱 화면 영역 */}
        <main className="phone-content">{children}</main>

        {/* 하단 홈 인디케이터 */}
        {showHomeIndicator && (
          <div className="home-indicator-wrap" aria-hidden="true">
            <div className="home-indicator" />
          </div>
        )}
      </div>
    </div>
  );
}
