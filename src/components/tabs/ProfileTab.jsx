import React, { useState } from 'react';
import DuoButton from '../common/DuoButton';
import { playTapSound } from '../../utils/sound';
import { isSupabaseConfigured } from '../../services/supabaseClient';

const ACHIEVEMENTS = [
  { id: 'a1', icon: '🔥', title: '꾸준한 등불', desc: '연속 7일 자기 학습 달성', level: 'Lv.2' },
  { id: 'a2', icon: '⚡', title: '지식 수집가', desc: '누적 1,000 XP 돌파', level: 'Lv.3' },
  { id: 'a3', icon: '📖', title: '나만의 학습실', desc: '대화문·독해문 직접 학습', level: 'Lv.1' },
];

/**
 * ProfileTab - 개인 학습용 프로필 + Supabase 클라우드 동기화(이메일 로그인/회원가입)
 */
export default function ProfileTab({
  streak,
  totalXp,
  customDeckCount = 0,
  mistakeCount = 0,
  cloudUser = null,
  syncStatus = '로컬 저장 중',
  onCloudSignIn,
  onCloudSignUp,
  onCloudSignOut,
  onOpenSettings,
}) {
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authMessage, setAuthMessage] = useState('');

  const stats = [
    { icon: '🔥', value: `${streak}일`, label: '연속 학습일' },
    { icon: '⚡', value: `${totalXp.toLocaleString()}`, label: '총 학습 XP' },
    { icon: '📖', value: `${customDeckCount}개`, label: '내 학습 자료' },
    { icon: '📜', value: `${mistakeCount}개`, label: '실수 명부 기록' },
  ];

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) {
      setAuthMessage('이메일과 6자 이상의 비밀번호를 입력해 주세요.');
      return;
    }
    setAuthBusy(true);
    setAuthMessage('');
    try {
      const msg =
        authMode === 'login'
          ? await onCloudSignIn(email.trim(), password)
          : await onCloudSignUp(email.trim(), password);
      if (msg) setAuthMessage(msg);
      setPassword('');
    } catch (err) {
      setAuthMessage(err?.message || '인증 처리 중 오류가 발생했습니다.');
    } finally {
      setAuthBusy(false);
    }
  };

  return (
    <div className="tab-scroll">
      <div className="profile-header-card">
        <button
          type="button"
          className="profile-settings-btn"
          aria-label="설정 열기"
          onClick={() => {
            playTapSound();
            onOpenSettings();
          }}
        >
          ⚙️
        </button>

        <div className="profile-avatar-circle" aria-label="프로필 사진" style={{ overflow: 'hidden', padding: 0 }}>
          <img
            src="/images/reaper-main.jpg"
            alt="저승사자 프로필"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 22%' }}
          />
        </div>

        <h1 style={{ fontSize: '22px', fontWeight: 900 }}>
          {cloudUser ? cloudUser.email?.split('@')[0] : '나만의 학습자'}
        </h1>
        <div style={{ fontSize: '13px', color: 'var(--duo-text-muted)', marginTop: '4px' }}>
          {cloudUser ? `☁️ ${syncStatus}` : '💾 브라우저 로컬 저장 모드'}
        </div>
      </div>

      {/* Supabase 클라우드 동기화 카드 */}
      {isSupabaseConfigured && (
        <div className="duo-card" style={{ marginBottom: '18px', borderColor: cloudUser ? 'var(--duo-green)' : 'var(--duo-blue-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <strong style={{ fontSize: '15px', fontWeight: 900 }}>
              ☁️ Supabase 클라우드 DB 동기화
            </strong>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 900,
                padding: '2px 8px',
                borderRadius: '999px',
                backgroundColor: cloudUser ? 'var(--duo-green-light)' : 'var(--duo-blue-light)',
                color: cloudUser ? 'var(--duo-green-text)' : 'var(--duo-blue)',
              }}
            >
              {cloudUser ? '연결됨' : '미로그인'}
            </span>
          </div>

          {cloudUser ? (
            <div>
              <p style={{ margin: '0 0 10px', fontSize: '13px', color: 'var(--duo-text-muted)', lineHeight: 1.45 }}>
                <strong>{cloudUser.email}</strong> 계정으로 내 자료·연속 학습·실수 명부가 서울 리전 DB에 암호화 보호(RLS)되어 자동 동기화되고 있어요.
              </p>
              <DuoButton variant="outline" fullWidth onClick={onCloudSignOut} style={{ minHeight: '40px', fontSize: '13px' }}>
                로그아웃 (로컬 모드로 전환)
              </DuoButton>
            </div>
          ) : (
            <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--duo-text-muted)', lineHeight: 1.4 }}>
                로그인하면 PC와 휴대폰 어디서나 내 대화문·독해문과 진도가 자동 동기화됩니다.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                <button
                  type="button"
                  className={`section-pill-btn ${authMode === 'login' ? 'section-pill-btn--active' : ''}`}
                  onClick={() => setAuthMode('login')}
                >
                  로그인
                </button>
                <button
                  type="button"
                  className={`section-pill-btn ${authMode === 'signup' ? 'section-pill-btn--active' : ''}`}
                  onClick={() => setAuthMode('signup')}
                >
                  새 계정 만들기
                </button>
              </div>
              <input
                type="email"
                placeholder="이메일 주소"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  padding: '9px 11px',
                  borderRadius: '10px',
                  border: '2px solid var(--duo-border)',
                  fontSize: '13px',
                  backgroundColor: 'var(--duo-surface)',
                  color: 'var(--duo-text)',
                }}
              />
              <input
                type="password"
                placeholder="비밀번호 (6자 이상)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  padding: '9px 11px',
                  borderRadius: '10px',
                  border: '2px solid var(--duo-border)',
                  fontSize: '13px',
                  backgroundColor: 'var(--duo-surface)',
                  color: 'var(--duo-text)',
                }}
              />
              {authMessage && (
                <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--duo-blue)' }}>
                  {authMessage}
                </div>
              )}
              <DuoButton
                type="submit"
                variant="blue"
                fullWidth
                disabled={authBusy}
                style={{ minHeight: '40px', fontSize: '13px' }}
              >
                {authBusy ? '처리 중...' : authMode === 'login' ? '클라우드 로그인' : '계정 생성 및 동기화 시작'}
              </DuoButton>
            </form>
          )}
        </div>
      )}

      {/* 개인 학습 통계 카드 4장 */}
      <h2 style={{ fontSize: '18px', fontWeight: 900, marginBottom: '10px' }}>나의 학습 통계</h2>
      <div className="profile-stats-grid">
        {stats.map((st) => (
          <div key={st.label} className="duo-card" style={{ padding: '12px 14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '22px' }}>{st.icon}</span>
              <div>
                <div style={{ fontSize: '17px', fontWeight: 900 }}>{st.value}</div>
                <div style={{ fontSize: '12px', color: 'var(--duo-text-muted)' }}>{st.label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 개인 학습 업적 */}
      <h2 style={{ fontSize: '18px', fontWeight: 900, marginBottom: '10px' }}>나의 배지</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {ACHIEVEMENTS.map((ach) => (
          <div key={ach.id} className="duo-card" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                backgroundColor: '#fff4cc',
                border: '2px solid var(--duo-yellow)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                flexShrink: 0,
              }}
            >
              {ach.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '15px', fontWeight: 900 }}>{ach.title}</strong>
                <span style={{ fontSize: '12px', fontWeight: 900, color: 'var(--duo-yellow-shadow)' }}>
                  {ach.level}
                </span>
              </div>
              <div style={{ fontSize: '13px', color: 'var(--duo-text-muted)', marginTop: '2px' }}>
                {ach.desc}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
