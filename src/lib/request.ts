const camoSignature = /(?:github-camo|camo asset proxy)/i;
const githubCamoHost = /(?:^|\.)camo\.githubusercontent\.com$/i;

export function isGitHubCamoRequest(request: Request) {
  const userAgent = request.headers.get("user-agent") || "";
  const via = request.headers.get("via") || "";
  const camoHost =
    request.headers.get("camo-host") ||
    request.headers.get("x-camo-host") ||
    "";

  return (
    camoSignature.test(userAgent) ||
    camoSignature.test(via) ||
    githubCamoHost.test(camoHost)
  );
}
