import React from 'react';
import DuoButton from './DuoButton';
import { playTapSound } from '../../utils/sound';

// Phase B: 무섭게 화냈다가 부드럽게 인도하는 저승사자 알림 메시지 4단계
const OWL_NOTIFICATIONS = [
  {
    id: 'daily',
    badge: '매일 오후 8:00',
    title: '저승스터디 · 등불을 켤 시간이다 🌙',
    body: '오늘 하루 5분 약속, 잊지 않았지? 지금 시작하면 내가 다정하게 도와주마.',
  },
  {
    id: 'miss3',
    badge: '3일 미접속 (화냄→인도)',
    title: '저승스터디 · 어허! 3일째 안 보인다?! ⚡',
    body: '갓 쓰고 직접 데리러 갈 뻔했다... 농담이야. 오늘 딱 한 문제만 같이 풀자 🌙',
  },
  {
    id: 'miss7',
    badge: '7일 미접속 (강온)',
    title: '저승스터디 · 네 이름이 명부 코앞이다!! 🔥',
    body: '일주일이나 쉬었구나. 그래도 지금 돌아오면 내가 명부에서 살며시 지워줄게.',
  },
  {
    id: 'urgent',
    badge: '저녁 11시 긴급',
    title: '🚨 자정이면 연속 학습이 끊긴다!!',
    body: '호통치기 전에 얼른 들어오거라! 1분만 투자하면 네 기록을 끝까지 지켜줄게 🏮',
  },
];

// 25단계: 개인 학습용 ?s=화면 바로 열기 목록
const SCREEN_SHORTCUTS = [
  { id: 'onboarding', label: '온보딩' },
  { id: 'home', label: '학습' },
  { id: 'studio', label: '내 자료' },
  { id: 'practice', label: '복습' },
  { id: 'profile', label: '프로필' },
  { id: 'lesson', label: '레슨' },
  { id: 'complete', label: '완료' },
  { id: 'streak', label: '연속학습' },
];

/**
 * SettingsAndNotifyModal - 23단계(알림 시뮬레이션) & 25단계(다크모드 · 큰글자 · ?s=화면 · ?demo=1)
 */
export default function SettingsAndNotifyModal({
  open,
  darkMode,
  largeFont,
  onToggleDarkMode,
  onToggleLargeFont,
  onTriggerPush,
  onJumpScreen,
  onStartDemo,
  onClose,
}) {
  if (!open) return null;

  return (
    <div className="duo-modal-backdrop" onClick={onClose}>
      <div className="duo-modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="duo-modal-header">
          <h2 style={{ fontSize: '19px' }}>⚙️ 설정 · 알림 · 화면 점검</h2>
          <button type="button" className="duo-modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* 25단계: 다크 모드 & 큰 글자 토글 */}
        <h3 style={{ fontSize: '14px', color: 'var(--duo-text-muted)', marginBottom: '8px' }}>
          화면 표시 (25단계 점검)
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px' }}>
          <DuoButton
            variant={darkMode ? 'blue' : 'outline'}
            onClick={onToggleDarkMode}
            style={{ fontSize: '13px', minHeight: '42px' }}
          >
            {darkMode ? '🌙 다크 모드 ON' : '☀️ 라이트 모드'}
          </DuoButton>
          <DuoButton
            variant={largeFont ? 'blue' : 'outline'}
            onClick={onToggleLargeFont}
            style={{ fontSize: '13px', minHeight: '42px' }}
          >
            {largeFont ? '🔠 큰 글자 ON' : '🔤 기본 글자'}
          </DuoButton>
        </div>

        {/* 23단계: 저승사자 강온(화냄→인도) 알림 미리보기 */}
        <h3 style={{ fontSize: '14px', color: 'var(--duo-text-muted)', marginBottom: '8px' }}>
          저승사자 푸시 알림 테스트 (화냄 → 인도)
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px' }}>
          {OWL_NOTIFICATIONS.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                playTapSound();
                onTriggerPush(n);
              }}
              style={{
                border: '2px solid var(--duo-border)',
                borderBottomWidth: '4px',
                borderRadius: '14px',
                padding: '10px 8px',
                backgroundColor: 'var(--duo-white)',
                color: 'var(--duo-text)',
                fontWeight: 800,
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              🔔 {n.badge}
            </button>
          ))}
        </div>

        {/* 25단계: ?s=화면 바로 열기 */}
        <h3 style={{ fontSize: '14px', color: 'var(--duo-text-muted)', marginBottom: '8px' }}>
          화면별 바로 열기 (?s=화면)
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
          {SCREEN_SHORTCUTS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                playTapSound();
                onJumpScreen(sc.id);
                onClose();
              }}
              style={{
                border: '1.5px solid var(--duo-border)',
                borderRadius: '999px',
                padding: '6px 11px',
                backgroundColor: 'var(--duo-surface)',
                color: 'var(--duo-text)',
                fontSize: '12px',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              ?s={sc.id} ({sc.label})
            </button>
          ))}
        </div>

        {/* 25단계: ?demo=1 자동 시연 실행 */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <DuoButton
            variant="orange"
            fullWidth
            onClick={() => {
              onClose();
              onStartDemo();
            }}
          >
            🎬 자동 데모 (?demo=1) 실행하기
          </DuoButton>
          <DuoButton variant="outline" fullWidth onClick={onClose}>
            닫기
          </DuoButton>
        </div>
      </div>
    </div>
  );
}
