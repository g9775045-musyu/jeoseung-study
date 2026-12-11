import React, { useState } from 'react';
import DuoCard from '../common/DuoCard';
import { playTapSound } from '../../utils/sound';

const LEVEL_TABS = [
  { id: 'all', label: '전체' },
  { id: '초급', label: '초급 (A1~A2)' },
  { id: '중급', label: '중급 (B1~B2)' },
  { id: '고급', label: '고급 (C1)' },
];

const LEVEL_BADGE_STYLE = {
  초급: { bg: '#d7ffb8', color: '#58a700' },
  중급: { bg: '#ddf4ff', color: '#1899d6' },
  고급: { bg: '#f3e5ff', color: '#8e44ec' },
};

/**
 * SectionPickerModal - 초급 · 중급 · 고급 단계별 섹션 선택 창
 * - 8개 섹션(16유닛)을 단계별로 깔끔하게 필터링해 보고 원하는 섹션으로 바로 이동합니다.
 */
export default function SectionPickerModal({
  open,
  courseName = '영어',
  sections = [],
  activeSectionIdx = 0,
  onSelectSection,
  onClose,
}) {
  const [levelFilter, setLevelFilter] = useState('all');

  if (!open) return null;

  const filtered = sections
    .map((sec, idx) => ({ sec, idx }))
    .filter(({ sec }) => levelFilter === 'all' || sec.level === levelFilter);

  return (
    <div className="duo-modal-backdrop" onClick={onClose}>
      <div className="duo-modal-sheet" style={{ maxHeight: '84%' }} onClick={(e) => e.stopPropagation()}>
        <div className="duo-modal-header">
          <div>
            <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--duo-blue)' }}>
              {courseName} 커리큘럼 · 총 {sections.length}개 섹션 ({sections.length * 2}유닛)
            </div>
            <h2 style={{ fontSize: '19px', marginTop: '2px' }}>단계별 섹션 선택</h2>
          </div>
          <button type="button" className="duo-modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* 초급 / 중급 / 고급 필터 탭 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginBottom: '14px' }}>
          {LEVEL_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`section-pill-btn ${levelFilter === t.id ? 'section-pill-btn--active' : ''}`}
              style={{ fontSize: '11px', padding: '7px 4px' }}
              onClick={() => {
                playTapSound();
                setLevelFilter(t.id);
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* 섹션 카드 목록 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filtered.map(({ sec, idx }) => {
            const isSelected = idx === activeSectionIdx;
            const badge = LEVEL_BADGE_STYLE[sec.level] || LEVEL_BADGE_STYLE.초급;
            return (
              <DuoCard
                key={sec.id}
                selected={isSelected}
                onClick={() => {
                  onSelectSection(idx);
                  onClose();
                }}
                style={{ padding: '12px 14px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 900,
                      padding: '2px 8px',
                      borderRadius: '999px',
                      backgroundColor: badge.bg,
                      color: badge.color,
                    }}
                  >
                    {sec.level} · 섹션 {idx + 1}
                  </span>
                  {isSelected && (
                    <span style={{ fontSize: '11px', fontWeight: 900, color: 'var(--duo-blue)' }}>
                      ✓ 현재 학습 중
                    </span>
                  )}
                </div>

                <div style={{ fontSize: '16px', fontWeight: 900, marginBottom: '4px' }}>
                  {sec.label}
                </div>

                <div style={{ fontSize: '12px', color: 'var(--duo-text-muted)', lineHeight: 1.45 }}>
                  {sec.units.map((u, uIdx) => (
                    <div key={u.id}>
                      • 유닛 {uIdx + 1}: {u.title}
                    </div>
                  ))}
                </div>
              </DuoCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
