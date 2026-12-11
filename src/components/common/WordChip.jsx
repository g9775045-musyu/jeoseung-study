import React from 'react';
import { playTapSound } from '../../utils/sound';

/**
 * WordChip - 문장 번역 문제에서 사용하는 3D 단어 조각
 * - placeholder가 true이면 원래 자리에 회색 빈칸으로 남습니다.
 */
export default function WordChip({
  word,
  placeholder = false,
  onClick,
  className = '',
}) {
  const handleClick = (e) => {
    if (placeholder) return;
    playTapSound();
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <button
      type="button"
      className={`word-chip ${placeholder ? 'word-chip--placeholder' : ''} ${className}`}
      disabled={placeholder}
      onClick={handleClick}
      aria-hidden={placeholder}
    >
      {word}
    </button>
  );
}
