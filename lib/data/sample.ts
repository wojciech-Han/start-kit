import type { SettingsInput } from "@/lib/validations/settings";

/** 대시보드 항목 타입 */
export interface Item {
  id: string;
  name: string;
  status: "active" | "archived";
  createdAt: string;
}

/** Supabase 미설정 시 사용하는 샘플 항목 */
export const sampleItems: Item[] = [
  { id: "1", name: "첫 번째 프로젝트", status: "active", createdAt: "2026-12-01" },
  { id: "2", name: "디자인 시스템 정리", status: "active", createdAt: "2026-12-05" },
  { id: "3", name: "이전 릴리스 문서", status: "archived", createdAt: "2026-11-20" },
];

/** Supabase 미설정 시 사용하는 기본 사이트 설정 */
export const sampleSettings: SettingsInput = {
  siteName: "Start Kit",
  contactEmail: "hello@example.com",
  description: "Next.js 스타터킷 예제 설정입니다.",
};
