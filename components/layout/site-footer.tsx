/**
 * 공통 푸터.
 * 현재 연도 등 요청마다 달라지는 값은 Cache Components 프리렌더와 충돌하므로 넣지 않습니다.
 */
export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted-foreground">
        Start Kit · Built with Next.js, Tailwind CSS, shadcn/ui, and Supabase.
      </div>
    </footer>
  );
}
