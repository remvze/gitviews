import type { APIRoute } from "astro";

import { generateBadge } from "@/lib/badge";

export const prerender = false;

export const GET: APIRoute = ({ request }) => {
  const { searchParams } = new URL(request.url);
  const badge = generateBadge(
    searchParams.get("label") || "Profile Views",
    "1,234",
    {
      style: searchParams.get("style"),
      labelColor: searchParams.get("label-color"),
      color: searchParams.get("color"),
    },
  );

  return new Response(badge, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=3600",
      "X-Robots-Tag": "noindex",
    },
  });
};
