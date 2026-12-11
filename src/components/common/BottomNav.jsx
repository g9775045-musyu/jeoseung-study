import React from 'react';
import {
  NotebookIcon,
  TabHomeIcon,
  TabPracticeIcon,
  TabProfileIcon,
} from '../icons/DuoIcons';
import { playTapSound } from '../../utils/sound';

// 개인 자기 학습용으로 군더더기 없이 정리된 4개 핵심 탭 (리그 · 상점 · 소셜 제외)
const TABS = [
  { id: 'home', label: '학습', Icon: TabHomeIcon },
  {
    id: 'studio',
    label: '내 자료',
    Icon: () => <NotebookIcon size={24} color="#58cc02" />,
  },
  { id: 'practice', label: '복습', Icon: TabPracticeIcon },
  { id: 'profile', label: '프로필', Icon: TabProfileIcon },
];

/**
 * BottomNav - 개인 학습용 하단 4개 탭 (학습 · 내 자료 · 복습 · 프로필)
 */
export default function BottomNav({ activeTab, onChangeTab }) {
  return (
    <nav
      className="bottom-nav"
      style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}
      aria-label="하단 메뉴"
    >
      {TABS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            className={`bottom-nav__item ${isActive ? 'bottom-nav__item--active' : ''}`}
            onClick={() => {
              if (!isActive) {
                playTapSound();
                onChangeTab(id);
              }
            }}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon />
            <span
              style={{
                fontSize: '10px',
                fontWeight: 900,
                marginTop: '2px',
                color: isActive ? 'var(--duo-blue)' : 'var(--duo-text-muted)',
              }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
