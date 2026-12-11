import React, { useEffect, useState } from 'react';
import PhoneShell from './components/common/PhoneShell';
import TopStatsBar from './components/home/TopStatsBar';
import LearningPath from './components/home/LearningPath';
import HomeModals from './components/home/HomeModals';
import SectionPickerModal from './components/home/SectionPickerModal';
import BottomNav from './components/common/BottomNav';
import LessonScreen from './components/lesson/LessonScreen';
import LessonCompleteScreen from './components/celebration/LessonCompleteScreen';
import StreakCelebrationScreen from './components/celebration/StreakCelebrationScreen';
import MyStudyStudio from './components/tabs/MyStudyStudio';
import PracticeTab from './components/tabs/PracticeTab';
import ProfileTab from './components/tabs/ProfileTab';
import OnboardingFlow from './components/onboarding/OnboardingFlow';
import SettingsAndNotifyModal from './components/common/SettingsAndNotifyModal';
import VocabPracticeScreen from './components/vocab/VocabPracticeScreen';
import { getCoursePack } from './data/multilingualData';
import {
  BUILTIN_VOCAB_BY_LANG,
  enrichMeaningsWithTranslate,
  extractRawWordsFromDeck,
} from './utils/vocabExtractor';
import { playCorrectSound } from './utils/sound';
import { supabase } from './services/supabaseClient';
import {
  clearMistakesInCloud,
  deleteDeckFromCloud,
  fetchCloudStudyData,
  recordMistakeToCloud,
  saveDeckToCloud,
  syncProfileToCloud,
  updateDeckLangInCloud,
} from './services/cloudSync';

const HEART_REFILL_SECONDS = 4 * 60 * 60;
const STORAGE_KEY_DECKS = 'reaper_study_custom_decks_v1';
const STORAGE_KEY_MISTAKES = 'reaper_study_mistakes_v1';
const STORAGE_KEY_STATS = 'reaper_study_stats_v1';

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function formatCountdown(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${h}시간 ${String(m).padStart(2, '0')}분 ${String(s).padStart(2, '0')}초`;
}

/**
 * App.jsx - 개인 자기 학습 전용 '저승스터디' 메인 앱
 * - 4개 언어(영어 · 일본어 · 스페인어 · 중국어) × 초급·중급 실생활 대화 섹션
 * - 불필요한 경쟁/유료 기능(리그 · 상점 · 슈퍼 결제 · 보석 · 친구) 제거
 * - 하단 4개 핵심 탭: 학습 · 내 자료(대화문/독해문 직접 입력) · 복습(실수 명부) · 프로필
 * - 내 자료와 실수 명부, 학습 통계는 브라우저 localStorage에 자동 저장됩니다.
 */
export default function App() {
  const savedStats = loadJson(STORAGE_KEY_STATS, {
    courseCode: 'en',
    streak: 7,
    totalXp: 1240,
  });

  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'studio' | 'practice' | 'profile'
  const [courseCode, setCourseCode] = useState(savedStats.courseCode || 'en');
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [streak, setStreak] = useState(savedStats.streak ?? 7);
  const [totalXp, setTotalXp] = useState(savedStats.totalXp ?? 1240);
  const [hearts, setHearts] = useState(5);
  const [heartTimerSec, setHeartTimerSec] = useState(HEART_REFILL_SECONDS);

  // 개인 학습 전용 저장 데이터 (내가 직접 입력한 대화문/독해문 + 실수 명부)
  const [customDecks, setCustomDecks] = useState(() => loadJson(STORAGE_KEY_DECKS, []));
  const [mistakes, setMistakes] = useState(() => loadJson(STORAGE_KEY_MISTAKES, []));

  // Supabase 클라우드 로그인 세션 및 동기화 상태
  const [cloudUser, setCloudUser] = useState(null);
  const [syncStatus, setSyncStatus] = useState('로컬 저장 중');

  const currentCourse = getCoursePack(courseCode);
  const safeSectionIdx = Math.min(activeSectionIdx, currentCourse.sections.length - 1);
  const currentSection = currentCourse.sections[safeSectionIdx];
  const currentUnits = currentSection.units;

  const [darkMode, setDarkMode] = useState(false);
  const [largeFont, setLargeFont] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [pushNotice, setPushNotice] = useState(null);

  const [activeModal, setActiveModal] = useState(null);
  const [guideUnit, setGuideUnit] = useState(null);
  const [openedChests, setOpenedChests] = useState([]);
  const [toastMsg, setToastMsg] = useState('');
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showSectionPicker, setShowSectionPicker] = useState(false);

  const [showOnboarding, setShowOnboarding] = useState(false);
  const [activeLesson, setActiveLesson] = useState(null);
  const [activeVocabSession, setActiveVocabSession] = useState(null);
  const [lessonSummary, setLessonSummary] = useState(null);
  const [showStreakScreen, setShowStreakScreen] = useState(false);

  // 개인 학습 데이터 자동 저장 (localStorage)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DECKS, JSON.stringify(customDecks));
    } catch {
      // 저장 공간 예외 무시
    }
  }, [customDecks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_MISTAKES, JSON.stringify(mistakes));
    } catch {
      // 저장 공간 예외 무시
    }
  }, [mistakes]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY_STATS,
        JSON.stringify({ courseCode, streak, totalXp })
      );
    } catch {
      // 저장 공간 예외 무시
    }
    // 로그인되어 있으면 Supabase 클라우드 프로필에도 자동 동기화
    if (cloudUser) {
      syncProfileToCloud(cloudUser, { courseCode, streak, totalXp, hearts }).catch(() => {});
    }
  }, [courseCode, streak, totalXp, hearts, cloudUser]);

  // Supabase 인증 세션 감시 및 로그인 시 클라우드 데이터 자동 불러오기
  useEffect(() => {
    if (!supabase) return undefined;

    const loadUserCloud = async (user) => {
      setCloudUser(user || null);
      if (!user) {
        setSyncStatus('로컬 저장 중');
        return;
      }
      setSyncStatus('클라우드 동기화 중...');
      try {
        const cloud = await fetchCloudStudyData(user);
        if (cloud?.profile) {
          setCourseCode(cloud.profile.courseCode || 'en');
          setStreak(cloud.profile.streak ?? 7);
          setTotalXp(cloud.profile.totalXp ?? 1240);
          setHearts(cloud.profile.hearts ?? 5);
        } else {
          await syncProfileToCloud(user, { courseCode, streak, totalXp, hearts });
        }
        if (cloud?.decks && cloud.decks.length > 0) {
          setCustomDecks(cloud.decks);
        }
        if (cloud?.mistakes && cloud.mistakes.length > 0) {
          setMistakes(cloud.mistakes);
        }
        setSyncStatus('클라우드 동기화 완료');
      } catch {
        setSyncStatus('동기화 대기 (로컬 안전 보관)');
      }
    };

    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) loadUserCloud(data.user);
    });

    const { data: authSub } = supabase.auth.onAuthStateChange((_event, session) => {
      loadUserCloud(session?.user || null);
    });

    return () => {
      authSub?.subscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-scale', largeFont ? 'large' : 'normal');
  }, [largeFont]);

  const jumpToScreen = (screenName) => {
    setShowOnboarding(false);
    setActiveLesson(null);
    setLessonSummary(null);
    setShowStreakScreen(false);

    switch (screenName) {
      case 'onboarding':
        setShowOnboarding(true);
        break;
      case 'lesson':
        setActiveLesson({
          title: currentUnits[0].nodes[0].title,
          questions: currentUnits[0].questions,
          speechLang: currentCourse.speechLang,
        });
        break;
      case 'complete':
        setLessonSummary({ xp: 15, elapsedSec: 46, accuracy: 100, lessonTitle: currentUnits[0].title });
        break;
      case 'streak':
        setShowStreakScreen(true);
        break;
      case 'studio':
      case 'practice':
      case 'profile':
      case 'home':
        setActiveTab(screenName);
        break;
      default:
        setActiveTab('home');
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get('s');
    const demo = params.get('demo');
    if (s) jumpToScreen(s);
    if (demo === '1') {
      jumpToScreen('home');
      setDemoMode(true);
    }
  }, []);

  useEffect(() => {
    if (!demoMode) return undefined;

    if (!activeLesson && !lessonSummary && !showStreakScreen && !showOnboarding) {
      const t = setTimeout(() => {
        setActiveLesson({
          title: currentUnits[0].nodes[0].title,
          questions: currentUnits[0].questions,
          speechLang: currentCourse.speechLang,
        });
      }, 1400);
      return () => clearTimeout(t);
    }

    if (lessonSummary) {
      const t = setTimeout(() => {
        setTotalXp((xp) => xp + lessonSummary.xp);
        setLessonSummary(null);
        setShowStreakScreen(true);
      }, 2200);
      return () => clearTimeout(t);
    }

    if (showStreakScreen) {
      const t = setTimeout(() => {
        setStreak((s) => s + 1);
        setShowStreakScreen(false);
        setDemoMode(false);
        showToast('🎬 자동 데모 시연이 완료되었습니다!');
      }, 3000);
      return () => clearTimeout(t);
    }

    return undefined;
  }, [demoMode, activeLesson, lessonSummary, showStreakScreen, showOnboarding]);

  useEffect(() => {
    if (hearts >= 5) {
      setHeartTimerSec(HEART_REFILL_SECONDS);
      return undefined;
    }
    const interval = setInterval(() => {
      setHeartTimerSec((prev) => {
        if (prev <= 1) {
          setHearts((h) => Math.min(5, h + 1));
          return HEART_REFILL_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [hearts]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2600);
  };

  const triggerPushNotification = (notice) => {
    playCorrectSound();
    setPushNotice(notice);
    setTimeout(() => {
      setPushNotice((curr) => (curr?.id === notice.id ? null : curr));
    }, 4200);
  };

  const handleRecordMistake = (question) => {
    setMistakes((prev) => {
      if (prev.some((m) => m.id === question.id)) return prev;
      return [question, ...prev].slice(0, 30);
    });
    if (cloudUser) {
      recordMistakeToCloud(cloudUser, courseCode, question).catch(() => {});
    }
  };

  // Supabase 이메일 로그인 / 회원가입 / 로그아웃 핸들러
  const handleCloudSignIn = async (email, password) => {
    if (!supabase) return 'Supabase가 설정되지 않았습니다.';
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    showToast('☁️ 클라우드 로그인 완료! 학습 기록이 동기화됩니다.');
    return '';
  };

  const handleCloudSignUp = async (email, password) => {
    if (!supabase) return 'Supabase가 설정되지 않았습니다.';
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
    if (!data?.session) {
      return '가입 확인 이메일을 보냈어요! 메일함에서 인증 링크를 누른 뒤 로그인해 주세요.';
    }
    showToast('🎉 계정이 생성되어 클라우드 동기화가 시작되었어요!');
    return '';
  };

  const handleCloudSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setCloudUser(null);
    setSyncStatus('로컬 저장 중');
    showToast('로그아웃했어요. 로컬 저장 모드로 계속 학습할 수 있어요.');
  };

  // 독해문/대화문에서 핵심 단어를 자동 추출하고 한국어 해석을 채워 단어 연습 모드를 엽니다.
  const handleStartVocabFromDeck = async (deck) => {
    const rawWords = extractRawWordsFromDeck(deck);
    const hasMissing = rawWords.some((w) => !w.meaning);
    setActiveVocabSession({
      title: `${deck.title} · 추출 단어`,
      langCode: deck.langCode || 'en',
      speechLang: deck.speechLang || 'en-US',
      words: rawWords,
      isLoadingMeanings: hasMissing,
    });

    if (hasMissing && rawWords.length > 0) {
      const enriched = await enrichMeaningsWithTranslate(rawWords, deck.langCode || 'en');
      setActiveVocabSession((prev) =>
        prev ? { ...prev, words: enriched, isLoadingMeanings: false } : null
      );
    }
  };

  const renderGlobalOverlays = () => (
    <>
      {pushNotice && (
        <div
          className="push-notification-banner"
          role="alert"
          onClick={() => setPushNotice(null)}
        >
          <div className="push-notification-icon" style={{ backgroundColor: '#232931' }}>
            🏮
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '13px', fontWeight: 900 }}>{pushNotice.title}</strong>
              <span style={{ fontSize: '11px', color: '#888888' }}>지금</span>
            </div>
            <div style={{ fontSize: '13px', marginTop: '3px', lineHeight: 1.35 }}>
              {pushNotice.body}
            </div>
          </div>
        </div>
      )}

      {demoMode && (
        <button type="button" className="demo-pill" onClick={() => setDemoMode(false)}>
          ● DEMO 중지
        </button>
      )}
    </>
  );

  if (showOnboarding) {
    return (
      <OnboardingFlow
        onLoginExisting={() => {
          setShowOnboarding(false);
          setActiveTab('home');
        }}
        onCompleteToLesson={({ courseCode: lang }) => {
          const pack = getCoursePack(lang);
          const firstUnit = pack.sections[0].units[0];
          setCourseCode(lang);
          setActiveSectionIdx(0);
          setShowOnboarding(false);
          setActiveLesson({
            title: firstUnit.nodes[0].title,
            questions: firstUnit.questions,
            speechLang: pack.speechLang,
          });
        }}
      />
    );
  }

  if (showStreakScreen) {
    return (
      <div style={{ position: 'relative' }}>
        <StreakCelebrationScreen
          prevStreak={streak}
          onDone={(updatedStreak) => {
            setStreak(updatedStreak);
            setShowStreakScreen(false);
            showToast(`🔥 ${updatedStreak}일 연속 학습 달성!`);
          }}
        />
        {renderGlobalOverlays()}
      </div>
    );
  }

  if (lessonSummary) {
    return (
      <div style={{ position: 'relative' }}>
        <LessonCompleteScreen
          summary={lessonSummary}
          onContinue={() => {
            setTotalXp((xp) => xp + lessonSummary.xp);
            setLessonSummary(null);
            setShowStreakScreen(true);
          }}
        />
        {renderGlobalOverlays()}
      </div>
    );
  }

  if (activeVocabSession) {
    return (
      <VocabPracticeScreen
        title={activeVocabSession.title}
        langCode={activeVocabSession.langCode}
        speechLang={activeVocabSession.speechLang}
        initialWords={activeVocabSession.words}
        isLoadingMeanings={activeVocabSession.isLoadingMeanings}
        onExit={() => setActiveVocabSession(null)}
        onCompleteXp={(xp) => {
          setTotalXp((prev) => prev + xp);
          showToast(`🔤 단어 연습 완료! +${xp} XP 획득!`);
        }}
      />
    );
  }

  if (activeLesson) {
    return (
      <div style={{ position: 'relative' }}>
        <LessonScreen
          lessonTitle={activeLesson.title}
          questions={activeLesson.questions}
          speechLang={activeLesson.speechLang}
          hearts={hearts}
          nextHeartText={formatCountdown(heartTimerSec)}
          demoMode={demoMode}
          onLoseHeart={() => setHearts((h) => Math.max(0, h - 1))}
          onRecordMistake={handleRecordMistake}
          onRefillHeartsFree={() => setHearts(5)}
          onGainPracticeHeart={() => setHearts((h) => Math.min(5, h + 1))}
          onExit={() => {
            setDemoMode(false);
            setActiveLesson(null);
          }}
          onComplete={(summary) => {
            setActiveLesson(null);
            setLessonSummary(summary);
          }}
        />
        {renderGlobalOverlays()}
      </div>
    );
  }

  return (
    <PhoneShell statusBg={darkMode ? '#131f24' : '#ffffff'} statusDark={darkMode}>
      {renderGlobalOverlays()}

      {toastMsg && (
        <div
          style={{
            position: 'absolute',
            top: '56px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#2b2b2b',
            color: '#ffffff',
            padding: '10px 16px',
            borderRadius: '14px',
            fontSize: '13px',
            fontWeight: 800,
            whiteSpace: 'nowrap',
            zIndex: 120,
            boxShadow: '0 6px 16px rgba(0,0,0,0.2)',
          }}
        >
          {toastMsg}
        </div>
      )}

      {activeTab === 'home' && (
        <TopStatsBar
          courseCode={courseCode}
          streak={streak}
          totalXp={totalXp}
          hearts={hearts}
          onOpenCourses={() => setActiveModal('courses')}
          onOpenStreak={() => setActiveModal('streak')}
          onOpenHearts={() => setActiveModal('hearts')}
        />
      )}

      {activeTab === 'home' && (
        <>
          {/* 초급 · 중급 · 고급 단계별 섹션 선택 바 */}
          <div style={{ padding: '10px 16px 2px', backgroundColor: 'var(--duo-bg)' }}>
            <button
              type="button"
              onClick={() => setShowSectionPicker(true)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: '14px',
                border: '2px solid var(--duo-border)',
                borderBottomWidth: '4px',
                backgroundColor: 'var(--duo-white)',
                color: 'var(--duo-text)',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 900,
                    padding: '3px 8px',
                    borderRadius: '999px',
                    backgroundColor:
                      currentSection.level === '고급'
                        ? '#f3e5ff'
                        : currentSection.level === '중급'
                          ? '#ddf4ff'
                          : '#d7ffb8',
                    color:
                      currentSection.level === '고급'
                        ? '#8e44ec'
                        : currentSection.level === '중급'
                          ? '#1899d6'
                          : '#58a700',
                  }}
                >
                  {currentSection.level}
                </span>
                <strong style={{ fontSize: '14px', fontWeight: 900 }}>
                  {currentSection.label}
                </strong>
              </div>
              <span style={{ fontSize: '12px', fontWeight: 900, color: 'var(--duo-blue)' }}>
                섹션 변경 ({safeSectionIdx + 1}/{currentCourse.sections.length}) ▾
              </span>
            </button>
          </div>

          <LearningPath
            units={currentUnits}
            openedChests={openedChests}
            onOpenGuidebook={(unit) => {
              setGuideUnit(unit);
              setActiveModal('guidebook');
            }}
            onOpenChest={(id) => {
              setOpenedChests((p) => [...p, id]);
              setTotalXp((xp) => xp + 25);
              showToast('🎉 보너스 +25 XP 획득!');
            }}
            onStartLesson={(unit, node) =>
              setActiveLesson({
                title: node.title,
                questions: unit.questions,
                speechLang: currentCourse.speechLang,
              })
            }
          />
        </>
      )}

      {/* 내 자료: 대화문 · 독해문 직접 입력 & 자동 레슨 생성 */}
      {activeTab === 'studio' && (
        <MyStudyStudio
          customDecks={customDecks}
          onSaveDeck={async (deck) => {
            if (cloudUser) {
              try {
                const saved = await saveDeckToCloud(cloudUser, deck);
                const syncedDeck = saved ? { ...deck, id: saved.id } : deck;
                setCustomDecks((prev) => [syncedDeck, ...prev]);
                showToast(`☁️ '${deck.title}' 클라우드 저장 완료!`);
                return;
              } catch {
                // 실패 시 로컬 저장으로 폴백
              }
            }
            setCustomDecks((prev) => [deck, ...prev]);
            showToast(`📖 '${deck.title}' 저장 완료! 바로 낭독·문제 풀기가 가능해요.`);
          }}
          onSaveManyDecks={async (decks) => {
            if (cloudUser) {
              const savedList = [];
              for (const d of decks) {
                try {
                  const saved = await saveDeckToCloud(cloudUser, d);
                  savedList.push(saved ? { ...d, id: saved.id } : d);
                } catch {
                  savedList.push(d);
                }
              }
              setCustomDecks((prev) => [...savedList, ...prev]);
              showToast(`☁️ 4개 언어 테스트 예문 ${savedList.length}개를 클라우드에 저장했어요!`);
              return;
            }
            setCustomDecks((prev) => [...decks, ...prev]);
            showToast(`🧪 4개 언어 테스트 예문 ${decks.length}개를 추가했어요!`);
          }}
          onUpdateDeckLang={(deckId, newLangCode, newSpeechLang) => {
            setCustomDecks((prev) =>
              prev.map((d) =>
                d.id === deckId ? { ...d, langCode: newLangCode, speechLang: newSpeechLang } : d
              )
            );
            if (cloudUser) {
              updateDeckLangInCloud(cloudUser, deckId, newLangCode, newSpeechLang).catch(() => {});
            }
          }}
          onDeleteDeck={(deckId) => {
            setCustomDecks((prev) => prev.filter((d) => d.id !== deckId));
            if (cloudUser) {
              deleteDeckFromCloud(cloudUser, deckId).catch(() => {});
            }
            showToast('자료를 삭제했어요.');
          }}
          onStartCustomLesson={(title, questions, speechLang) =>
            setActiveLesson({ title, questions, speechLang })
          }
          onStartVocabFromDeck={handleStartVocabFromDeck}
        />
      )}

      {/* 복습 & 실수 명부 */}
      {activeTab === 'practice' && (
        <PracticeTab
          mistakes={mistakes}
          courseName={currentCourse.name}
          onStartVocabPractice={() =>
            setActiveVocabSession({
              title: `${currentCourse.name} 실생활 핵심 단어장`,
              langCode: courseCode,
              speechLang: currentCourse.speechLang,
              words: BUILTIN_VOCAB_BY_LANG[courseCode] || BUILTIN_VOCAB_BY_LANG.en,
              isLoadingMeanings: false,
            })
          }
          onStartQuickPractice={() =>
            setActiveLesson({
              title: `${currentCourse.name} 실전 대화 복습`,
              questions: currentUnits[0].questions,
              speechLang: currentCourse.speechLang,
            })
          }
          onStartMistakeReview={() =>
            setActiveLesson({
              title: '📜 실수 명부 집중 복습',
              questions: mistakes,
              speechLang: currentCourse.speechLang,
            })
          }
          onClearMistakes={() => {
            setMistakes([]);
            if (cloudUser) {
              clearMistakesInCloud(cloudUser).catch(() => {});
            }
            showToast('✨ 실수 명부를 깨끗하게 비웠어요!');
          }}
        />
      )}

      {/* 개인 학습 프로필 */}
      {activeTab === 'profile' && (
        <ProfileTab
          streak={streak}
          totalXp={totalXp}
          customDeckCount={customDecks.length}
          mistakeCount={mistakes.length}
          cloudUser={cloudUser}
          syncStatus={syncStatus}
          onCloudSignIn={handleCloudSignIn}
          onCloudSignUp={handleCloudSignUp}
          onCloudSignOut={handleCloudSignOut}
          onOpenSettings={() => setShowSettingsModal(true)}
        />
      )}

      <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />

      <HomeModals
        activeModal={activeModal}
        guideUnit={guideUnit}
        courseCode={courseCode}
        speechLang={currentCourse.speechLang}
        streak={streak}
        hearts={hearts}
        onClose={() => setActiveModal(null)}
        onSelectCourse={(code) => {
          setCourseCode(code);
          setActiveSectionIdx(0);
          showToast('배우는 언어를 변경했어요!');
        }}
        onToggleZeroStreak={() => setStreak((prev) => (prev > 0 ? 0 : 7))}
        onRefillHearts={() => {
          setHearts(5);
          showToast('❤️ 하트가 5개로 가득 찼어요!');
        }}
      />

      <SectionPickerModal
        open={showSectionPicker}
        courseName={currentCourse.name}
        sections={currentCourse.sections}
        activeSectionIdx={safeSectionIdx}
        onSelectSection={(idx) => setActiveSectionIdx(idx)}
        onClose={() => setShowSectionPicker(false)}
      />

      <SettingsAndNotifyModal
        open={showSettingsModal}
        darkMode={darkMode}
        largeFont={largeFont}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        onToggleLargeFont={() => setLargeFont((f) => !f)}
        onTriggerPush={triggerPushNotification}
        onJumpScreen={jumpToScreen}
        onStartDemo={() => {
          jumpToScreen('home');
          setDemoMode(true);
        }}
        onClose={() => setShowSettingsModal(false)}
      />
    </PhoneShell>
  );
}
