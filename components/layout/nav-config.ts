import { LayoutDashboard, Settings, type LucideIcon } from "lucide-react";

/** 대시보드 사이드바 네비게이션 항목 타입 */
export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

/** 대시보드 네비게이션 항목 설정. 새 메뉴는 이 배열에 추가하세요. */
export const dashboardNav: NavItem[] = [
  { href: "/dashboard", label: "개요", icon: LayoutDashboard },
  { href: "/dashboard/settings", label: "설정", icon: Settings },
];
