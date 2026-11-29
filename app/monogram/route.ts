import { coupleInitials } from "../site-content";

export function GET() {
  const label = coupleInitials.map((initial) => (initial ?? "").replace(/[&<>]/g, "")).join("&amp;");
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <rect width="64" height="64" rx="32" fill="#800026"/>
      <text x="32" y="39" fill="#fff7eb" font-family="Georgia,serif" font-size="21" text-anchor="middle">${label}</text>
    </svg>`,
    { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } },
  );
}
