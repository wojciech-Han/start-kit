"use server";

import { revalidatePath } from "next/cache";
import { saveSettings } from "@/lib/data/settings";
import { createLogger } from "@/lib/logger";
import { isSupabaseConfigured } from "@/lib/env";
import {
  settingsSchema,
  type ActionResult,
  type SettingsInput,
} from "@/lib/validations/settings";

const log = createLogger("action/settings");

/**
 * 사이트 설정을 저장하는 서버 액션.
 * 클라이언트 입력을 신뢰하지 않고 서버에서 다시 스키마로 검증합니다.
 * @param input 폼에서 전달된 설정 값
 * @returns 성공/실패 결과
 */
export async function saveSettingsAction(input: SettingsInput): Promise<ActionResult> {
  const parsed = settingsSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "입력값이 올바르지 않습니다." };
  }

  if (!isSupabaseConfigured) {
    return { ok: false, error: "Supabase가 설정되지 않아 저장할 수 없습니다. .env.local을 확인하세요." };
  }

  try {
    await saveSettings(parsed.data);
    revalidatePath("/dashboard/settings");
    return { ok: true, message: "설정을 저장했습니다." };
  } catch (err) {
    log.error({ err }, "설정 저장 실패");
    return { ok: false, error: "저장 중 문제가 발생했습니다. 잠시 후 다시 시도하세요." };
  }
}
