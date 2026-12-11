/**
 * multilingualData.js
 * - 4개 언어(영어 · 일본어 · 스페인어 · 중국어)의
 *   6개 섹션(초급 1~3 · 중급 1~3) × 12개 실전 대화 유닛(총 48유닛)을 통합 제공합니다.
 */

import { EN_COURSE } from './languages/enCourse';
import { JP_COURSE } from './languages/jpCourse';
import { ES_COURSE } from './languages/esCourse';
import { CN_COURSE } from './languages/cnCourse';

export const MULTILINGUAL_COURSES = {
  en: EN_COURSE,
  jp: JP_COURSE,
  es: ES_COURSE,
  cn: CN_COURSE,
};

export function getCoursePack(courseCode) {
  return MULTILINGUAL_COURSES[courseCode] || MULTILINGUAL_COURSES.en;
}
