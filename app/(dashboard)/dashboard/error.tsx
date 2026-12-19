"use client";

import { Button } from "@/components/ui/button";

/**
 * 대시보드 에러 경계. 실패 시 재시도 버튼과 오류 식별자(digest)를 보여 줍니다.
 * Server Component의 오류는 Next.js가 서버 로그에 기록하며, digest로 로그와 대조할 수 있습니다.
 * @param props.error 발생한 오류 (서버 오류는 digest만 포함)
 * @param props.reset 세그먼트를 다시 렌더링하는 함수
 */
export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-start gap-4 py-12">
      <h2 className="text-xl font-semibold">페이지를 불러오지 못했습니다.</h2>
      <p className="text-sm text-muted-foreground">잠시 후 다시 시도해 주세요.</p>
      {error.digest && (
        <p className="font-mono text-xs text-muted-foreground">오류 ID: {error.digest}</p>
      )}
      <Button onClick={() => reset()}>다시 시도</Button>
    </div>
  );
}
