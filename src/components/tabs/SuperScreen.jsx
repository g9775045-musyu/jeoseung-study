import React, { useState } from 'react';
import PhoneShell from '../common/PhoneShell';
import DuoButton from '../common/DuoButton';
import { OwlCharacter } from '../characters/DuoCharacters';
import { playCompleteSound, playTapSound } from '../../utils/sound';

const PLANS = [
  {
    id: 'family',
    name: '패밀리 요금제 (최대 6명)',
    price: '월 ₩12,500',
    sub: '연 ₩150,000 · 가족·친구와 함께',
    popular: false,
  },
  {
    id: 'annual',
    name: '개인 12개월 요금제',
    price: '월 ₩8,250',
    sub: '연 ₩99,000 · 58% 할인',
    popular: true, // 많이 고르는 것에 표시
  },
  {
    id: 'monthly',
    name: '월간 요금제',
    price: '월 ₩16,900',
    sub: '매월 결제 · 언제든 해지 가능',
    popular: false,
  },
];

/**
 * SuperScreen - 21단계. 슈퍼 듀오링고 화면
 * - 보라와 파랑이 섞인 바탕, 무료 체험 14일 안내
 * - 광고 없음 · 하트 무제한 · 매달 연속 학습 복구 혜택
 * - 요금제 카드 3개 (많이 고르는 것에 '인기' 표시) + 휴대폰 기본 결제 시트
 */
export default function SuperScreen({ onClose, onActivateSuper }) {
  const [selectedPlan, setSelectedPlan] = useState('annual');
  const [showPaymentSheet, setShowPaymentSheet] = useState(false);

  const currentPlan = PLANS.find((p) => p.id === selectedPlan) || PLANS[1];

  return (
    <PhoneShell statusBg="#131c46" statusDark>
      <div className="super-screen">
        {/* 상단 닫기 및 배지 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => {
              playTapSound();
              onClose();
            }}
            style={{
              border: 'none',
              background: 'rgba(255,255,255,0.14)',
              color: '#ffffff',
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              fontSize: '18px',
              fontWeight: 900,
              cursor: 'pointer',
            }}
            aria-label="슈퍼 안내 닫기"
          >
            ✕
          </button>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: '999px',
              background: 'linear-gradient(90deg, #58ff9a, #1cb0f6)',
              color: '#10203a',
              fontSize: '12px',
              fontWeight: 900,
            }}
          >
            SUPER DUOLINGO
          </span>
        </div>

        {/* 부엉이와 14일 무료 체험 타이틀 */}
        <div style={{ textAlign: 'center', margin: '12px 0 18px' }}>
          <OwlCharacter size={92} mood="excited" />
          <h1 style={{ fontSize: '25px', fontWeight: 900, marginTop: '6px', lineHeight: 1.28 }}>
            슈퍼 듀오링고
            <br />
            14일 무료 체험!
          </h1>
        </div>

        {/* 핵심 혜택 3가지 */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: '16px',
            padding: '12px 14px',
            marginBottom: '18px',
            fontSize: '14px',
            fontWeight: 800,
          }}
        >
          <div>✨ 광고 없이 몰입해서 학습하기</div>
          <div>❤️ 하트 무제한으로 실수 걱정 ZERO</div>
          <div>🔥 매달 연속 학습 복구 무료 제공</div>
        </div>

        {/* 요금제 카드 3개 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`super-plan-card ${
                selectedPlan === plan.id ? 'super-plan-card--selected' : ''
              }`}
              onClick={() => {
                playTapSound();
                setSelectedPlan(plan.id);
              }}
            >
              {plan.popular && <span className="super-popular-tag">가장 인기 있어요!</span>}
              <div>
                <div style={{ fontWeight: 900, fontSize: '15px' }}>{plan.name}</div>
                <div style={{ fontSize: '12px', opacity: 0.8, marginTop: '2px' }}>{plan.sub}</div>
              </div>
              <div style={{ fontWeight: 900, fontSize: '16px', color: '#58ff9a' }}>{plan.price}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 'auto' }}>
          <DuoButton
            variant="green"
            fullWidth
            onClick={() => setShowPaymentSheet(true)}
            style={{ backgroundColor: '#58ff9a', color: '#10203a', boxShadow: '0 4px 0 #2bc46c' }}
          >
            ₩0으로 14일 무료 체험 시작
          </DuoButton>
          <p style={{ textAlign: 'center', fontSize: '11px', opacity: 0.75, margin: '8px 0 0' }}>
            무료 체험 종료 2일 전 미리 알려드려요. 언제든 취소할 수 있습니다.
          </p>
        </div>

        {/* 휴대폰 기본 결제 창 시뮬레이션 */}
        {showPaymentSheet && (
          <div className="duo-modal-backdrop" onClick={() => setShowPaymentSheet(false)}>
            <div
              className="duo-modal-sheet"
              style={{ color: 'var(--duo-text)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="duo-modal-header">
                <span style={{ fontSize: '14px', fontWeight: 900, color: 'var(--duo-text-muted)' }}>
                  📱 App Store / Google Play 결제
                </span>
                <button
                  type="button"
                  className="duo-modal-close"
                  onClick={() => setShowPaymentSheet(false)}
                >
                  ✕
                </button>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '18px', fontWeight: 900 }}>슈퍼 듀오링고 ({currentPlan.name})</div>
                <div style={{ fontSize: '14px', color: 'var(--duo-text-muted)', marginTop: '4px' }}>
                  오늘 결제 금액: <strong style={{ color: 'var(--duo-green-text)' }}>₩0 (14일 무료)</strong>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--duo-text-muted)', marginTop: '2px' }}>
                  14일 이후 {currentPlan.price} 자동 갱신 · 테스트 시뮬레이션 결제창입니다.
                </div>
              </div>

              <DuoButton
                variant="blue"
                fullWidth
                onClick={() => {
                  playCompleteSound();
                  setShowPaymentSheet(false);
                  onActivateSuper();
                }}
              >
                구독 시작하기 (무료 체험)
              </DuoButton>
            </div>
          </div>
        )}
      </div>
    </PhoneShell>
  );
}
