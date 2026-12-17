import Link from "next/link";
import { SidebarNav } from "@/components/layout/sidebar-nav";

/**
 * 데스크톱(md 이상)에서 항상 보이는 고정 사이드바.
 */
export function DashboardSidebar() {
  return (
    <aside className="hidden w-60 shrink-0 border-r bg-sidebar md:flex md:flex-col">
      <div className="flex h-14 items-center border-b px-4">
        <Link href="/" className="font-semibold tracking-tight">
          Start Kit
        </Link>
      </div>
      <div className="p-3">
        <SidebarNav />
      </div>
    </aside>
  );
}
