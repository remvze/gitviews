export const prerender = false;

import type { APIRoute } from "astro";

import { generateBadge } from "@/lib/badge";
import { isGitHubCamoRequest } from "@/lib/request";
import { getRepoViews, incrementRepoViews } from "@/services/repo.service";
import { incrementUserRepoViews } from "@/services/user.service";
import { incrementTotal } from "@/services/stats.service";

export const GET: APIRoute = async ({ params, request }) => {
  const username = params.username!;
  const repo = params.repo!;
  const shouldIncrement = isGitHubCamoRequest(request);
  const views = shouldIncrement
    ? await incrementRepoViews(username, repo)
    : await getRepoViews(username, repo);

  const { searchParams } = new URL(request.url);
  const style = searchParams.get("style");
  const labelColor = searchParams.get("label-color");
  const color = searchParams.get("color");

  let base = parseInt(searchParams.get("base") || "");
  base = !Number.isNaN(base) ? base : 0;

  const label = searchParams.get("label") || "Repo Views";

  const badge = generateBadge(label, String((views + base).toLocaleString()), {
    style,
    color,
    labelColor,
  });

  if (shouldIncrement) {
    await Promise.all([incrementUserRepoViews(username), incrementTotal()]);
  }

  return new Response(badge, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "no-cache, no-store, must-revalidate",
      Pragma: "no-cache",
      Expires: "0",
      "X-Robots-Tag": "noindex",
    },
  });
};
