import { createBrowserClient } from "@supabase/ssr";
import { env } from "@/lib/env";

/**
 * 브라우저(클라이언트 컴포넌트)용 Supabase 클라이언트를 생성합니다.
 * 환경변수가 없으면 호출 시 명확한 에러를 던집니다.
 * @returns Supabase 브라우저 클라이언트
 */
export function createClient() {
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    throw new Error("Supabase 환경변수가 설정되지 않았습니다. .env.example을 참고하세요.");
  }
  return createBrowserClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
}
