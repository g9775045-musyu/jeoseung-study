import { supabase } from './supabaseClient';
import { encryptSensitiveText, decryptSensitiveText } from '../utils/crypto';

/**
 * cloudSync.js - Supabase 클라우드 동기화 서비스
 * - 로그인한 사용자의 학습 통계, 내 자료(대화문/독해문), 실수 명부를
 *   Supabase PostgreSQL(RLS 보호)에 안전하게 저장하고 불러옵니다.
 * - 민감한 프로필 정보(이메일/메모)는 저장 전 AES-256-GCM으로 암호화합니다.
 */

/** 클라우드에서 내 학습 데이터 전체 불러오기 */
export async function fetchCloudStudyData(user) {
  if (!supabase || !user) return null;

  const [profileRes, decksRes, mistakesRes] = await Promise.all([
    supabase
      .from('user_study_profiles')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle(),
    supabase
      .from('custom_study_decks')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false }),
    supabase
      .from('mistake_notebook')
      .select('*')
      .eq('user_id', user.id)
      .eq('mastered', false)
      .order('updated_at', { ascending: false }),
  ]);

  let decryptedNote = '';
  if (profileRes.data?.encrypted_profile) {
    try {
      decryptedNote = await decryptSensitiveText(profileRes.data.encrypted_profile, user.id);
    } catch {
      decryptedNote = '';
    }
  }

  return {
    profile: profileRes.data
      ? {
          courseCode: profileRes.data.course_code,
          streak: profileRes.data.streak_days,
          totalXp: profileRes.data.total_xp,
          hearts: profileRes.data.hearts,
          note: decryptedNote,
        }
      : null,
    decks: (decksRes.data || []).map((row) => ({
      id: row.id,
      title: row.title,
      mode: row.mode,
      langCode: row.lang_code,
      speechLang: row.speech_lang,
      items: Array.isArray(row.items) ? row.items : [],
      createdAt: new Date(row.created_at).toLocaleDateString('ko-KR'),
    })),
    mistakes: (mistakesRes.data || []).map((row) => row.question_payload),
  };
}

/** 내 학습 통계(연속 학습일 · 총 XP · 하트 · 언어) 클라우드 동기화 */
export async function syncProfileToCloud(user, stats) {
  if (!supabase || !user) return;
  const encryptedProfile = await encryptSensitiveText(
    JSON.stringify({ email: user.email || '', updated: Date.now() }),
    user.id
  );

  await supabase.from('user_study_profiles').upsert(
    {
      user_id: user.id,
      encrypted_profile: encryptedProfile,
      course_code: stats.courseCode,
      streak_days: stats.streak,
      total_xp: stats.totalXp,
      hearts: stats.hearts,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' }
  );
}

/** 내가 만든 대화문 · 독해문 자료를 클라우드에 저장 */
export async function saveDeckToCloud(user, deck) {
  if (!supabase || !user) return null;
  const { data, error } = await supabase
    .from('custom_study_decks')
    .insert({
      user_id: user.id,
      title: deck.title,
      mode: deck.mode,
      lang_code: deck.langCode,
      speech_lang: deck.speechLang,
      items: deck.items,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

/** 내 자료 언어 변경을 클라우드에 반영 */
export async function updateDeckLangInCloud(user, deckId, langCode, speechLang) {
  if (!supabase || !user) return;
  await supabase
    .from('custom_study_decks')
    .update({ lang_code: langCode, speech_lang: speechLang, updated_at: new Date().toISOString() })
    .eq('id', deckId)
    .eq('user_id', user.id);
}

/** 내 자료 삭제를 클라우드에 반영 */
export async function deleteDeckFromCloud(user, deckId) {
  if (!supabase || !user) return;
  await supabase
    .from('custom_study_decks')
    .delete()
    .eq('id', deckId)
    .eq('user_id', user.id);
}

/** 틀린 문제를 실수 명부 테이블에 기록 */
export async function recordMistakeToCloud(user, courseCode, question) {
  if (!supabase || !user || !question?.id) return;
  await supabase.from('mistake_notebook').upsert(
    {
      user_id: user.id,
      question_id: question.id,
      course_code: courseCode,
      question_payload: question,
      mastered: false,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,question_id' }
  );
}

/** 실수 명부 비우기(복습 완료 처리) */
export async function clearMistakesInCloud(user) {
  if (!supabase || !user) return;
  await supabase
    .from('mistake_notebook')
    .update({ mastered: true, updated_at: new Date().toISOString() })
    .eq('user_id', user.id);
}
