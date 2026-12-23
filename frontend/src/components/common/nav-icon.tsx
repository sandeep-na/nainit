const paths: Record<string, string> = {
  "/": "m3 10 9-7 9 7M5 9v12h5v-7h4v7h5V9",
  "/about": "M12 11v6m0-10h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
  "/services": "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  "/industries":
    "M3 21V9h7v12m0 0V3h11v18M6 12h1m-1 4h1m7-9h3m-3 4h3m-3 4h3M1 21h22",
  "/dedicated-team":
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
  "/portfolio": "M8 6V3h8v3M3 6h18v15H3zM3 11l9 4 9-4m-9 2v4",
  "/blog": "M4 3h12l4 4v14H4zM14 3v6h6M8 13h8m-8 4h6",
  "/contact": "M3 5h18v14H3zM3 5l9 8 9-8",
};

export function NavIcon({ href }: { href: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[href]} />
    </svg>
  );
}
