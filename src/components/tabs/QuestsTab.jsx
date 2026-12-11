import React, { useState } from 'react';
import { ChestIcon } from '../icons/DuoIcons';
import DuoButton from '../common/DuoButton';
import { playCompleteSound, playTapSound } from '../../utils/sound';

/**
 * QuestsTab - 18단계. 퀘스트 화면
 * - 일일 퀘스트 3개 (XP 50 얻기 / 레슨 2개 완료 / 90% 이상 정확도로 레슨 끝내기)
 * - 다 채운 퀘스트 상자를 누르면 상자가 열리며 보석이 튀어나옵니다!
 * - 아래 친구와 함께하는 퀘스트 칸 포함
 */
export default function QuestsTab({ dailyXp = 50, lessonsToday = 2, onClaimGems }) {
  const [claimedIds, setClaimedIds] = useState([]);
  const [nudgeSent, setNudgeSent] = useState(false);

  const quests = [
    {
      id: 'q-xp',
      title: 'XP 50 얻기',
      current: Math.min(50, dailyXp),
      target: 50,
      reward: 20,
    },
    {
      id: 'q-lessons',
      title: '레슨 2개 완료',
      current: Math.min(2, lessonsToday),
      target: 2,
      reward: 30,
    },
    {
      id: 'q-acc',
      title: '90% 이상 정확도로 레슨 끝내기',
      current: 1,
      target: 1,
      reward: 25,
    },
  ];

  const handleClaim = (quest) => {
    if (quest.current < quest.target || claimedIds.includes(quest.id)) return;
    playCompleteSound();
    setClaimedIds((prev) => [...prev, quest.id]);
    onClaimGems(quest.reward, quest.title);
  };

  return (
    <div className="tab-scroll">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <h1 className="tab-page-title" style={{ marginBottom: 0 }}>
          일일 퀘스트
        </h1>
        <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--duo-orange)' }}>
          ⏰ 9시간 남음
        </span>
      </div>

      {/* 일일 퀘스트 3개 */}
      {quests.map((q) => {
        const pct = Math.round((q.current / q.target) * 100);
        const isComplete = q.current >= q.target;
        const isClaimed = claimedIds.includes(q.id);

        return (
          <div key={q.id} className="quest-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '16px', fontWeight: 900 }}>{q.title}</strong>
              {isComplete && !isClaimed && (
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 900,
                    color: 'var(--duo-blue)',
                    backgroundColor: 'var(--duo-blue-light)',
                    padding: '3px 8px',
                    borderRadius: '999px',
                  }}
                >
                  상자를 눌러 보석 받기!
                </span>
              )}
            </div>

            <div className="quest-bar-row">
              <div className="quest-progress-track">
                <div className="quest-progress-fill" style={{ width: `${pct}%` }} />
                <div className="quest-progress-text">
                  {q.current} / {q.target}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleClaim(q)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  cursor: isComplete && !isClaimed ? 'pointer' : 'default',
                  padding: 0,
                  transform: isComplete && !isClaimed ? 'scale(1.12)' : 'scale(1)',
                  transition: 'transform 0.15s ease',
                }}
                aria-label={`${q.title} 보상 상자`}
              >
                <ChestIcon size={40} opened={isClaimed} />
              </button>
            </div>
          </div>
        );
      })}

      {/* 친구와 함께하는 퀘스트 칸 */}
      <h2 style={{ fontSize: '18px', fontWeight: 900, margin: '20px 0 10px' }}>
        친구와 함께하는 퀘스트
      </h2>
      <div className="quest-card" style={{ borderColor: 'var(--duo-purple)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              backgroundColor: 'var(--duo-purple)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 900,
            }}
          >
            민
          </div>
          <div>
            <div style={{ fontWeight: 900, fontSize: '15px' }}>
              민지님과 완벽한 레슨 10개 끝내기
            </div>
            <div style={{ fontSize: '12px', color: 'var(--duo-text-muted)' }}>
              보상: 30분 두 배 XP + 보석 50개
            </div>
          </div>
        </div>

        <div className="quest-bar-row" style={{ marginBottom: '12px' }}>
          <div className="quest-progress-track">
            <div
              className="quest-progress-fill"
              style={{ width: '70%', backgroundColor: 'var(--duo-purple)' }}
            />
            <div className="quest-progress-text" style={{ color: '#3f1e5c' }}>
              7 / 10
            </div>
          </div>
          <ChestIcon size={36} opened={false} />
        </div>

        <DuoButton
          variant={nudgeSent ? 'outline' : 'blue'}
          fullWidth
          disabled={nudgeSent}
          onClick={() => {
            playTapSound();
            setNudgeSent(true);
          }}
        >
          {nudgeSent ? '✓ 민지님에게 응원을 보냈어요!' : '민지님에게 응원 보내기 👋'}
        </DuoButton>
      </div>
    </div>
  );
}
