import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { env } from "@/lib/env";

/**
 * 서버 컴포넌트, Server Action, Route Handler용 Supabase 클라이언트를 생성합니다.
 * 세션 쿠키는 요청의 cookies()를 통해 읽고 씁니다.
 * 환경변수가 없으면 호출 시 에러를 던지므로, 호출 전 isSupabaseConfigured를 확인하세요.
 * @returns Supabase 서버 클라이언트
 */
export async function createClient() {
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    throw new Error("Supabase 환경변수가 설정되지 않았습니다. .env.example을 참고하세요.");
  }

  const cookieStore = await cookies();

  return createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Server Component에서 호출된 경우 쓰기가 불가능하므로 무시합니다.
            // 세션 갱신은 proxy 도입 시 처리합니다.
          }
        },
      },
    },
  );
}
