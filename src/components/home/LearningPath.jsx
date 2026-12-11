import React, { useState } from 'react';
import {
  CheckIcon,
  ChestIcon,
  DumbbellIcon,
  NotebookIcon,
  StarIcon,
  TrophyIcon,
} from '../icons/DuoIcons';
import { BearCharacter, LilyCharacter, OwlCharacter } from '../characters/DuoCharacters';
import DuoButton from '../common/DuoButton';
import { playCompleteSound, playTapSound } from '../../utils/sound';

// 지그재그 곡선을 만드는 좌우 이동값(px)
const ZIGZAG_OFFSETS = [0, -52, -70, -38, 12, 56, 68, 34];

/** 단원별 캐릭터를 반환하는 도우미 함수 */
function renderUnitCharacter(characterKey) {
  if (characterKey === 'bear') return <BearCharacter size={86} />;
  if (characterKey === 'lily') return <LilyCharacter size={86} />;
  return <OwlCharacter size={88} />;
}

/**
 * LearningPath - 5단계(학습 경로) & 6단계(레슨 열기 말풍선)
 * - 초록 → 보라 → 파랑으로 이어지는 단원 머리와 공책 버튼
 * - 지그재그로 내려오는 입체 원형 레슨 칸 (지름 70px, 아래 8px 그림자)
 * - 칸을 누르면 아래로 말풍선 상자가 튀어나오며 상태별 버튼을 보여줍니다.
 */
export default function LearningPath({
  units,
  openedChests,
  onOpenGuidebook,
  onOpenChest,
  onStartLesson,
}) {
  // 현재 펼쳐진 레슨 말풍선의 노드 ID
  const [selectedNodeId, setSelectedNodeId] = useState(null);

  const handleNodeClick = (unit, node) => {
    // 보물 상자 클릭 시 바로 보석 획득 처리
    if (node.type === 'chest') {
      if (node.status === 'available' && !openedChests.includes(node.id)) {
        playCompleteSound();
        onOpenChest(node.id, node.rewardGems || 25);
      } else {
        playTapSound();
        setSelectedNodeId((prev) => (prev === node.id ? null : node.id));
      }
      return;
    }

    playTapSound();
    setSelectedNodeId((prev) => (prev === node.id ? null : node.id));
  };

  /** 칸 안에 들어갈 아이콘 결정 (완료=체크, 진행중=흰별, 잠금=회색별, 복습=아령, 트로피=트로피) */
  const renderNodeIcon = (node, isLocked) => {
    const iconColor = isLocked ? '#afafaf' : '#ffffff';
    if (node.type === 'chest') {
      return <ChestIcon size={46} opened={openedChests.includes(node.id)} />;
    }
    if (node.type === 'practice') {
      return <DumbbellIcon size={32} color={iconColor} />;
    }
    if (node.type === 'trophy') {
      return <TrophyIcon size={32} color={iconColor} />;
    }
    if (node.status === 'completed') {
      return <CheckIcon size={32} color="#ffffff" />;
    }
    return <StarIcon size={32} color={iconColor} />;
  };

  return (
    <div className="home-scroll-area" onClick={() => setSelectedNodeId(null)}>
      {units.map((unit, unitIndex) => (
        <section key={unit.id} className="unit-section">
          {/* 5단계: 단원 머리 (초록 → 보라 → 파랑) */}
          <div
            className="unit-header"
            style={{
              '--unit-main': unit.theme.main,
              '--unit-shadow': unit.theme.shadow,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="unit-header__kicker">{unit.sectionLabel}</div>
              <h2 className="unit-header__title">{unit.title}</h2>
            </div>

            {/* 공책 버튼: 누르면 그 단원의 핵심 표현 정리 모달 열기 */}
            <button
              type="button"
              className="unit-guide-btn"
              aria-label={`${unit.title} 핵심 표현 정리 보기`}
              onClick={() => {
                playTapSound();
                onOpenGuidebook(unit);
              }}
            >
              <NotebookIcon size={22} color="#ffffff" />
            </button>
          </div>

          {/* 지그재그 레슨 경로 */}
          <div className="path-column">
            {unit.nodes.map((node, nodeIndex) => {
              const offsetX = ZIGZAG_OFFSETS[(unitIndex * 3 + nodeIndex) % ZIGZAG_OFFSETS.length];
              const isLocked = node.status === 'locked';
              const isActive = node.status === 'active';
              const isCompleted = node.status === 'completed';
              const isChest = node.type === 'chest';
              const isPopoverOpen = selectedNodeId === node.id;

              // 각 단원의 2번째 칸(인덱스 1) 옆 빈자리에 캐릭터를 배치합니다.
              const showCharacterHere = nodeIndex === 1;
              const charSide = offsetX <= 0 ? 'right' : 'left';

              const nodeButton = (
                <button
                  type="button"
                  className={[
                    'lesson-node',
                    isLocked && !isChest ? 'lesson-node--locked' : '',
                    isChest ? 'lesson-node--chest' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  style={
                    !isLocked && !isChest
                      ? {
                          '--node-bg': unit.theme.main,
                          '--node-shadow': unit.theme.shadow,
                        }
                      : undefined
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNodeClick(unit, node);
                  }}
                  aria-label={node.title}
                >
                  {renderNodeIcon(node, isLocked)}
                </button>
              );

              return (
                <div key={node.id} className="path-node-row">
                  {/* 캐릭터 일러스트 (지그재그 빈자리) */}
                  {showCharacterHere && (
                    <div className={`path-character-slot path-character-slot--${charSide}`}>
                      {renderUnitCharacter(unit.character)}
                    </div>
                  )}

                  {/* 지그재그 위치가 적용된 원형 칸 */}
                  <div
                    className="path-node-anchor"
                    style={{ transform: `translateX(${offsetX}px)` }}
                  >
                    {isActive ? (
                      <div className="active-ring">
                        {/* 지금 할 칸 위에서 살랑이는 '시작' 말풍선 */}
                        {!isPopoverOpen && (
                          <div
                            className="start-bubble"
                            style={{ '--unit-main': unit.theme.main }}
                          >
                            시작
                          </div>
                        )}
                        {nodeButton}
                      </div>
                    ) : (
                      nodeButton
                    )}
                  </div>

                  {/* 6단계: 칸을 누르면 아래로 튀어나오는 레슨 열기 말풍선 상자 */}
                  {isPopoverOpen && (
                    <div
                      className={`lesson-popover ${isLocked ? 'lesson-popover--locked' : ''}`}
                      style={!isLocked ? { '--pop-bg': unit.theme.main } : undefined}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* 위쪽 칸을 가리키는 말풍선 화살표 */}
                      <div
                        className="lesson-popover__arrow"
                        style={{ left: `calc(50% + ${offsetX}px)` }}
                      />

                      <div className="lesson-popover__title">{node.title}</div>

                      {isLocked ? (
                        <>
                          <div className="lesson-popover__sub">
                            이전 레벨을 모두 완료하세요
                          </div>
                          <DuoButton variant="outline" fullWidth disabled>
                            잠겨 있음
                          </DuoButton>
                        </>
                      ) : isChest ? (
                        <>
                          <div className="lesson-popover__sub">
                            이미 열어본 보물 상자예요! (+{node.rewardGems} 보석 획득 완료)
                          </div>
                          <DuoButton
                            variant="white"
                            fullWidth
                            style={{ color: unit.theme.main }}
                            onClick={() => setSelectedNodeId(null)}
                          >
                            확인
                          </DuoButton>
                        </>
                      ) : (
                        <>
                          <div className="lesson-popover__sub">{node.lessonProgress}</div>
                          <DuoButton
                            variant="white"
                            fullWidth
                            style={{
                              color: unit.theme.main,
                              border: 'none',
                              boxShadow: '0 4px 0 rgba(0,0,0,0.16)',
                            }}
                            onClick={() => {
                              setSelectedNodeId(null);
                              onStartLesson(unit, node);
                            }}
                          >
                            {isCompleted ? `복습 +${node.xp} XP` : `시작 +${node.xp} XP`}
                          </DuoButton>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
