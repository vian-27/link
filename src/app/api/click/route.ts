import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { links } from "@/data/profile";

// 링크 카드를 누를 때마다 호출됩니다. body: { "id": "github" }
// clicks 컬렉션에 { _id: 링크id, count: 횟수 } 형태로 1씩 더합니다.
export async function POST(req: Request) {
  let id: unknown;
  try {
    // sendBeacon 은 text/plain 으로 보내므로 text 로 받아 직접 파싱
    ({ id } = JSON.parse(await req.text()));
  } catch {
    return NextResponse.json({ error: "잘못된 요청" }, { status: 400 });
  }

  // profile.ts 에 있는 링크만 집계 (아무 값이나 쌓이지 않게)
  if (typeof id !== "string" || !links.some((l) => l.id === id)) {
    return NextResponse.json({ error: "없는 링크" }, { status: 400 });
  }

  const db = await getDb();
  await db
    .collection<{ _id: string; count: number }>("clicks")
    .updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });

  return NextResponse.json({ ok: true });
}
