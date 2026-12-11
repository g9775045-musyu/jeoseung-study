# 🏮 저승스터디 (Jeoseung Study)

> **안 하면 호통치고, 1.5초 뒤 다정하게 등불로 이끌어 주는 귀여운 3D 아기 저승사자 개인 언어 학습 웹 앱**

모바일 화면(`390×844`)에 최적화된 3D 입체 버튼 손맛과 함께, **영어 · 일본어 · 스페인어 · 중국어** 4개 언어를 **초급 · 중급 · 고급(총 32개 섹션 · 64개 실전 대화 유닛)**으로 학습할 수 있습니다.

---

## 주요 기능

- **3D 아기 저승사자 4가지 실시간 표정 변화**
  - 평온(`calm`) · 정답 칭찬(`happy`) · 오답/이탈 호통(`angry`) → 1.5초 뒤 따뜻한 격려(`gentle`)
- **4개 언어 × 8개 섹션 · 16개 실전 대화 유닛 (총 64유닛)**
  - 영어(`en-US`) · 일본어(`ja-JP`) · 스페인어(`es-ES`) · 중국어(`zh-CN`)
  - 초급 1~3(카페·일상·여행) · 중급 1~3(쇼핑/병원·직장·토론) · 고급 1~2(시사/협상·관용표현)
- **내 자료 학습실 (대화문 · 독해문 직접 입력)**
  - 원하는 지문을 붙여넣으면 **문장별 낭독 · 자동 핵심 단어 추출(플래시카드/4지선다 퀴즈) · 문장 문제** 자동 생성
- **Microsoft Neural 원어민 AI 음성 & 자동 한국어 단어 해석**
  - `/api/tts` (원어민 보통/거북이 속도) · `/api/translate` (추출 단어 자동 해석)
- **Supabase 클라우드 DB 동기화 & 보안**
  - RLS(소유자 본인 전용) + AES-256-GCM 민감 정보 암호화 + 로컬 자동 폴백

---

## 로컬에서 실행하기

```bash
# 1. 패키지 설치
npm install

# 2. 환경 변수 설정 (.env.example을 복사해 .env.local 생성 후 Supabase URL/Publishable Key 입력)
cp .env.example .env.local

# 3. 원어민 AI 음성 & 단어 번역 서버 실행 (터미널 1)
npm run tts

# 4. 웹 앱 개발 서버 실행 (터미널 2)
npm run dev
```

## 무료 공개 배포하기 (Vercel 추천)

1. 이 저장소를 GitHub에 업로드합니다.
2. [Vercel](https://vercel.com)에서 해당 GitHub 저장소를 Import 합니다.
3. Environment Variables에 `VITE_SUPABASE_URL`과 `VITE_SUPABASE_PUBLISHABLE_KEY`를 입력하고 **Deploy**를 누르면, 프론트엔드와 원어민 음성/번역 API(`/api/tts`, `/api/translate`)가 함께 배포됩니다!
