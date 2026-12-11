import React, { useEffect, useRef } from 'react';
import DuoCard from '../common/DuoCard';
import WordChip from '../common/WordChip';
import { BearCharacter, LilyCharacter, OwlCharacter } from '../characters/DuoCharacters';
import { playTapSound, speakText } from '../../utils/sound';

/** 스피커 SVG 아이콘 */
function SpeakerSvg({ size = 22, color = '#1cb0f6' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 9.5V14.5H8.2L13.5 19V5L8.2 9.5H4Z" fill={color} />
      <path
        d="M16.5 8.5C17.8 9.6 18.5 10.7 18.5 12C18.5 13.3 17.8 14.4 16.5 15.5"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M19.2 6C21.1 7.6 22 9.7 22 12C22 14.3 21.1 16.4 19.2 18"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 마이크 SVG 아이콘 */
function MicSvg({ size = 24, color = '#1cb0f6' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="8.5" y="3" width="7" height="12" rx="3.5" fill={color} />
      <path
        d="M5.5 11.5C5.5 15.1 8.4 18 12 18C15.6 18 18.5 15.1 18.5 11.5"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M12 18V21.5M9 21.5H15" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function renderCharacter(key) {
  if (key === 'bear') return <BearCharacter size={84} />;
  if (key === 'lily') return <LilyCharacter size={84} />;
  return <OwlCharacter size={84} />;
}

/** 8단계. 그림 고르기 (2×2 카드) */
export function ImageChoiceQuestion({ question, selectedId, disabled, speechLang = 'en-US', onSelect }) {
  return (
    <div>
      <h1 className="lesson-prompt">{question.prompt}</h1>
      <div className="image-choice-grid">
        {question.options.map((opt) => (
          <DuoCard
            key={opt.id}
            selected={selectedId === opt.id}
            interactive={!disabled}
            className="image-choice-card"
            onClick={() => {
              if (disabled) return;
              onSelect(opt.id);
              speakText(opt.en, { lang: speechLang });
            }}
          >
            <span className="image-choice-emoji" aria-hidden="true">
              {opt.emoji}
            </span>
            <span className="image-choice-label">{opt.label}</span>
          </DuoCard>
        ))}
      </div>
    </div>
  );
}

/** 9단계. 문장 번역 (캐릭터 + 스피커 말풍선 + 밑줄 2줄 + 단어 조각 8개) */
export function TranslateQuestion({ question, selectedIndexes, disabled, onToggleIndex }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <h1 className="lesson-prompt">{question.prompt}</h1>

      <div className="character-bubble-row">
        {renderCharacter(question.character)}
        <button
          type="button"
          className="speech-bubble"
          onClick={() => {
            playTapSound();
            speakText(question.sourceText, { lang: question.speakLang || 'ko-KR' });
          }}
        >
          <SpeakerSvg size={22} color="#1cb0f6" />
          <span className="speech-bubble__text">{question.sourceText}</span>
        </button>
      </div>

      {/* 가운데 밑줄 두 줄 (선택한 단어 조각이 올라가는 곳) */}
      <div className="answer-lines">
        {selectedIndexes.map((idx) => (
          <WordChip
            key={`ans-${idx}`}
            word={question.wordBank[idx]}
            onClick={() => !disabled && onToggleIndex(idx)}
          />
        ))}
      </div>

      {/* 아래 단어 조각 8개 (선택된 자리는 회색 빈칸 유지) */}
      <div className="word-bank">
        {question.wordBank.map((word, idx) => (
          <WordChip
            key={`bank-${idx}`}
            word={word}
            placeholder={selectedIndexes.includes(idx)}
            onClick={() => !disabled && onToggleIndex(idx)}
          />
        ))}
      </div>
    </div>
  );
}

/** 10단계. 말하기 (점선 영어/외국어 + 5개 파형 막대 + "지금은 말할 수 없어요") */
export function SpeakQuestion({
  question,
  isListening,
  spokenResult,
  disabled,
  speechLang = 'en-US',
  onStartSpeak,
  onSkipSpeak,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <h1 className="lesson-prompt">{question.prompt}</h1>

      <div className="character-bubble-row" style={{ marginTop: '10px' }}>
        {renderCharacter(question.character)}
        <button
          type="button"
          className="speech-bubble"
          onClick={() => {
            playTapSound();
            speakText(question.targetText, { lang: speechLang });
          }}
        >
          <SpeakerSvg size={22} color="#1cb0f6" />
          <span className="speech-bubble__text speech-bubble__text--dotted">
            {question.targetText}
          </span>
        </button>
      </div>

      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', paddingBottom: '12px' }}>
        <button
          type="button"
          className={`speak-btn ${isListening ? 'speak-btn--listening' : ''}`}
          disabled={disabled}
          onClick={onStartSpeak}
        >
          {isListening ? (
            <>
              {/* 소리 크기에 맞춰 출렁이는 막대 다섯 개 */}
              <div className="wave-bars" aria-label="듣는 중">
                <span className="wave-bar" style={{ animationDelay: '0s' }} />
                <span className="wave-bar" style={{ animationDelay: '0.12s' }} />
                <span className="wave-bar" style={{ animationDelay: '0.24s' }} />
                <span className="wave-bar" style={{ animationDelay: '0.1s' }} />
                <span className="wave-bar" style={{ animationDelay: '0.2s' }} />
              </div>
              <span>듣고 있어요...</span>
            </>
          ) : (
            <>
              <MicSvg size={24} color="#1cb0f6" />
              <span>{spokenResult ? `인식됨: "${spokenResult}"` : '탭하여 말하기'}</span>
            </>
          )}
        </button>

        {!disabled && (
          <button type="button" className="skip-speak-btn" onClick={onSkipSpeak}>
            지금은 말할 수 없어요
          </button>
        )}
      </div>
    </div>
  );
}

/** 11단계. 듣고 쓰기 (큰 스피커 + 거북이 느리게 + 회색 입력 칸) */
export function ListenTypeQuestion({ question, value, disabled, speechLang = 'en-US', onChange }) {
  const inputRef = useRef(null);

  // 문제 진입 시 한 번 읽어주고 입력창에 포커스합니다.
  useEffect(() => {
    const timer = setTimeout(() => {
      speakText(question.audioText, { lang: speechLang, slow: false });
      if (inputRef.current && !disabled) {
        inputRef.current.focus();
      }
    }, 260);
    return () => clearTimeout(timer);
  }, [question.id, speechLang]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <h1 className="lesson-prompt">{question.prompt}</h1>

      <div className="listen-buttons-row">
        <button
          type="button"
          className="listen-big-btn"
          aria-label="보통 속도로 듣기"
          onClick={() => {
            playTapSound();
            speakText(question.audioText, { lang: speechLang, slow: false });
          }}
        >
          <SpeakerSvg size={44} color="#ffffff" />
        </button>

        <button
          type="button"
          className="listen-turtle-btn"
          aria-label="거북이 속도로 느리게 듣기"
          onClick={() => {
            playTapSound();
            speakText(question.audioText, { lang: speechLang, slow: true });
          }}
        >
          🐢
        </button>
      </div>

      <textarea
        ref={inputRef}
        className="listen-textarea"
        placeholder="여기에 들리는 문장을 입력하세요"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
        spellCheck={false}
      />
    </div>
  );
}
