import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/**
 * 랜딩 히어로 섹션.
 */
export function Hero() {
  return (
    <section className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-24 text-center">
      <Badge variant="secondary">Modern Starter Kit</Badge>
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
        빠르게 시작하는 모던 웹 앱 기반
      </h1>
      <p className="max-w-2xl text-lg text-muted-foreground">
        Next.js App Router, Tailwind CSS, shadcn/ui, Supabase, Lucide 아이콘을 한 번에 갖춘
        스타터킷입니다. 바로 기능을 올려 보세요.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button size="lg" render={<Link href="/dashboard" />}>
          대시보드 열기
          <ArrowRight className="size-4" />
        </Button>
        <Button size="lg" variant="outline" render={<a href="#features" />}>
          기능 살펴보기
        </Button>
      </div>
    </section>
  );
}
