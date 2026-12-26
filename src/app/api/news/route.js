import { NextResponse } from "next/server";
import { getNewsTopics, getPublicNews } from "@/lib/publicNews";

export async function GET(request) {
  const topic = new URL(request.url).searchParams.get("topic") || "all";
  const result = await getPublicNews(topic);
  return NextResponse.json({
    success: !result.error,
    ...result,
    topics: getNewsTopics(),
    ...(result.error ? { message: result.error } : {}),
  }, {
    status: result.error ? 503 : 200,
    headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
  });
}
