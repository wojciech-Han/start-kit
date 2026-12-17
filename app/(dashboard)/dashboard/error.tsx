"use client";

import { Button } from "@/components/ui/button";

/**
 * 대시보드 에러 경계. 실패 시 재시도 버튼을 제공합니다.
 * 에러 로깅은 서버 측 로거(lib/logger.ts)에서 처리합니다.
 * @param props.reset 세그먼트를 다시 렌더링하는 함수
 */
export default function DashboardError({ reset }: { reset: () => void }) {
  return (
    <div className="flex flex-col items-start gap-4 py-12">
      <h2 className="text-xl font-semibold">페이지를 불러오지 못했습니다.</h2>
      <p className="text-sm text-muted-foreground">잠시 후 다시 시도해 주세요.</p>
      <Button onClick={() => reset()}>다시 시도</Button>
    </div>
  );
}
