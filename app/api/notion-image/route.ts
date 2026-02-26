import { NextRequest, NextResponse } from "next/server";

function isAllowedUrl(url: string): boolean {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:") return false;
    const host = u.hostname;
    return (
      host === "www.notion.so" ||
      host === "notion.so" ||
      host.endsWith("notion-static.com") ||
      host.includes("prod-files-secure") ||
      host.endsWith("amazonaws.com")
    );
  } catch {
    return false;
  }
}

export async function GET(request: NextRequest) {
  const token = process.env.NOTION_TOKEN;
  const url = request.nextUrl.searchParams.get("url");

  if (!url || !token) {
    return new NextResponse(null, { status: 400 });
  }

  if (!isAllowedUrl(url)) {
    return new NextResponse(null, { status: 403 });
  }

  try {
    const res = await fetch(url, {
      headers: {
        Cookie: `token_v2=${token}`,
      },
    });

    if (!res.ok) {
      return new NextResponse(null, { status: res.status });
    }

    const contentType = res.headers.get("content-type") || "image";
    const buffer = await res.arrayBuffer();

    return new NextResponse(buffer, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return new NextResponse(null, { status: 502 });
  }
}
