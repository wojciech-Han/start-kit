import type { Metadata } from "next";
import { SettingsForm } from "@/components/dashboard/settings-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSettings } from "@/lib/data/settings";

export const metadata: Metadata = {
  title: "설정",
};

/**
 * 설정 페이지. 현재 설정 값을 서버에서 읽어 폼의 초기값으로 전달합니다.
 */
export default async function SettingsPage() {
  const settings = await getSettings();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">설정</h1>
        <p className="text-sm text-muted-foreground">사이트 기본 정보를 관리합니다.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>사이트 정보</CardTitle>
          <CardDescription>Zod + React Hook Form으로 검증하고 Supabase에 저장합니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <SettingsForm defaultValues={settings} />
        </CardContent>
      </Card>
    </div>
  );
}
