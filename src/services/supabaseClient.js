import { createClient } from '@supabase/supabase-js';

/**
 * supabaseClient.js - Supabase 클라우드 DB 연결 클라이언트
 * - 환경 변수(.env.local)의 Publishable Key만 사용하며, service_role 키는 절대 프론트엔드에 두지 않습니다.
 * - 키가 없는 환경에서는 null을 반환하여 로컬 저장소(localStorage)로 안전하게 동작합니다.
 */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;
