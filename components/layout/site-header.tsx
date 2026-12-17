import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

/**
 * 랜딩 페이지 상단 헤더 (로고, 대시보드 링크, 테마 토글).
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-semibold tracking-tight">
          Start Kit
        </Link>
        <nav className="flex items-center gap-2">
          <Button variant="ghost" render={<Link href="/dashboard" />}>
            <LayoutDashboard className="size-4" />
            대시보드
          </Button>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
