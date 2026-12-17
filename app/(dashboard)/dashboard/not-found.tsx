import Link from "next/link";
import { Button } from "@/components/ui/button";

/**
 * 대시보드 내 404 페이지.
 */
export default function DashboardNotFound() {
  return (
    <div className="flex flex-col items-start gap-4 py-12">
      <h2 className="text-xl font-semibold">페이지를 찾을 수 없습니다.</h2>
      <Button render={<Link href="/dashboard" />}>대시보드로 돌아가기</Button>
    </div>
  );
}
