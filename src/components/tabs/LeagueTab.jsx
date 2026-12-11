import React from 'react';

const LEAGUE_TIERS = [
  { id: 'bronze', name: '브론즈', color: '#cd7f32' },
  { id: 'silver', name: '실버', color: '#b5c0c9' },
  { id: 'gold', name: '골드', color: '#ffc800' },
  { id: 'sapphire', name: '사파이어', color: '#1cb0f6' },
  { id: 'ruby', name: '루비', color: '#ff4b4b' },
  { id: 'emerald', name: '에메랄드', color: '#58cc02' },
  { id: 'amethyst', name: '자수정', color: '#ce82ff' },
  { id: 'pearl', name: '진주', color: '#ff86d0' },
  { id: 'obsidian', name: '흑요석', color: '#3c3c3c' },
  { id: 'diamond', name: '다이아몬드', color: '#58e1ff' },
];

const AVATAR_COLORS = ['#1cb0f6', '#ff9600', '#ce82ff', '#ff4b4b', '#58cc02', '#2b70c9'];
const SAMPLE_NAMES = [
  '서연', '도윤', '하윤', '시우', '지우', '민준', '서준', '하은', '예준', '지아',
  '유준', '수아', '주원', '지민', '은우', '채원', '건우', '다은', '현우', '윤서',
  '우진', '소율', '연우', '지유', '선우', '예은', '이준', '채은', '시윤',
];

/** 방패 모양 리그 배지 SVG */
function ShieldSvg({ color, size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 44" fill="none">
      <path
        d="M20 3L35 9V21.5C35 30.8 28.6 37.8 20 41C11.4 37.8 5 30.8 5 21.5V9L20 3Z"
        fill={color}
        stroke="rgba(0,0,0,0.16)"
        strokeWidth="2.5"
      />
      <path
        d="M20 11L23 17.5L30 18.5L25 23.2L26.2 30L20 26.6L13.8 30L15 23.2L10 18.5L17 17.5L20 11Z"
        fill="rgba(255,255,255,0.88)"
      />
    </svg>
  );
}

/**
 * LeagueTab - 17단계. 리그 화면
 * - 브론즈~다이아몬드 방패 배지 줄
 * - 같은 리그 30명의 주간 XP 순위표 (내 줄 연한 초록, 승급 구역 초록 화살표, 강등 구역 빨간 화살표)
 * - 주가 끝날 때까지 남은 시간 표시
 */
export default function LeagueTab({ userWeeklyXp = 480 }) {
  // 30명 순위표 생성 후 내 XP 위치에 맞게 정렬
  const players = [
    ...SAMPLE_NAMES.map((name, i) => ({
      id: `p-${i}`,
      name,
      xp: Math.max(40, 820 - i * 25),
      color: AVATAR_COLORS[i % AVATAR_COLORS.length],
      isMe: false,
    })),
    {
      id: 'me',
      name: '나 (밍글)',
      xp: userWeeklyXp,
      color: '#58cc02',
      isMe: true,
    },
  ].sort((a, b) => b.xp - a.xp);

  return (
    <div className="tab-scroll">
      {/* 상단 방패 배지 줄 */}
      <div className="league-shields-row" aria-label="리그 등급 목록">
        {LEAGUE_TIERS.map((tier) => {
          const isCurrent = tier.id === 'gold';
          return (
            <div
              key={tier.id}
              className={`league-shield-item ${isCurrent ? 'league-shield-item--current' : ''}`}
            >
              <ShieldSvg color={tier.color} size={isCurrent ? 48 : 36} />
              <span style={{ fontSize: '11px', fontWeight: 800 }}>{tier.name}</span>
            </div>
          );
        })}
      </div>

      {/* 현재 리그 제목 및 남은 시간 */}
      <div style={{ textAlign: 'center', marginBottom: '16px' }}>
        <h1 style={{ fontSize: '23px', fontWeight: 900 }}>골드 리그</h1>
        <p style={{ margin: '4px 0 6px', fontSize: '14px', color: 'var(--duo-text-muted)' }}>
          상위 7명은 다음 리그로 승급해요!
        </p>
        <span
          style={{
            display: 'inline-block',
            padding: '4px 12px',
            borderRadius: '999px',
            backgroundColor: '#fff4cc',
            color: '#c98a00',
            fontSize: '12px',
            fontWeight: 900,
          }}
        >
          ⏰ 이번 주 종료까지 2일 14시간 남음
        </span>
      </div>

      {/* 30명 주간 XP 순위표 */}
      <div>
        {players.map((player, idx) => {
          const rank = idx + 1;
          return (
            <React.Fragment key={player.id}>
              <div className={`league-row ${player.isMe ? 'league-row--me' : ''}`}>
                <div
                  className="league-rank"
                  style={{
                    color:
                      rank === 1
                        ? '#e5a500'
                        : rank === 2
                          ? '#8c9ba5'
                          : rank === 3
                            ? '#cd7f32'
                            : 'var(--duo-text-muted)',
                  }}
                >
                  {rank <= 3 ? ['🥇', '🥈', '🥉'][rank - 1] : rank}
                </div>

                <div className="league-avatar" style={{ backgroundColor: player.color }}>
                  {player.name[0]}
                </div>

                <div style={{ flex: 1, fontWeight: 800, fontSize: '15px' }}>
                  {player.name}
                </div>

                <div style={{ fontWeight: 900, fontSize: '14px', color: 'var(--duo-text-muted)' }}>
                  {player.xp} XP
                </div>
              </div>

              {/* 7위 아래: 승급 구역 구분선 */}
              {rank === 7 && (
                <div className="league-zone-divider league-zone-divider--promo">
                  <span>▲</span>
                  <span>승급 구역</span>
                  <span>▲</span>
                </div>
              )}

              {/* 25위 아래: 강등 구역 구분선 */}
              {rank === 25 && (
                <div className="league-zone-divider league-zone-divider--demo">
                  <span>▼</span>
                  <span>강등 구역</span>
                  <span>▼</span>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
