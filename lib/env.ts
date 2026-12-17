import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url().optional(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1).optional(),
});

/**
 * 환경변수를 Zod로 검증합니다.
 * NEXT_PUBLIC_ 값은 빌드 시 인라인되도록 process.env.X 형태로 직접 읽습니다.
 */
const parsed = envSchema.safeParse({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || undefined,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || undefined,
});

if (!parsed.success) {
  throw new Error(`잘못된 환경변수: ${z.prettifyError(parsed.error)}`);
}

/** 검증된 환경변수 */
export const env = parsed.data;

/** Supabase 연결 정보가 모두 설정되어 있는지 여부 */
export const isSupabaseConfigured = Boolean(
  env.NEXT_PUBLIC_SUPABASE_URL && env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
);
