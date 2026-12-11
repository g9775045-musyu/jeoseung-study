import React from 'react';
import { playTapSound } from '../../utils/sound';

/**
 * DuoCard - 듀오링고 스타일 3D 입체 카드
 * - 모서리 16px, 아래쪽 테두리만 4px 두껍게 표시합니다.
 * - selected가 true이면 연한 파랑(#ddf4ff) 바탕과 파랑 테두리(#84d8ff)로 바뀝니다.
 */
export default function DuoCard({
  children,
  selected = false,
  interactive = true,
  silent = false,
  onClick,
  className = '',
  style,
  ...rest
}) {
  const handleClick = (e) => {
    if (!interactive) return;
    if (!silent) {
      playTapSound();
    }
    if (onClick) {
      onClick(e);
    }
  };

  const classes = [
    'duo-card',
    interactive ? 'duo-card--interactive' : '',
    selected ? 'duo-card--selected' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      onClick={handleClick}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleClick(e);
              }
            }
          : undefined
      }
      style={style}
      {...rest}
    >
      {children}
    </div>
  );
}
