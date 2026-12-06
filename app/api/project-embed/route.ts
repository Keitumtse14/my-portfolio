import { NextRequest, NextResponse } from "next/server";

const PROJECTS: Record<string, string> = {
  nexus: "https://nexus-chat-brown-iota.vercel.app/",
  grid: "https://rolling-blackouts-app.vercel.app/",
  stack: "https://dsa-app-tau.vercel.app/",
  atmos: "https://weather-app-black-seven-30.vercel.app/",
};

function sourceAllowsParent(source: string, parent: URL) {
  const normalized = source.trim().toLowerCase();
  if (normalized === "*" || normalized === "https:") return parent.protocol === "https:";
  if (normalized === "http:") return parent.protocol === "http:";
  if (normalized === "'self'" || normalized === "'none'") return false;

  try {
    if (normalized.startsWith("https://*.") || normalized.startsWith("http://*.")) {
      const wildcardUrl = new URL(normalized.replace("*.", "wildcard."));
      const suffix = wildcardUrl.hostname.replace("wildcard.", "");
      return parent.protocol === wildcardUrl.protocol &&
        (parent.hostname === suffix || parent.hostname.endsWith(`.${suffix}`));
    }
    const allowed = new URL(normalized);
    return allowed.origin === parent.origin;
  } catch {
    return false;
  }
}

function isFrameAllowed(headers: Headers, parent: URL, target: URL) {
  const xFrameOptions = headers.get("x-frame-options")?.toLowerCase().trim();
  if (xFrameOptions === "deny") return false;
  if (xFrameOptions === "sameorigin" && parent.origin !== target.origin) {
    return false;
  }

  const policies = [headers.get("content-security-policy")].filter(Boolean) as string[];

  for (const policy of policies) {
    const directive = policy
      .split(";")
      .map((part) => part.trim())
      .find((part) => part.toLowerCase().startsWith("frame-ancestors "));

    if (!directive) continue;
    const sources = directive.slice("frame-ancestors ".length).trim().split(/\s+/);
    if (!sources.some((source) => sourceAllowsParent(source, parent))) return false;
  }

  return true;
}

export async function GET(request: NextRequest) {
  const project = request.nextUrl.searchParams.get("project") ?? "";
  const target = PROJECTS[project];

  if (!target) {
    return NextResponse.json({ error: "Unknown project" }, { status: 400 });
  }

  const parentOrigin = request.headers.get("origin") ?? request.nextUrl.origin;
  let parent: URL;
  try {
    parent = new URL(parentOrigin);
  } catch {
    parent = new URL(request.nextUrl.origin);
  }

  try {
    let response = await fetch(target, {
      method: "HEAD",
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(7000),
    });

    if (response.status === 405 || response.status === 501) {
      response = await fetch(target, {
        method: "GET",
        redirect: "follow",
        cache: "no-store",
        signal: AbortSignal.timeout(7000),
      });
    }

    const finalTarget = new URL(response.url || target);
    await response.body?.cancel();

    return NextResponse.json(
      { embeddable: response.ok && isFrameAllowed(response.headers, parent, finalTarget) },
      { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } },
    );
  } catch {
    return NextResponse.json(
      { embeddable: false },
      { headers: { "Cache-Control": "public, s-maxage=60" } },
    );
  }
}
