import "server-only";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";
import { sampleSettings } from "@/lib/data/sample";
import type { SettingsInput } from "@/lib/validations/settings";

/** 단일 행으로 관리하는 설정 레코드의 고정 ID */
const SETTINGS_ROW_ID = 1;

/**
 * 사이트 설정을 조회합니다. 미설정이거나 행이 없으면 샘플 값을 반환합니다.
 * @returns 사이트 설정
 */
export async function getSettings(): Promise<SettingsInput> {
  await connection(); // 요청 시점 렌더링 (빌드 시 DB 값 고정 방지)
  if (!isSupabaseConfigured) {
    return sampleSettings;
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("app_settings")
    .select("site_name, contact_email, description")
    .eq("id", SETTINGS_ROW_ID)
    .maybeSingle();

  if (error) {
    throw new Error(`설정 조회 실패: ${error.message}`);
  }
  if (!data) {
    return sampleSettings;
  }

  return {
    siteName: data.site_name,
    contactEmail: data.contact_email,
    description: data.description ?? "",
  };
}

/**
 * 사이트 설정을 저장(upsert)합니다. 호출 전 입력값은 반드시 스키마로 검증해야 합니다.
 * @param input 검증된 설정 값
 */
export async function saveSettings(input: SettingsInput): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.from("app_settings").upsert({
    id: SETTINGS_ROW_ID,
    site_name: input.siteName,
    contact_email: input.contactEmail,
    description: input.description,
    updated_at: new Date().toISOString(),
  });

  if (error) {
    throw new Error(`설정 저장 실패: ${error.message}`);
  }
}
