import "server-only";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createLogger } from "@/lib/logger";
import { isSupabaseConfigured } from "@/lib/env";
import { sampleItems, type Item } from "@/lib/data/sample";

const log = createLogger("data/items");

/** DB 행(snake_case)을 앱 모델(camelCase)로 변환 */
interface ItemRow {
  id: string;
  name: string;
  status: "active" | "archived";
  created_at: string;
}

/**
 * 알 수 없는 값이 ItemRow 형태인지 런타임에 확인합니다.
 * @param value DB 응답의 한 행
 * @returns ItemRow 형태이면 true
 */
function isItemRow(value: unknown): value is ItemRow {
  if (typeof value !== "object" || value === null) return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row.id === "string" &&
    typeof row.name === "string" &&
    (row.status === "active" || row.status === "archived") &&
    typeof row.created_at === "string"
  );
}

/**
 * 대시보드 항목 목록을 가져옵니다.
 * Supabase가 설정되지 않았거나 조회에 실패하면 샘플 데이터로 폴백합니다.
 * @returns 항목 배열
 */
export async function getItems(): Promise<Item[]> {
  await connection(); // 요청 시점 렌더링 (빌드 시 DB 값 고정 방지)
  if (!isSupabaseConfigured) {
    return sampleItems;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("items")
      .select("id, name, status, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      log.error({ err: error }, "항목 조회 실패, 샘플 데이터로 폴백");
      return sampleItems;
    }

    const rows: unknown[] = Array.isArray(data) ? data : [];
    const validRows = rows.filter(isItemRow);
    if (validRows.length !== rows.length) {
      log.warn({ total: rows.length, valid: validRows.length }, "형식이 맞지 않는 항목을 제외했습니다");
    }

    return validRows.map((row) => ({
      id: row.id,
      name: row.name,
      status: row.status,
      createdAt: row.created_at,
    }));
  } catch (err) {
    log.error({ err }, "Supabase 연결 오류, 샘플 데이터로 폴백");
    return sampleItems;
  }
}
