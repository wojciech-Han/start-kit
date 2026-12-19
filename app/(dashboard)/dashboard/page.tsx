import type { Metadata } from "next";
import { Activity, Archive, FolderOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getItems } from "@/lib/data/items";

export const metadata: Metadata = {
  title: "개요",
};

/**
 * ISO 날짜 문자열을 한국어 날짜 형식으로 바꿉니다. 파싱 실패 시 원본을 그대로 반환합니다.
 * @param value ISO 8601 날짜 문자열 (예: 2026-12-01 또는 timestamptz 문자열)
 * @returns 표시용 날짜 문자열
 */
function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium" }).format(date);
}

/**
 * 대시보드 개요: 통계 카드와 최근 항목 목록.
 * 데이터는 서버 컴포넌트에서 조회합니다.
 */
export default async function DashboardPage() {
  const items = await getItems();
  const activeCount = items.filter((item) => item.status === "active").length;
  const archivedCount = items.length - activeCount;

  const stats = [
    { label: "전체 항목", value: items.length, icon: FolderOpen },
    { label: "진행 중", value: activeCount, icon: Activity },
    { label: "보관됨", value: archivedCount, icon: Archive },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">개요</h1>
        <p className="text-sm text-muted-foreground">대시보드 샘플 화면입니다.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <Card key={label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardDescription>{label}</CardDescription>
              <Icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>최근 항목</CardTitle>
          <CardDescription>Supabase `items` 테이블 데이터 (미설정 시 샘플)</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="divide-y">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(item.createdAt)}
                  </p>
                </div>
                <Badge variant={item.status === "active" ? "default" : "secondary"}>
                  {item.status === "active" ? "진행 중" : "보관됨"}
                </Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
