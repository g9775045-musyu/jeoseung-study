import React from 'react';
import DuoButton from '../common/DuoButton';
import { GemIcon, HeartIcon } from '../icons/DuoIcons';
import { OwlCharacter } from '../characters/DuoCharacters';
import { playTapSound } from '../../utils/sound';

/**
 * ShopTab - 19단계. 상점 화면
 * - 위에 「슈퍼 듀오링고」 광고 칸 (누르면 21단계 슈퍼 화면으로 이동)
 * - 하트 충전, 연속 학습 보호권, 두 배 XP 부스트를 보석으로 구매
 */
export default function ShopTab({
  gems,
  hearts,
  streakFreezes,
  hasDoubleXp,
  isSuper,
  onOpenSuper,
  onBuyItem,
}) {
  const items = [
    {
      id: 'hearts',
      icon: <HeartIcon size={36} />,
      name: '하트 충전',
      desc: '하트를 5개로 가득 채워 실수 걱정 없이 계속 학습하세요.',
      price: 350,
      disabled: hearts >= 5 || gems < 350,
      badge: hearts >= 5 ? '가득 참' : null,
    },
    {
      id: 'freeze',
      icon: <span style={{ fontSize: '34px' }}>🧊</span>,
      name: '연속 학습 보호권',
      desc: '하루 깜박하고 공부하지 못해도 연속 학습 기록을 지켜 줘요.',
      price: 200,
      disabled: streakFreezes >= 2 || gems < 200,
      badge: `보유 ${streakFreezes} / 2`,
    },
    {
      id: 'double_xp',
      icon: <span style={{ fontSize: '34px' }}>⚡</span>,
      name: '두 배 XP 부스트 (15분)',
      desc: '15분 동안 모든 레슨에서 받는 XP가 두 배가 됩니다.',
      price: 150,
      disabled: hasDoubleXp || gems < 150,
      badge: hasDoubleXp ? '적용 중' : null,
    },
  ];

  return (
    <div className="tab-scroll">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <h1 className="tab-page-title" style={{ marginBottom: 0 }}>
          상점
        </h1>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            fontWeight: 900,
            color: 'var(--duo-blue)',
            fontSize: '16px',
          }}
        >
          <GemIcon size={22} />
          <span>{gems}</span>
        </div>
      </div>

      {/* 상단 슈퍼 듀오링고 광고 배너 */}
      <div
        className="super-promo-banner"
        role="button"
        tabIndex={0}
        onClick={() => {
          playTapSound();
          onOpenSuper();
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <div>
            <span
              style={{
                display: 'inline-block',
                padding: '3px 9px',
                borderRadius: '8px',
                background: 'linear-gradient(90deg, #58ff9a, #1cb0f6)',
                color: '#10203a',
                fontSize: '11px',
                fontWeight: 900,
                marginBottom: '6px',
              }}
            >
              SUPER DUOLINGO
            </span>
            <h2 style={{ fontSize: '19px', fontWeight: 900, marginBottom: '4px' }}>
              {isSuper ? '슈퍼 듀오링고 이용 중! ✨' : '14일 무료 체험 시작하기'}
            </h2>
            <p style={{ margin: 0, fontSize: '13px', opacity: 0.9, lineHeight: 1.4 }}>
              광고 없음 · 하트 무제한 · 매달 연속 학습 복구
            </p>
          </div>
          <OwlCharacter size={68} mood="excited" />
        </div>
      </div>

      <h2 style={{ fontSize: '17px', fontWeight: 900, marginBottom: '10px' }}>파워업 아이템</h2>

      {items.map((item) => (
        <div key={item.id} className="shop-item-row">
          <div
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '14px',
              backgroundColor: 'var(--duo-surface)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {item.icon}
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '15px', fontWeight: 900 }}>{item.name}</strong>
              {item.badge && (
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    padding: '2px 7px',
                    borderRadius: '999px',
                    backgroundColor: 'var(--duo-blue-light)',
                    color: 'var(--duo-blue)',
                  }}
                >
                  {item.badge}
                </span>
              )}
            </div>
            <p style={{ margin: '4px 0 0', fontSize: '12px', color: 'var(--duo-text-muted)', lineHeight: 1.35 }}>
              {item.desc}
            </p>
          </div>

          <DuoButton
            variant="blue"
            disabled={item.disabled}
            onClick={() => onBuyItem(item.id, item.price, item.name)}
            style={{ minHeight: '40px', padding: '8px 12px', fontSize: '13px', flexShrink: 0 }}
          >
            <GemIcon size={16} />
            <span>{item.price}</span>
          </DuoButton>
        </div>
      ))}
    </div>
  );
}
