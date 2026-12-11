import React from 'react';
import { playTapSound } from '../../utils/sound';

/**
 * DuoButton - 듀오링고 스타일 3D 입체 버튼
 * - 모서리 16px, 아래쪽 4px 진한 그림자
 * - 누르면 3px 내려가고 그림자가 1px로 줄어드는 손맛을 제공합니다.
 *
 * @param {'green'|'blue'|'red'|'orange'|'yellow'|'white'|'outline'} variant - 버튼 색상
 * @param {boolean} fullWidth - 가로 100% 확장 여부
 * @param {boolean} silent - 클릭 효과음 끄기 여부
 */
export default function DuoButton({
  children,
  variant = 'green',
  fullWidth = false,
  disabled = false,
  silent = false,
  onClick,
  className = '',
  style,
  type = 'button',
  ...rest
}) {
  const handleClick = (e) => {
    if (disabled) return;
    if (!silent) {
      playTapSound();
    }
    if (onClick) {
      onClick(e);
    }
  };

  const classes = [
    'duo-btn',
    `duo-btn--${variant}`,
    fullWidth ? 'duo-btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={handleClick}
      style={style}
      {...rest}
    >
      {children}
    </button>
  );
}
