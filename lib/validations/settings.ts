import { z } from "zod";

/**
 * 사이트 설정 폼 스키마. 클라이언트 폼과 서버 액션에서 공용으로 사용합니다.
 */
export const settingsSchema = z.object({
  siteName: z
    .string()
    .trim()
    .min(2, { error: "사이트 이름은 2자 이상이어야 합니다." })
    .max(50, { error: "사이트 이름은 50자 이하여야 합니다." }),
  contactEmail: z.email({ error: "올바른 이메일 주소를 입력하세요." }),
  description: z
    .string()
    .trim()
    .max(200, { error: "설명은 200자 이하여야 합니다." }),
});

/** 사이트 설정 입력 타입 */
export type SettingsInput = z.infer<typeof settingsSchema>;

/** 서버 액션 공통 결과 타입 */
export type ActionResult =
  | { ok: true; message: string }
  | { ok: false; error: string };
