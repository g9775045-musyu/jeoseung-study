import React from 'react';
import DuoButton from '../common/DuoButton';
import DuoCard from '../common/DuoCard';
import { FlagIcon, FlameIcon, GemIcon, HeartIcon } from '../icons/DuoIcons';
import { COURSES } from '../../data/courseData';
import { speakText } from '../../utils/sound';

const WEEKDAYS = ['월', '화', '수', '목', '금', '토', '일'];

/**
 * HomeModals - 홈 위 막대(국기/불꽃/하트)와 단원 공책 버튼을 눌렀을 때 열리는 팝업 모음
 */
export default function HomeModals({
  activeModal, // 'courses' | 'streak' | 'hearts' | 'guidebook' | null
  guideUnit,
  courseCode,
  speechLang = 'en-US',
  streak,
  gems,
  hearts,
  onClose,
  onSelectCourse,
  onToggleZeroStreak,
  onRefillHearts,
}) {
  if (!activeModal) return null;

  return (
    <div className="duo-modal-backdrop" onClick={onClose}>
      <div className="duo-modal-sheet" onClick={(e) => e.stopPropagation()}>
        {/* 1. 국기 클릭: 배우는 과정 목록 */}
        {activeModal === 'courses' && (
          <>
            <div className="duo-modal-header">
              <h2 style={{ fontSize: '19px' }}>배우는 과정 목록</h2>
              <button type="button" className="duo-modal-close" onClick={onClose}>
                ✕
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {COURSES.map((course) => (
                <DuoCard
                  key={course.code}
                  selected={course.code === courseCode}
                  onClick={() => {
                    onSelectCourse(course.code);
                    onClose();
                  }}
                  style={{ display: 'flex', alignItems: 'center', gap: '14px' }}
                >
                  <FlagIcon code={course.code} size={36} />
                  <div>
                    <div style={{ fontWeight: 900, fontSize: '16px' }}>{course.name}</div>
                    <div style={{ fontSize: '13px', color: 'var(--duo-text-muted)' }}>
                      {course.learners}
                    </div>
                  </div>
                </DuoCard>
              ))}
            </div>
          </>
        )}

        {/* 2. 불꽃 클릭: 연속 학습 달력 */}
        {activeModal === 'streak' && (
          <>
            <div className="duo-modal-header">
              <h2 style={{ fontSize: '19px' }}>연속 학습 달력</h2>
              <button type="button" className="duo-modal-close" onClick={onClose}>
                ✕
              </button>
            </div>

            <div style={{ textAlign: 'center', marginBottom: '18px' }}>
              <FlameIcon active={streak > 0} size={56} />
              <div
                style={{
                  fontSize: '30px',
                  fontWeight: 900,
                  color: streak > 0 ? 'var(--duo-orange)' : 'var(--duo-text-disabled)',
                }}
              >
                {streak}일 연속 학습!
              </div>
              <p style={{ margin: '6px 0 0', fontSize: '14px', color: 'var(--duo-text-muted)' }}>
                {streak > 0
                  ? '멋져요! 오늘도 레슨을 이어가 볼까요?'
                  : '연속 학습이 0일이면 불꽃이 회색으로 표시돼요.'}
              </p>
            </div>

            {/* 이번 주 7일 달력 표시 */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: '6px',
                padding: '14px 10px',
                borderRadius: '16px',
                border: '2px solid var(--duo-border)',
                marginBottom: '16px',
              }}
            >
              {WEEKDAYS.map((day, idx) => {
                const done = streak > 0 && idx < Math.min(streak, 7);
                return (
                  <div key={day} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '12px', color: 'var(--duo-text-muted)', marginBottom: '6px' }}>
                      {day}
                    </div>
                    <div
                      style={{
                        width: '30px',
                        height: '30px',
                        margin: '0 auto',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 900,
                        fontSize: '14px',
                        backgroundColor: done ? 'var(--duo-orange)' : 'var(--duo-border)',
                        color: done ? '#ffffff' : 'transparent',
                      }}
                    >
                      ✓
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 0일 회색 불꽃 상태 확인용 체험 버튼 */}
            <DuoButton variant="outline" fullWidth onClick={onToggleZeroStreak}>
              {streak > 0 ? '연속 학습 0일(회색 불꽃) 테스트하기' : '연속 학습 7일(주황 불꽃)로 되돌리기'}
            </DuoButton>
          </>
        )}

        {/* 3. 하트 클릭: 하트 충전 창 */}
        {activeModal === 'hearts' && (
          <>
            <div className="duo-modal-header">
              <h2 style={{ fontSize: '19px' }}>하트</h2>
              <button type="button" className="duo-modal-close" onClick={onClose}>
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '12px' }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <HeartIcon key={n} size={34} broken={n > hearts} />
              ))}
            </div>
            <p
              style={{
                textAlign: 'center',
                fontSize: '14px',
                color: 'var(--duo-text-muted)',
                margin: '0 0 18px',
              }}
            >
              {hearts === 5
                ? '하트가 가득 차 있어요! 지금 바로 학습을 시작해 보세요.'
                : `다음 하트 자동 충전까지 2시간 14분 남았어요.`}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <DuoButton
                variant="green"
                fullWidth
                disabled={hearts === 5}
                onClick={() => {
                  onRefillHearts();
                  onClose();
                }}
              >
                <span>❤️ 개인 학습 무료 하트 가득 채우기</span>
              </DuoButton>
              <DuoButton variant="outline" fullWidth onClick={onClose}>
                닫기
              </DuoButton>
            </div>
          </>
        )}

        {/* 4. 단원 공책 버튼 클릭: 핵심 표현 정리 */}
        {activeModal === 'guidebook' && guideUnit && (
          <>
            <div className="duo-modal-header">
              <div>
                <div style={{ fontSize: '12px', fontWeight: 800, color: guideUnit.theme.main }}>
                  {guideUnit.sectionLabel} · 핵심 표현 정리
                </div>
                <h2 style={{ fontSize: '19px' }}>{guideUnit.title}</h2>
              </div>
              <button type="button" className="duo-modal-close" onClick={onClose}>
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {guideUnit.guidebook.map((item, idx) => (
                <DuoCard
                  key={idx}
                  onClick={() => speakText(item.speak || item.en, { lang: speechLang })}
                  style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 900, fontSize: '16px', color: 'var(--duo-blue)' }}>
                      🔊 {item.en}
                    </span>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '15px' }}>{item.ko}</div>
                  <div style={{ fontSize: '13px', color: 'var(--duo-text-muted)' }}>{item.tip}</div>
                </DuoCard>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
