import { Database, LayoutDashboard, Moon, Zap } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  { icon: Zap, title: "Next.js App Router", description: "서버 컴포넌트 기본, 라우트 그룹으로 구조화된 레이아웃." },
  { icon: Database, title: "Supabase 연동", description: "서버/브라우저 클라이언트 헬퍼와 샘플 테이블 마이그레이션 제공." },
  { icon: LayoutDashboard, title: "대시보드 레이아웃", description: "데스크톱 사이드바와 모바일 드로어를 갖춘 반응형 셸." },
  { icon: Moon, title: "다크 모드", description: "next-themes로 라이트/다크/시스템 테마를 깜빡임 없이 전환." },
] as const;

/**
 * 주요 기능을 아이콘 카드 그리드로 보여주는 섹션.
 */
export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, description }) => (
          <Card key={title}>
            <CardHeader>
              <Icon className="mb-2 size-6 text-primary" />
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
