// 도면 선 스타일로 직접 그린 생활 수리 아이콘 세트 (선 굵기 1.5, 각진 끝처리)
const PATHS: Record<string, React.ReactNode> = {
  faucet: (
    <>
      <path d="M5 27 H27" />
      <path d="M13 27 V14 H22 V18" />
      <path d="M11 9 H19 M15 9 V14" />
      <path d="M22 22 v1.5" />
    </>
  ),
  toilet: (
    <>
      <rect x="8" y="4" width="16" height="8" />
      <path d="M6 12 H26 V15 C26 20 22 22.5 18.5 23 L19.5 28 H12.5 L13.5 23 C10 22.5 6 20 6 15 Z" />
    </>
  ),
  basin: (
    <>
      <path d="M4 13 H28" />
      <path d="M6 13 C6 20 10 23.5 16 23.5 C22 23.5 26 20 26 13" />
      <path d="M14 23.5 V28 H18 V23.5" />
      <path d="M16 13 V8 H21" />
    </>
  ),
  shower: (
    <>
      <path d="M25 28 V6 H15" />
      <path d="M9 10 L11 6 H19 L21 10 Z" />
      <path d="M11 14 v2 M15 14 v4 M19 14 v2" />
    </>
  ),
  spigot: (
    <>
      <path d="M5 28 H27" />
      <path d="M14 28 V11 H18 V28" />
      <path d="M18 17 H23 V20.5" />
      <path d="M12 6 H20 M16 6 V11" />
    </>
  ),
  door: (
    <>
      <path d="M5 28 H27" />
      <rect x="9" y="4" width="14" height="24" />
      <path d="M19 16 H20.5" />
      <path d="M11 7.5 H17" />
    </>
  ),
  lock: (
    <>
      <rect x="10" y="4" width="12" height="24" />
      <path d="M13 9 h1 M16 9 h1 M19 9 h0.01 M13 12.5 h1 M16 12.5 h1 M13 16 h1 M16 16 h1" />
      <path d="M22 20 H26" />
    </>
  ),
  pump: (
    <>
      <path d="M5 28 H27" />
      <circle cx="14" cy="18" r="6" />
      <path d="M3 18 H8" />
      <path d="M14 12 V6 H22" />
      <rect x="20" y="14" width="6" height="8" />
    </>
  ),
  sink: (
    <>
      <path d="M4 12 H28" />
      <path d="M7 12 V19 H25 V12" />
      <path d="M20 12 V7 H15 V9" />
      <path d="M7 19 V28 H25 V19 M16 21 V26" />
    </>
  ),
}

export function LineIcon({ name, className = '' }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {PATHS[name]}
    </svg>
  )
}
